// Offline check of tracked Markdown in the current Git checkout. No packages.
// Handles inline links/images, reference definitions, and HTML href/src.
// Checks Markdown fragments against common GitHub headings and explicit IDs.
// This deliberately is not a complete GitHub Markdown renderer or a web checker.
import { spawnSync } from 'node:child_process';
import { readFileSync, realpathSync } from 'node:fs';
import { isAbsolute, join, relative, sep, posix } from 'node:path';

function git(args, cwd) {
  const result = spawnSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
  if (result.status !== 0) {
    throw new Error('git ' + args.join(' ') + ' failed: ' + (result.error || result.stderr || result.status));
  }
  return result.stdout;
}

const blanks = text => text.replace(/[^\n]/g, ' ');
const unescape = text => text.replace(/\\([!-/:-@[-\x60{-~])/g, '$1');
const entity = text => text.replace(/&(?:#x([\da-f]+)|#(\d+)|([a-z]+));/gi, (match, hex, dec, tag) => {
  if (tag) return ({ amp: '&', apos: "'", quot: '"', lt: '<', gt: '>', nbsp: ' ' })[tag] ?? match;
  const number = hex ? Number.parseInt(hex, 16) : Number(dec);
  return number <= 0x10FFFF ? String.fromCodePoint(number) : match;
});

function outsideBlocks(text) {
  const lines = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split('\n');
  // Recognize common YAML front matter without swallowing an unclosed divider.
  if (lines[0] === '---') {
    const end = lines.findIndex((line, i) => i > 0 && /^(---|\.\.\.)[ \t]*$/.test(line));
    if (end > 0 && lines.slice(1, end).some(line => /^[\w-]+:[ \t]/.test(line))) {
      for (let i = 0; i <= end; i++) lines[i] = blanks(lines[i]);
    }
  }
  let fence;
  let comment = false;
  let indentedCode = false;
  let previousBlank = true;
  let previousQuoteDepth = 0;
  const listContentColumns = [];
  const priorVisible = [];
  const columns = text => [...text].reduce((count, char) => count + (char === '\t' ? 4 - count % 4 : 1), 0);
  // Bounded ordinary paragraphs: block starters cannot complete an
  // unfinished span in a previous paragraph. Same-line spans work in all lines.
  const paragraphLine = line => line.trim() &&
    !/^[ \t]{0,3}(?:>|#{1,6}(?:[ \t]|$)|(?:[-+*]|\d{1,9}[.)])[ \t]+|\x60{3,}|~{3,}|<|(?:={2,}|-{2,}|_{3,}|\*{3,})[ \t]*$|\[[^\]\n]+\]:)/.test(line);
  function commentScanLine(line, index) {
    if (!line.includes('<!--')) return line;
    if (comment || !paragraphLine(line)) return withoutCodeSpans(line);
    let from = index, to = index + 1;
    while (from > 0 && paragraphLine(priorVisible[from - 1])) from--;
    while (to < lines.length && paragraphLine(lines[to])) to++;
    const paragraph = [...priorVisible.slice(from, index), line, ...lines.slice(index + 1, to)].join('\n');
    return withoutCodeSpans(paragraph).split('\n')[index - from];
  }
  function visibleLine(line, index) {
    const quote = line.match(/^(?:[ \t]{0,3}>[ \t]?)+/)?.[0] || '';
    const depth = quote.split('>').length - 1;
    let body = line.slice(quote.length);
    if (fence) {
      // A fence is local to the quote/list container that opened it.
      // Additional '>' characters inside the fence are literal code.
      let fenceBody;
      if (depth >= fence.depth) {
        const prefix = fence.depth === 0 ? '' :
          quote.match(new RegExp('^(?:[ \\t]{0,3}>[ \\t]?){' + fence.depth + '}'))[0];
        fenceBody = line.slice(prefix.length);
      }
      if (line.trim() && (fenceBody === undefined || (fenceBody.trim() &&
          columns(fenceBody.match(/^[ \t]*/)[0]) < fence.container))) {
        // Reconsider this same line as ordinary Markdown in the parent.
        fence = undefined;
        previousBlank = true;
      } else {
        const close = fenceBody?.match(/^[ \t]*(\x60{3,}|~{3,})[ \t]*$/);
        if (close && close[1][0] === fence.mark[0] && close[1].length >= fence.mark.length) {
          fence = undefined;
          previousBlank = true;
        }
        return blanks(line);
      }
    }
    if (body.trim() && depth !== previousQuoteDepth) {
      listContentColumns.length = 0;
      indentedCode = false;
      previousBlank = true;
      previousQuoteDepth = depth;
    }
    if (!comment && body.trim()) {
      const indent = columns(body.match(/^[ \t]*/)[0]);
      while (listContentColumns.length && indent < listContentColumns.at(-1)) listContentColumns.pop();
      const container = listContentColumns.at(-1) || 0;
      if (indent - container >= 4 && (previousBlank || indentedCode)) {
        indentedCode = true;
        return blanks(line);
      }
      indentedCode = false;
      // A nested list consumes its marker-width indent before Markdown's
      // own 4-space code threshold. Preserve normal list continuations.
      const item = body.match(/^[ \t]*(?:[-+*]|\d{1,9}[.)])([ \t]+)(?=\S)/);
      if (item && indent - container <= 3) {
        const padding = columns(item[0]) - columns(item[0].slice(0, -item[1].length));
        listContentColumns.push(columns(item[0]) - (padding > 4 ? padding - 1 : 0));
        if (padding > 4) {
          indentedCode = true;
          return blanks(line);
        }
      }
    }
    // Neither an apparent fence inside a comment nor a comment inside a
    // real fence changes the surrounding Markdown's visibility.
    if (!comment) {
      body = body.replace(/^[ \t]*(?:[-+*]|\d+[.)])[ \t]+/, '');
      const open = body.match(/^[ \t]*(\x60{3,}|~{3,})(.*)$/);
      if (open && (open[1][0] !== '\x60' || !open[2].includes('\x60'))) {
        fence = { mark: open[1], depth, container: listContentColumns.at(-1) || 0 };
        return blanks(line);
      }
    }
    const noCode = commentScanLine(line, index);
    let visible = '', at = 0;
    while (at < line.length) {
      if (comment) {
        const end = line.indexOf('-->', at);
        if (end < 0) return visible + blanks(line.slice(at));
        visible += blanks(line.slice(at, end + 3));
        at = end + 3;
        comment = false;
      } else {
        const start = noCode.indexOf('<!--', at);
        if (start < 0) {
          visible += line.slice(at);
          break;
        }
        visible += line.slice(at, start);
        at = start;
        comment = true;
      }
    }
    previousBlank = !visible.slice(quote.length).trim();
    return visible;
  }
  return lines.map((line, index) => {
    const visible = visibleLine(line, index);
    priorVisible.push(visible);
    return visible;
  }).join('\n');
}

function withoutCodeSpans(text) {
  const tokens = [...text.matchAll(/\x60+/g)];
  const nextOfLength = new Map();
  const closes = [];
  for (let i = tokens.length - 1; i >= 0; i--) {
    const len = tokens[i][0].length;
    closes[i] = nextOfLength.get(len);
    nextOfLength.set(len, i);
  }
  let out = '', end = 0;
  for (let i = 0; i < tokens.length; i++) {
    const close = closes[i];
    if (close === undefined || escaped(text, tokens[i].index)) continue;
    const from = tokens[i].index;
    const to = tokens[close].index + tokens[close][0].length;
    const span = text.slice(from, to);
    if (/\n[ \t]*\n/.test(span)) continue;
    out += text.slice(end, from) + blanks(span);
    end = to;
    i = close;
  }
  return out + text.slice(end);
}

function escaped(text, at) {
  let count = 0;
  while (at > 0 && text[--at] === '\\') count++;
  return count % 2 === 1;
}

function destination(text, at) {
  while (/[ \t\n]/.test(text[at] || '')) at++;
  // Angle-bracket destinations may contain spaces.
  if (text[at] === '<') {
    const start = ++at;
    while (at < text.length && text[at] !== '\n') {
      if (text[at] === '>' && !escaped(text, at)) return [text.slice(start, at), at + 1];
      if (text[at] === '<' && !escaped(text, at)) break;
      at++;
    }
    return undefined;
  }
  const start = at;
  let depth = 0;
  while (at < text.length) {
    const char = text[at];
    if (char === '\\' && /[!-/:-@[-\x60{-~]/.test(text[at + 1] || '')) { at += 2; continue; }
    if (/\s/.test(char) || (char === ')' && depth === 0)) break;
    if (char === '(') depth++;
    if (char === ')') depth--;
    at++;
  }
  if (depth === 0) return [text.slice(start, at), at];
}

function htmlTags(text) {
  return text.matchAll(/<([a-z][\w:-]*)\b(?:[^<>"']|"[^"]*"|'[^']*')*>/gi);
}

function attrs(tag) {
  const attr = /\s+([a-z][\w:-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>]+))/gi;
  return [...tag.matchAll(attr)].map(m => [m[1].toLowerCase(), m[2] ?? m[3] ?? m[4]]);
}

function links(text) {
  const noCode = withoutCodeSpans(text);
  const result = [];
  const stack = [];
  for (let i = 0; i < noCode.length; i++) {
    if (noCode[i] === '\n' && /^\n[ \t]*\n/.test(noCode.slice(i))) stack.length = 0;
    if (noCode[i] === '[' && !escaped(noCode, i)) stack.push(i);
    if (noCode[i] !== ']' || escaped(noCode, i) || !stack.length) continue;
    const from = stack.pop();
    if (noCode[i + 1] !== '(') continue;
    const dest = destination(noCode, i + 2);
    if (!dest) continue;
    // A destination may be followed by an optional quoted or parenthesized title.
    const tail = noCode.slice(dest[1]).match(/^(?:[ \t\n]+(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\((?:\\.|[^)\\])*\)))?[ \t\n]*\)/);
    if (!tail) continue;
    result.push([from, dest[0]]);
    i = dest[1] + tail[0].length - 1;
  }
  for (const def of noCode.matchAll(/^[ ]{0,3}\[(?!\^)(?:\\.|[^\\\]\n])+\]:[ \t]*(?:\n[ \t]*)?/gm)) {
    const dest = destination(noCode, def.index + def[0].length);
    if (dest?.[0]) result.push([def.index, dest[0]]);
  }
  for (const tag of htmlTags(noCode)) {
    for (const [name, target] of attrs(tag[0])) {
      if (name === 'href' || name === 'src') result.push([tag.index, target]);
    }
  }
  return result;
}

function headingText(text) {
  return entity(unescape(text
    .replace(/!?\[([^\]]*)\](?:\([^)]*\)|\[[^\]]*\])/g, '$1')
    .replace(/<\/?[a-z][^<>]*>/gi, '')
    .replace(/(^|[^\p{L}\p{N}_])(_{1,3})([^_\n]+?)\2(?=$|[^\p{L}\p{N}_])/gu, '$1$3')));
}

