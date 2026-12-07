// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { pythonRunner } from '../python/client'
import { Predict, Project } from './components'

/** A fenced block as MDX renders it. */
const fence = (lang: string, text: string) => (
  <pre>
    <code className={`language-${lang}`}>{`${text}\n`}</code>
  </pre>
)

const ok = { stdout: '3\n', stderr: '', error: null, trace: null, files: {}, timedOut: false, checks: [] }

describe('lesson components', () => {
  it('Project shows each file under its path and runs the code with the files', async () => {
    const run = vi.spyOn(pythonRunner, 'run').mockResolvedValue(ok)
    render(
      <MemoryRouter>
        <Project>
          {fence('file:shop/cart.py', 'TAX = 3')}
          {fence('python', 'from shop.cart import TAX\nprint(TAX)')}
          {fence('output', '3')}
        </Project>
      </MemoryRouter>,
    )
    expect(screen.getByText('shop/cart.py')).toBeInTheDocument()
    expect(screen.getByText('Output')).toBeInTheDocument()
    await userEvent.setup().click(screen.getByRole('button', { name: '▶ Run and edit' }))
    await vi.waitFor(() => expect(run).toHaveBeenCalledWith(expect.objectContaining({ files: { 'shop/cart.py': 'TAX = 3\n' } }), expect.anything()))
    run.mockRestore()
  })

  it('Predict shows the files with the code and runs with them after the reveal', async () => {
    const run = vi.spyOn(pythonRunner, 'run').mockResolvedValue(ok)
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <Predict>
          {fence('file:prices.py', 'TEA = 3')}
          {fence('python', 'import prices\nprint(prices.TEA)')}
          {fence('output', '3')}
        </Predict>
      </MemoryRouter>,
    )
    expect(screen.getByText('prices.py')).toBeInTheDocument()
    await user.type(screen.getByLabelText('Your guess'), '3')
    await user.click(screen.getByRole('button', { name: 'Reveal the answer' }))
    await user.click(screen.getByRole('button', { name: '▶ Run and edit' }))
    await vi.waitFor(() => expect(run).toHaveBeenCalledWith(expect.objectContaining({ files: { 'prices.py': 'TEA = 3\n' } }), expect.anything()))
    run.mockRestore()
  })
})
