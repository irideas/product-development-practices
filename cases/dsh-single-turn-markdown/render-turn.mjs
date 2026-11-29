import { formatCompletedTurnMarkdown } from './src/turn-markdown.ts'

const errors = {
  'invalid-turn': [2, 'Specify one non-negative integer with --turn.'],
  'invalid-boundaries': [3, 'Turn boundaries or event ownership do not match.'],
  'not-found': [4, 'No such turn in this snapshot.'],
  'open-turn': [5, 'The selected turn has no matching end.'],
  'unsupported-end': [6, 'The selected turn is not normally completed.'],
  'invalid-input': [7, 'Expected an ordered array of logical session events.'],
}

function reject(kind) {
  const [code, message] = errors[kind]
  process.stderr.write(`${message}\n`)
  process.exitCode = code
}

function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

async function main() {
  const [flag, value, ...extra] = process.argv.slice(2)
  if (flag !== '--turn' || value === undefined || extra.length ||
      !/^(0|[1-9][0-9]*)$/.test(value) || !Number.isSafeInteger(Number(value))) {
    reject('invalid-turn')
    return
  }

  let selection
  try {
    process.stdin.setEncoding('utf8')
    let input = ''
    for await (const chunk of process.stdin) input += chunk
    const events = JSON.parse(input)
    let previous = -1
    if (!Array.isArray(events) || !events.every(event => {
      if (!isRecord(event) || typeof event.type !== 'string' || !isRecord(event.data) ||
          !Number.isSafeInteger(event.seq) || event.seq <= previous) return false
      previous = event.seq
      return true
    })) {
      reject('invalid-input')
      return
    }
    selection = formatCompletedTurnMarkdown(events, Number(value))
  } catch {
    reject('invalid-input')
    return
  }

  if (selection.kind === 'ok') process.stdout.write(selection.markdown)
  else reject(selection.kind)
}

await main()