function anchors(text) {
  const ids = new Set();
  const usedSlugs = new Set();
  for (const tag of htmlTags(withoutCodeSpans(text))) {
    for (const [name, value] of attrs(tag[0])) {
      if (name === 'id' || (name === 'name' && tag[1].toLowerCase() === 'a')) ids.add(entity(value));
    }
  }
  let previous = '';
  for (let line of text.split('\n')) {
    line = line.replace(/^(?:[ ]{0,3}>[ \t]?)+/, '');
    const atx = line.match(/^ {0,3}#{1,6}[ \t]+(.+?)\s*$/);
    const setext = /^ {0,3}(?:=+|-+)[ \t]*$/.test(line) && previous &&
      !/^(?: {4}|\t| {0,3}(?:#|[-+*][ \t]|\d+[.)][ \t]|<))/.test(previous);
    if (atx || setext) {
      const clean = atx ? atx[1].replace(/[ \t]+#+$/, '') : previous;
      const base = headingText(clean).trim().toLowerCase()
        .replace(/[^\p{L}\p{M}\p{N}_ \t-]/gu, '').replace(/[ \t]/g, '-');
      let slug = base, duplicate = 1;
      while (usedSlugs.has(slug)) slug = base + '-' + duplicate++;
      usedSlugs.add(slug);
      ids.add(slug);
      previous = '';
    } else {
      previous = line.trim() ? line : '';
    }
  }
  return ids;
}

function parseTarget(target) {
  target = entity(unescape(target));
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(target)) return;
  const hash = target.indexOf('#');
  const beforeHash = hash < 0 ? target : target.slice(0, hash);
  const q = beforeHash.indexOf('?');
  return {
    path: decodeURIComponent(q < 0 ? beforeHash : beforeHash.slice(0, q)),
    hash: hash < 0 ? '' : decodeURIComponent(target.slice(hash + 1)),
    query: q < 0 ? '' : beforeHash.slice(q + 1)
  };
}

function inside(root, path) {
  const rel = relative(root, path);
  return rel !== '..' && !rel.startsWith('..' + sep) && !isAbsolute(rel);
}

function run() {
  const root = realpathSync(git(['rev-parse', '--show-toplevel']).replace(/\r?\n$/, ''));
  const modes = new Map();
  for (const entry of git(['ls-files', '--stage', '-z'], root).split('\0').filter(Boolean)) {
    const at = entry.indexOf('\t');
    const [mode, , stage] = entry.slice(0, at).split(' ');
    if (stage !== '0') throw new Error('Unmerged index entry; check the PR merge candidate.');
    modes.set(entry.slice(at + 1), mode);
  }
  const dirs = new Set(['']);
  const sources = new Map();
  for (const [file, mode] of modes) {
    for (let dir = posix.dirname(file); dir !== '.' && !dirs.has(dir); dir = posix.dirname(dir)) dirs.add(dir);
    if (!/\.md$/i.test(file) || !/^100/.test(mode)) continue;
    const abs = realpathSync(join(root, file));
    if (!inside(root, abs)) throw new Error('Tracked Markdown resolves outside checkout: ' + JSON.stringify(file));
    const text = readFileSync(abs, 'utf8');
    const visible = outsideBlocks(text);
    sources.set(file, { visible, ids: anchors(visible), lines: text.split(/\r?\n/).length });
  }
  if (sources.size === 0) throw new Error('No tracked Markdown files; nothing was checked.');
  let bad = 0, local = 0;
  for (const [source, item] of sources) {
    for (const [at, raw] of links(item.visible)) {
      let issue;
      try {
        const target = parseTarget(raw);
        if (!target) continue;
        local++;
        const base = target.path.startsWith('/') ? target.path.slice(1) :
          posix.join(posix.dirname(source), target.path || '.');
        const key = target.path ? posix.normalize(base).replace(/\/$/, '').replace(/^\.$/, '') : source;
        if (key === '..' || key.startsWith('../') || key.startsWith('/') || key.includes('\0') || key.includes('\\')) {
          issue = 'target is outside the repository or not a POSIX path';
        } else if (!modes.has(key) && !dirs.has(key)) {
          issue = 'no tracked file or directory ' + JSON.stringify(key);
        } else if (target.hash && sources.has(key)) {
          const dest = sources.get(key);
          const lineRange = /^L([1-9]\d*)(?:-L([1-9]\d*))?$/.exec(target.hash);
          const isPlainLines = lineRange && new URLSearchParams(target.query).get('plain') === '1' &&
            Number(lineRange[1]) <= Number(lineRange[2] || lineRange[1]) &&
            Number(lineRange[2] || lineRange[1]) <= dest.lines;
          const isReadmeTop = target.hash === 'readme' && /^readme\.md$/i.test(posix.basename(key));
          if (!dest.ids.has(target.hash) && !isPlainLines && !isReadmeTop) {
            issue = 'no Markdown anchor #' + target.hash + ' in ' + JSON.stringify(key);
          }
        }
      } catch (error) {
        if (!(error instanceof URIError)) throw error;
        issue = 'invalid percent escape in local URL';
      }
      if (issue) {
        const line = item.visible.slice(0, at).split('\n').length;
        console.error('- ' + JSON.stringify(source) + ':' + line + ' ' + JSON.stringify(raw) + ': ' + JSON.stringify(issue));
        bad++;
      }
    }
  }
  console.log('Checked ' + sources.size + ' tracked Markdown files, ' + local + ' local link targets; ' + bad + ' broken.');
  if (bad) process.exitCode = 1;
}

try {
  run();
} catch (error) {
  console.error('Documentation link check could not run: ' + JSON.stringify(String(error)));
  process.exitCode = 2;
}

