import { describe, expect, it } from 'vitest'
import {
  CORE_OBJECTIVES,
  EXAM_PROFILES,
  EXTRA_OBJECTIVES,
  GROUPS,
  OBJECTIVE_BY_ID,
  OBJECTIVES,
  mockShape,
  objectiveInExam,
  subpointInExam,
} from './blueprint'

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0)

describe('blueprint', () => {
  it('has 42 core objectives and 8 extras with unique ids', () => {
    expect(CORE_OBJECTIVES).toHaveLength(42)
    expect(EXTRA_OBJECTIVES.map((o) => o.id)).toEqual(['x.1', 'x.2', 'x.3', 'x.4', 'x.5', 'x.6', 'x.7', 'x.8'])
    expect(OBJECTIVE_BY_ID.size).toBe(OBJECTIVES.length)
  })

  it('numbers objectives and sub-points consistently', () => {
    for (const o of CORE_OBJECTIVES) expect(o.id.startsWith(`${o.groupId}.`)).toBe(true)
    for (const o of OBJECTIVES) {
      expect(GROUPS[o.groupId]).toBeTruthy()
      expect(o.subpoints.length).toBeGreaterThanOrEqual(3)
      o.subpoints.forEach((s, i) => expect(s.id).toBe(`${o.id}.${i + 1}`))
      // Code in titles and sub-points is wrapped in backticks, in pairs.
      for (const text of [o.title, ...o.subpoints.map((s) => s.text)]) expect(text.split('`').length % 2).toBe(1)
    }
  })

  it('tags the extras 31-03 only, with a 31-03 source', () => {
    for (const o of EXTRA_OBJECTIVES) {
      expect(o.exams).toEqual(['31-03'])
      expect(o.source).toMatch(/^PCAP-31-03 /)
    }
  })

  it('tags exactly the 31-04-only topics', () => {
    const only3104 = CORE_OBJECTIVES.filter((o) => !objectiveInExam(o, '31-03')).map((o) => o.id)
    expect(only3104).toEqual(['1.3.1', '5.2.1', '5.2.2', '5.4.3', '6.1.1', '6.1.2', '6.2.1', '6.2.2', '6.3.1', '6.3.2'])
    const taggedSubpoints = CORE_OBJECTIVES.flatMap((o) => o.subpoints.filter((s) => s.exams).map((s) => s.id))
    expect(taggedSubpoints).toEqual(['1.2.1.5', '3.2.3.4', '4.4.1.3', '4.6.2.4', '5.1.2.5'])
    expect(subpointInExam('1.2.1.5', '31-03')).toBe(false)
    expect(subpointInExam('1.2.1.4', '31-03')).toBe(true)
    expect(subpointInExam('5.2.1.1', '31-03')).toBe(false)
    expect(subpointInExam('x.3.1', '31-04')).toBe(false)
    expect(subpointInExam('9.9.9.9', '31-04')).toBe(false)
  })

  describe.each(Object.values(EXAM_PROFILES))('$name profile', (profile) => {
    it('has weights summing to 100 and item counts summing to the exam length', () => {
      expect(sum(profile.sections.map((s) => s.weight))).toBe(100)
      expect(sum(profile.sections.map((s) => s.items))).toBe(profile.items)
    })

    it('maps every objective of the exam to exactly one section', () => {
      const mapped = profile.sections.flatMap((s) => s.objectiveIds)
      expect(new Set(mapped).size).toBe(mapped.length)
      const expected = OBJECTIVES.filter((o) => objectiveInExam(o, profile.id)).map((o) => o.id)
      expect([...mapped].sort()).toEqual([...expected].sort())
    })
  })

  it('gives each 31-04 section one item per objective', () => {
    for (const s of EXAM_PROFILES['31-04'].sections) expect(s.items).toBe(s.objectiveIds.length)
  })

  it('places the extras in the right 31-03 sections', () => {
    const extrasIn = (id: string) => EXAM_PROFILES['31-03'].sections.find((s) => s.id === id)!.objectiveIds.filter((o) => o.startsWith('x.'))
    expect(extrasIn('1')).toEqual(['x.1', 'x.2', 'x.3', 'x.4'])
    expect(extrasIn('2')).toEqual(['x.5'])
    expect(extrasIn('3')).toEqual(['x.6', 'x.7'])
    expect(extrasIn('4')).toEqual([])
    expect(extrasIn('5')).toEqual(['x.8'])
  })

  it('scales the extended 31-04 mock at the real pace', () => {
    expect(mockShape('31-04', false)).toEqual({ items: 42, minutes: 65 })
    expect(mockShape('31-04', true)).toEqual({ items: 50, minutes: 77 })
    expect(mockShape('31-03', true)).toEqual({ items: 40, minutes: 65 })
  })
})
