// @vitest-environment jsdom
import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { CardText } from './CardFace'

describe('CardText', () => {
  it('renders **bold** terms but leaves power operators and code alone', () => {
    const { container } = render(<CardText text={'**Unicode** numbers characters; 2 ** 3 is 8, and `f(**kw)` unpacks.\n\nNext **paragraph**.'} />)
    expect([...container.querySelectorAll('strong')].map((s) => s.textContent)).toEqual(['Unicode', 'paragraph'])
    expect(container.querySelectorAll('p')).toHaveLength(2)
    expect(container.textContent).toContain('2 ** 3 is 8')
    expect(container.querySelector('code')?.textContent).toBe('f(**kw)')
  })
})
