import type { SessionEvent } from '@deepseek-ai/dsh-session'
import { formatSessionMarkdown } from './markdown.ts'

type Failure = 'invalid-turn' | 'invalid-boundaries' | 'not-found' | 'open-turn' | 'unsupported-end'
type Selection = { readonly kind: 'ok'; readonly markdown: string } | { readonly kind: Failure }

/** Select from one already-decoded logical snapshot, never from a raw transcript. */
export function formatCompletedTurnMarkdown(events: readonly SessionEvent[], turn: number): Selection {
  if (!Number.isSafeInteger(turn) || turn < 0) return { kind: 'invalid-turn' }

  const started = new Set<number>()
  let active: { turn: number; first: number } | undefined
  let selected: { first: number; last: number; completed: boolean } | undefined

  for (const [index, event] of events.entries()) {
    if (event.type === 'turn/start') {
      const n = event.data.turn
      if (!Number.isSafeInteger(n) || n < 0 || active !== undefined || started.has(n)) {
        return { kind: 'invalid-boundaries' }
      }
      started.add(n)
      active = { turn: n, first: index }
    } else if (event.type === 'turn/end') {
      const reason = event.data.reason?.kind
      if (active === undefined || active.turn !== event.data.turn || typeof reason !== 'string') {
        return { kind: 'invalid-boundaries' }
      }
      if (active.turn === turn) {
        selected = { first: active.first, last: index, completed: reason === 'completed' }
      }
      active = undefined
    }
  }

  if (selected === undefined) return { kind: active?.turn === turn ? 'open-turn' : 'not-found' }
  if (!selected.completed) return { kind: 'unsupported-end' }

  const scope = events.slice(selected.first, selected.last + 1)
  // Explicit turn tags on trace events must agree with the selected interval.
  for (const event of scope) {
    if ((event.type === 'assistant/message' || event.type === 'tool/call' || event.type === 'tool/result') &&
        event.data.turn !== turn) return { kind: 'invalid-boundaries' }
  }

  // Do not supply the session's source path or its title; keep its display policy.
  const markdown = formatSessionMarkdown(scope.filter(event => event.type !== 'session/title'))
  const titleEnd = markdown.indexOf('\n')
  if (titleEnd < 0) throw new Error('Unexpected formatter output')
  return { kind: 'ok', markdown: `# Turn ${turn}${markdown.slice(titleEnd)}` }
}
