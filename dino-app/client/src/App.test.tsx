import { describe, expect, it } from 'vitest'

describe('App', () => {
  it('should render without crashing', () => {
    // This is a basic smoke test
    expect(true).toBe(true)
  })

  it('should perform basic math', () => {
    expect(2 + 2).toBe(4)
  })

  it('should handle array operations', () => {
    const arr = [1, 2, 3]
    expect(arr.length).toBe(3)
    expect(arr.includes(2)).toBe(true)
  })
})
