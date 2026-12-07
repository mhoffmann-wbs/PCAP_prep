// The error messages come from real Python (Pyodide), never from memory.
import type { PyodideAPI } from 'pyodide'
import { beforeAll, describe, expect, it } from 'vitest'
import { OBJECTIVE_BY_ID } from '../content/blueprint'
import { PYODIDE_LOAD_MS, getPyodide } from '../test/pyodide'
import { TIMEOUT_TYPE, explainError } from './explain'
import { runPython } from './runtime'

let py: PyodideAPI
beforeAll(async () => {
  py = await getPyodide()
}, PYODIDE_LOAD_MS)

const CASES: [key: string, code: string, files?: Record<string, string>][] = [
  ['missing-colon', 'if True\n    pass'],
  ['unclosed-bracket', 'print("hi"'],
  ['unterminated-string', 'print("hi)'],
  ['assign-vs-compare', 'x = 1\nif x = 1:\n    pass'],
  ['cannot-assign', '5 = x'],
  ['invalid-syntax', 'class = 3'],
  ['expected-indent', 'if True:\nprint(1)'],
  ['unexpected-indent', 'x = 1\n    y = 2'],
  ['unindent-mismatch', 'if True:\n        x = 1\n    y = 2'],
  ['concat-str', 'print("Age: " + 30)'],
  ['unsupported-operand', 'print("3" - 1)'],
  ['missing-argument', 'def f(a, b):\n    pass\nf(1)'],
  ['too-many-arguments', 'def f(a):\n    pass\nf(1, 2)'],
  ['not-callable', 'total = 5\ntotal()'],
  ['item-assignment', 's = "cat"\ns[0] = "b"'],
  ['none-subscript', 'nums = [3, 1].sort()\nprint(nums[0])'],
  ['not-supported-between', 'print(3 < "4")'],
  ['invalid-literal', 'int("ten")'],
  ['float-conversion', 'float("3,5")'],
  ['unpack', 'a, b = 1, 2, 3'],
  ['not-in-list', '[1, 2].index(5)'],
  ['name-not-defined', 'print(scroe)'],
  ['unbound-local', 'n = 1\ndef f():\n    n += 1\nf()'],
  ['index-out-of-range', 'print([1, 2][2])'],
  ['key-missing', 'print({"a": 1}["b"])'],
  ['zero-division', 'print(1 // 0)'],
  ['none-attribute', 'x = None\nx.append(1)'],
  ['no-attribute', '[].push(1)'],
  ['file-not-found', 'open("missing.txt")'],
  ['eof', 'input()'],
  ['recursion', 'def f():\n    return f()\nf()'],
  ['missing-self', 'class Dog:\n    def bark():\n        pass\nDog().bark()'],
  ['mro', 'class A:\n    pass\nclass B(A):\n    pass\nclass C(A, B):\n    pass'],
  ['module-attribute', 'import math\nmath.squareroot(4)'],
  ['mangled', 'class Account:\n    def __init__(self):\n        self.__balance = 1\nprint(Account().__balance)'],
  ['module-not-found', 'import shopping_cart'],
  ['circular-import', 'import a', { 'a.py': 'from b import g\ndef f():\n    pass\n', 'b.py': 'from a import f\ndef g():\n    pass\n' }],
  ['cannot-import-name', 'from prices import TAX', { 'prices.py': 'TEA = 3\n' }],
  ['file-exists', 'open("notes.txt", "x")', { 'notes.txt': '' }],
  ['unicode-encode', '"€".encode("ascii")'],
  ['assertion', 'assert 1 > 2, "one is not bigger"'],
]

describe('explainError', () => {
  it.each(CASES)('explains %s', (key, code, files) => {
    const { error } = runPython(py, { code, files })
    expect(error).not.toBeNull()
    const explanation = explainError(error!)
    expect(explanation.key).toBe(key)
    expect(OBJECTIVE_BY_ID.has(explanation.lessonId)).toBe(true)
  })

  it('explains a timeout and falls back for unknown errors', () => {
    expect(explainError({ type: TIMEOUT_TYPE, message: '', line: null, traceback: '' }).key).toBe('timeout')
    const r = runPython(py, { code: 'raise OverflowError("big")' })
    expect(explainError(r.error!)).toMatchObject({ key: 'generic', title: 'OverflowError', lessonId: '2.1.3' })
  })
})
