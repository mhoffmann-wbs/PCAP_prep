// One valid item of each kind, used by schema and quality tests, and two
// exercises (one per kind) for the exercise checker.
import type { Exercise, Item } from '../content/schema'

type Of<K extends Item['kind']> = Extract<Item, { kind: K }>

const opt = (text: string, correct = false) => ({ text, correct, rationale: `Because of ${text}.` })

export const SINGLE: Of<'single'> = {
  id: '2.2.3-01',
  kind: 'single',
  objectiveId: '2.2.3',
  subpoints: ['2.2.3.2'],
  stem: 'What is the output of the following code?',
  code: 'for i in range(1, 7, 2):\n    print(i, end=" ")',
  output: '1 3 5 ',
  outputKey: true,
  options: [opt('1 3 5', true), opt('1 3 5 7'), opt('2 4 6'), opt('1 2 3 4 5 6')],
  explanation: 'range(1, 7, 2) starts at 1 and steps by 2, stopping before 7.',
}

export const MULTI: Of<'multi'> = {
  id: '1.3.2-01',
  kind: 'multi',
  objectiveId: '1.3.2',
  subpoints: ['1.3.2.4'],
  stem: 'Which of these are valid Python identifiers? (Select TWO)',
  select: 2,
  options: [opt('shopping_list', true), opt('_total', true), opt('2nd_place'), opt('for'), opt('my-pet')],
  explanation: 'Identifiers start with a letter or underscore and cannot be keywords.',
}

export const GAP: Of<'gap'> = {
  id: '3.4.1-01',
  kind: 'gap',
  objectiveId: '3.4.1',
  subpoints: ['3.4.1.5'],
  stem: 'Fill in the blanks so the program prints each pet and its age.',
  code: 'ages = {"Rex": 3, "Tom": 5}\nfor name, age in ages.__BLANK1__():\n    print(name, age)',
  output: 'Rex 3\nTom 5\n',
  blanks: [{ n: 1, kind: 'choice', choices: ['keys', 'values', 'items'], answer: 'items', rationale: 'items() yields pairs.' }],
  explanation: 'items() gives key-value pairs that unpack into name and age.',
}

export const ORDER: Of<'order'> = {
  id: '1.4.1-01',
  kind: 'order',
  objectiveId: '1.4.1',
  subpoints: ['1.4.1.1'],
  stem: 'Put the lines in order so the program prints the total price.',
  mode: 'code',
  lines: ['price = 4', 'qty = 3', 'total = price * qty', 'print(total)'],
  altOrders: [[1, 0, 2, 3]],
  output: '12\n',
  rationale: 'Both variables must exist before total is computed, and total before it is printed.',
  explanation: 'A name must be assigned before a later line uses it; price and qty can come in either order.',
}

export const INSERT: Of<'insert'> = {
  id: '4.1.2-01',
  kind: 'insert',
  objectiveId: '4.1.2',
  subpoints: ['4.1.2.1'],
  stem: 'Which line makes the program print 12?',
  code: 'def area(w, h):\n    # >>> INSERT <<<\n\nprint(area(3, 4))',
  output: '12\n',
  options: [opt('return w * h', true), opt('print(w * h)'), opt('w * h'), opt('return w + h')],
  explanation: 'The function must return the product so print() can display it.',
}

export const ALL_KINDS = [SINGLE, MULTI, GAP, ORDER, INSERT]

// Not real content: generic list exercises, so checker tests don't depend on the bank.
export const EXERCISE_FN: Extract<Exercise, { kind: 'function' }> = {
  id: "3.1.1-e1",
  objectiveId: "3.1.1",
  subpoints: [
    "3.1.1.3",
    "3.1.1.4"
  ],
  kind: "function",
  title: "Ends of the queue",
  prompt: "A café keeps its waiting customers in a list, first in line first.\n\nWrite a function `ends(queue)` that returns a new list with two names: the first person in the queue and the last one. Use indexes, not a loop.\n\nFor example, `ends([\"Ana\", \"Ben\", \"Cleo\"])` returns `[\"Ana\", \"Cleo\"]`. A queue with one person returns that name twice.",
  starter: "def ends(queue):\n    # return [first, last]\n    pass\n",
  solution: "def ends(queue):\n    return [queue[0], queue[-1]]\n",
  hints: [
    "The first element is at index 0. What index reaches the last element without knowing the length?",
    "A negative index counts from the end: `queue[-1]` is the last element.",
    "`return [queue[0], queue[-1]]`"
  ],
  checks: [
    {
      call: "ends([\"Ana\", \"Ben\", \"Cleo\"])",
      expect: "[\"Ana\", \"Cleo\"]"
    },
    {
      call: "ends([\"Dev\", \"Eli\"])",
      expect: "[\"Dev\", \"Eli\"]"
    },
    {
      call: "ends([\"Fay\"])",
      expect: "[\"Fay\", \"Fay\"]"
    },
    {
      call: "ends([\"Gus\", \"Hal\", \"Ivy\", \"Jo\", \"Kim\"])",
      expect: "[\"Gus\", \"Kim\"]"
    }
  ]
}

export const EXERCISE_IO: Extract<Exercise, { kind: 'io' }> = {
  id: "3.1.1-e2",
  objectiveId: "3.1.1",
  subpoints: [
    "3.1.1.2",
    "3.1.1.4",
    "3.1.1.5",
    "3.1.1.6"
  ],
  kind: "io",
  title: "Every other day",
  prompt: "The list `temps` holds a week of midday temperatures, Monday first.\n\nPrint three lines, each using one slice of `temps`:\n\n1. the weekend (the last two days),\n2. every other day starting with Monday,\n3. the whole week backwards.\n\nThen make a copy of `temps` with a slice, set the copy's first element to `0`, and print `temps` again to show the original didn't change.",
  starter: "temps = [18, 21, 19, 24, 22, 17, 20]\n\n",
  solution: "temps = [18, 21, 19, 24, 22, 17, 20]\n\nprint(temps[-2:])\nprint(temps[::2])\nprint(temps[::-1])\ncopy = temps[:]\ncopy[0] = 0\nprint(temps)\n",
  hints: [
    "A slice is `list[start:stop:step]`, and every part can be left out.",
    "`temps[-2:]` starts two from the end and runs to the end; a step of 2 skips every other element; a step of -1 walks backwards.",
    "`copy = temps[:]` makes a new list, so changing `copy[0]` leaves `temps` alone."
  ],
  cases: [
    {
      stdin: "",
      stdout: "[17, 20]\n[18, 19, 22, 20]\n[20, 17, 22, 24, 19, 21, 18]\n[18, 21, 19, 24, 22, 17, 20]\n"
    }
  ]
}
