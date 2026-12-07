import { describe, expect, it } from 'vitest'
import { extractSnippets } from './snippets'

const fence = (lang: string, body: string) => ['```' + lang, body, '```'].join('\n')

describe('extractSnippets', () => {
  it('pairs a python block with the input and output blocks right after it', () => {
    const src = [fence('python', 'x = input()\nprint(x)'), '', fence('input', 'Ann'), '', fence('output', 'Ann')].join('\n')
    expect(extractSnippets(src)).toEqual([{ line: 1, code: 'x = input()\nprint(x)', stdin: 'Ann', output: 'Ann' }])
  })

  it('reads error claims and leaves blocks separated by prose unpaired', () => {
    const src = [fence('python', '1/0'), fence('error', 'ZeroDivisionError: division by zero'), 'Some prose.', fence('output', 'x')].join('\n')
    expect(extractSnippets(src)).toEqual([{ line: 1, code: '1/0', error: 'ZeroDivisionError: division by zero' }])
    const unpaired = [fence('python', 'print(1)'), 'Then:', fence('output', '1')].join('\n')
    expect(extractSnippets(unpaired)[0]?.output).toBeUndefined()
  })

  it('gives a python block the file blocks right before it, and notes its wrapper', () => {
    const src = [
      '<Project>',
      '',
      fence('file:shop/__init__.py', ''),
      '',
      fence('file:shop/cart.py', 'TAX = 2'),
      fence('python', 'from shop.cart import TAX\nprint(TAX)'),
      fence('output', '2'),
      '',
      '</Project>',
      '',
      fence('file:notes.txt', 'hi'),
      'Prose in between, so the next snippet gets no files.',
      fence('python', 'print(1)'),
    ].join('\n')
    expect(extractSnippets(src)).toEqual([
      { line: 10, code: 'from shop.cart import TAX\nprint(TAX)', output: '2', files: { 'shop/__init__.py': '', 'shop/cart.py': 'TAX = 2\n' }, wrapper: 'Project' },
      { line: 24, code: 'print(1)' },
    ])
  })
})
