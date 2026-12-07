import { Children, type ComponentProps, type ReactNode, isValidElement, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { CodeBlock } from '../components/Inline'
import { RunnerPanel } from '../components/RunnerPanel'
import { FILE_FENCE, fileText } from '../content/snippets'
import { normaliseOutput } from './normalise'

type Fence = { lang: string; text: string }

/** The language and text of a fenced block as MDX renders it: <pre><code className="language-x">. */
function fenceOf(node: ReactNode): Fence | null {
  if (!isValidElement(node)) return null
  const code = (node.props as { children?: ReactNode }).children
  if (!isValidElement(code)) return null
  const props = code.props as { className?: string; children?: ReactNode }
  const lang = props.className?.replace(/^language-/, '') ?? ''
  const text = Children.toArray(props.children).join('').replace(/\n$/, '')
  return { lang, text }
}

const LABELS: Record<string, string> = { output: 'Output', error: 'Error', input: 'Input typed by the user' }

function LabelledBlock({ lang, text }: Fence) {
  return (
    <div className="not-prose my-3">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{LABELS[lang]}</p>
      <pre className={`mt-1 rounded-lg border p-3 font-mono text-sm ${lang === 'error' ? 'border-red-600 bg-red-50' : 'border-slate-300 bg-white'}`}>
        {text}
      </pre>
    </div>
  )
}

const isFile = (f: Fence) => f.lang.startsWith(FILE_FENCE)

/** The ```file:<path> blocks among `blocks`, as a files map for the runner (undefined if none). */
function filesOf(blocks: Fence[]): Record<string, string> | undefined {
  const files = blocks.filter(isFile)
  return files.length ? Object.fromEntries(files.map((f) => [f.lang.slice(FILE_FENCE.length), fileText(f.text)])) : undefined
}

/** A file next to the snippet (a module it imports, or data it reads), shown under its path. */
function FileBlock({ lang, text }: Fence) {
  return (
    <div className="not-prose my-3">
      <p className="font-mono text-xs font-medium text-slate-500">{lang.slice(FILE_FENCE.length)}</p>
      <div className="mt-1">
        <CodeBlock code={text} />
      </div>
    </div>
  )
}

/** A Python snippet with a Run button that opens an editable runner. */
export function Runnable({ code, files }: { code: string; files?: Record<string, string> }) {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  return (
    <div className="not-prose my-4 space-y-2">
      {open ? (
        <RunnerPanel
          initialCode={code}
          files={files}
          autoRun
          minLines={3}
          renderActions={(current, stdin) => (
            <button
              type="button"
              onClick={() => navigate('/step', { state: { code: current, stdin, files } })}
              className="rounded border border-slate-300 px-3 py-2 text-sm"
            >
              Step through
            </button>
          )}
        />
      ) : (
        <>
          <CodeBlock code={code} />
          <button type="button" onClick={() => setOpen(true)} className="rounded border border-brand px-3 py-1 text-sm text-brand-dark">
            ▶ Run and edit
          </button>
        </>
      )}
    </div>
  )
}

/** Overrides <pre>: Python becomes runnable; output, error and input blocks get labels. */
function Pre(props: ComponentProps<'pre'>) {
  const fence = fenceOf(<pre {...props} />)
  if (fence?.lang === 'python') return <Runnable code={fence.text} />
  if (fence && isFile(fence)) return <FileBlock {...fence} />
  if (fence && fence.lang in LABELS) return <LabelledBlock {...fence} />
  return (
    <div className="not-prose my-4">
      <CodeBlock code={fence?.text ?? ''} />
    </div>
  )
}

/**
 * A program made of several files: the ```file:<path> blocks are shown under
 * their paths and handed to the runner of the ```python block that follows.
 */
export function Project({ children }: { children: ReactNode }) {
  const items = Children.toArray(children)
  const files = filesOf(items.map(fenceOf).filter((f): f is Fence => !!f))
  return (
    <>
      {items.map((child, i) => {
        const fence = fenceOf(child)
        if (fence?.lang === 'python') return <Runnable key={i} code={fence.text} files={files} />
        if (fence && isFile(fence)) return <FileBlock key={i} {...fence} />
        if (fence && fence.lang in LABELS) return <LabelledBlock key={i} {...fence} />
        return child
      })}
    </>
  )
}

/**
 * A predict-the-output check: shows the code, asks for a guess, and only then
 * reveals the real output (and lets the learner run it).
 */
export function Predict({ children }: { children: ReactNode }) {
  // MDX passes the fenced blocks as <pre> elements (rendered through Pre).
  const blocks = Children.toArray(children)
    .map(fenceOf)
    .filter((f): f is Fence => !!f)
  const files = filesOf(blocks)
  const code = blocks.find((b) => b.lang === 'python')
  const answer = blocks.find((b) => b.lang === 'output' || b.lang === 'error')
  const [guess, setGuess] = useState('')
  const [revealed, setRevealed] = useState(false)
  if (!code || !answer) return null
  const matched = normaliseOutput(guess) === normaliseOutput(answer.text)
  return (
    <div className="not-prose my-6 space-y-3 rounded-lg border-2 border-accent bg-white p-4">
      <p className="font-semibold">What does this print?</p>
      {blocks.filter(isFile).map((f) => (
        <FileBlock key={f.lang} {...f} />
      ))}
      <CodeBlock code={code.text} />
      <label className="block text-sm">
        Your guess
        <textarea
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          disabled={revealed}
          rows={Math.max(2, answer.text.split('\n').length)}
          spellCheck={false}
          className="mt-1 block w-full rounded border border-slate-300 bg-white p-2 font-mono text-sm"
        />
      </label>
      {revealed ? (
        <>
          <p className={`font-semibold ${matched ? 'text-green-600' : 'text-slate-700'}`}>
            {matched ? '✓ Exactly right.' : 'Compare your guess with the real result:'}
          </p>
          <LabelledBlock {...answer} />
          <Runnable code={code.text} files={files} />
        </>
      ) : (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          disabled={guess.trim() === ''}
          className="rounded bg-brand px-4 py-2 text-sm font-medium text-chalk disabled:opacity-40"
        >
          Reveal the answer
        </button>
      )}
      {!revealed && <p className="text-xs text-slate-500">Write your guess first: predicting before you look is what makes it stick.</p>}
    </div>
  )
}

/** Links starting with / go through the router; others open in a new tab. */
function A({ href = '', ...props }: ComponentProps<'a'>) {
  if (href.startsWith('/')) return <Link to={href} {...props} />
  return <a href={href} target="_blank" rel="noreferrer" {...props} />
}

export const lessonComponents = { pre: Pre, a: A, Predict, Project }

/** Overrides <pre> for print-first pages: Python stays static; output, error and input blocks get labels. */
function StaticPre(props: ComponentProps<'pre'>) {
  const fence = fenceOf(<pre {...props} />)
  if (fence && isFile(fence)) return <FileBlock {...fence} />
  if (fence && fence.lang in LABELS) return <LabelledBlock {...fence} />
  return (
    <div className="not-prose my-3 break-inside-avoid">
      <CodeBlock code={fence?.text ?? ''} />
    </div>
  )
}

export const guideComponents = { pre: StaticPre, a: A }
