// Detects Python features in code that only one of the two exams teaches, so a
// question (or lesson snippet) shown on one track never relies on a topic that
// track's syllabus leaves out.
import type { ExamId } from './blueprint'

export type Feature =
  // PCAP-31-04 only
  | 'match-case'
  | 'loop else'
  | 'pathlib'
  | 'getattr'
  // PCAP-31-03 only
  | 'platform'
  | 'errno'

/** The only exam that teaches each feature. */
export const FEATURE_EXAM: Record<Feature, ExamId> = {
  'match-case': '31-04',
  'loop else': '31-04',
  pathlib: '31-04',
  getattr: '31-04',
  platform: '31-03',
  errno: '31-03',
}

/** Removes string literals (keeping f-string prefixes visible) and comments. */
function stripStrings(code: string): string {
  return code
    .replace(/("""|''')[\s\S]*?\1/g, '""')
    .replace(/((?:\b[rRbBfF]{1,2})?)("([^"\\\n]|\\.)*"|'([^'\\\n]|\\.)*')/g, (_, prefix: string) => `${prefix}""`)
    .replace(/#.*$/gm, '')
}

function hasLoopElse(code: string): boolean {
  const openers: { indent: number; word: string }[] = []
  for (const line of code.split('\n')) {
    if (!line.trim()) continue
    const indent = line.length - line.trimStart().length
    while (openers.length && openers.at(-1)!.indent > indent) openers.pop()
    const word = line.trim().match(/^(if|elif|else|for|while|try|except|finally|with|def)\b/)?.[1]
    if (word === 'else') {
      const opener = [...openers].reverse().find((o) => o.indent === indent)
      if (opener && (opener.word === 'for' || opener.word === 'while')) return true
    }
    if (word && line.trimEnd().endsWith(':')) {
      while (openers.length && openers.at(-1)!.indent >= indent) openers.pop()
      openers.push({ indent, word: word === 'elif' ? 'if' : word })
    }
  }
  return false
}

export function detectFeatures(source: string): Set<Feature> {
  const code = stripStrings(source)
  const found = new Set<Feature>()
  const add = (f: Feature, test: boolean) => test && found.add(f)
  add('match-case', /^[ \t]*match\s+.+:[ \t]*$/m.test(code) && /^[ \t]*case\s+.+:/m.test(code))
  add('loop else', hasLoopElse(source))
  add('pathlib', /\b(import|from)\s+pathlib\b/.test(code))
  add('getattr', /\bgetattr\(/.test(code))
  add('platform', /\b(import|from)\s+platform\b/.test(code))
  add('errno', /\berrno\b/.test(code))
  return found
}

/** The objectives that teach each feature; their lessons may use it on any track. */
export const FEATURE_HOME: Record<Feature, string[]> = {
  'match-case': ['5.2.1'],
  'loop else': ['5.2.2'],
  pathlib: ['5.4.3'],
  getattr: ['4.4.1'],
  platform: ['x.3'],
  errno: ['x.8'],
}

/** Features in `source` that `exam` does not teach. */
export const foreignFeatures = (source: string, exam: ExamId): Feature[] => [...detectFeatures(source)].filter((f) => FEATURE_EXAM[f] !== exam)
