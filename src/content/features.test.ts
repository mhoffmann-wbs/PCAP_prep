import { describe, expect, it } from 'vitest'
import { detectFeatures } from './features'

const has = (code: string) => [...detectFeatures(code)]

describe('detectFeatures', () => {
  it.each([
    ['match command:\n    case "go":\n        pass\n    case _:\n        pass', 'match-case'],
    ['for i in range(3):\n    pass\nelse:\n    print("done")', 'loop else'],
    ['while n > 0:\n    n -= 1\nelse:\n    print(n)', 'loop else'],
    ['from pathlib import Path', 'pathlib'],
    ['print(getattr(rex, "name"))', 'getattr'],
    ['import platform\nprint(platform.system())', 'platform'],
    ['import errno', 'errno'],
    ['except OSError as e:\n    print(e.errno)', 'errno'],
  ])('finds %s → %s', (code, feature) => {
    expect(has(code)).toContain(feature)
  })

  it('ignores features inside strings and comments, and plain code', () => {
    expect(has('print("import platform, errno")  # match x: case 1: from pathlib import Path')).toEqual([])
    expect(has('match = 3\nprint(match)')).toEqual([])
    expect(has('if x > 2:\n    print("big")\nelse:\n    print("small")')).toEqual([])
    expect(has('for x in [1, 2]:\n    if x:\n        pass\n    else:\n        pass')).toEqual([])
    expect(has('d = {"a": 1}\nprint(d.items(), 7 // 2, 2 ** 3, a and b or c)')).toEqual([])
  })
})
