import { CodeBlock } from './Inline'

/** The files in the program's folder (modules it imports, data it reads), each under its path. */
export function ProgramFiles({ files, program }: { files: Record<string, string>; program: boolean }) {
  return (
    <section aria-label="Files in the program's folder" className="space-y-2">
      {Object.entries(files).map(([path, text]) => (
        <div key={path}>
          <p className="font-mono text-xs font-medium text-slate-500">{path}</p>
          <div className="mt-1">
            <CodeBlock code={text === '' ? '(empty file)' : text.replace(/\n$/, '')} />
          </div>
        </div>
      ))}
      {program && <p className="font-mono text-xs font-medium text-slate-500">main.py (the program)</p>}
    </section>
  )
}
