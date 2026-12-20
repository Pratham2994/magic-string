import { assert, describe, it } from 'vitest'
import { IntegrityCheckingMagicString as MagicString } from '../__utils/IntegrityCheckingMagicString.ts'

describe('magicString.startsWith', () => {
  it('returns true when the body starts with the prefix', () => {
    assert.equal(new MagicString('hello').startsWith('hel'), true)
  })

  it('returns false when the body does not start with the prefix', () => {
    assert.equal(new MagicString('hello').startsWith('world'), false)
  })

  it('returns true when prepend makes it match', () => {
    const s = new MagicString('world')
    s.prepend('hello ')
    assert.equal(s.startsWith('hello '), true)
  })

  it('returns false when prepend does not match', () => {
    const s = new MagicString('world')
    s.prepend('goodbye ')
    assert.equal(s.startsWith('hello '), false)
  })

  it('returns true for an empty prefix', () => {
    assert.equal(new MagicString('abc').startsWith(''), true)
  })

  it('returns true for an empty string with an empty prefix', () => {
    assert.equal(new MagicString('').startsWith(''), true)
  })

  it('returns false for an empty string with a non-empty prefix', () => {
    assert.equal(new MagicString('').startsWith('a'), false)
  })

  it('matches the full prefix exactly', () => {
    const s = new MagicString('hello')
    s.prepend('say: ')
    assert.equal(s.startsWith('say: hello'), true)
    assert.equal(s.startsWith('say: hell'), true)
    assert.equal(s.startsWith('say: hellox'), false)
  })

  it('considers newlines from prepend', () => {
    const s = new MagicString('world')
    s.prepend('hello\n')
    assert.equal(s.startsWith('hello\n'), true)
    assert.equal(s.startsWith('hello'), true)
  })

  it('returns this for chaining compatibility', () => {
    const s = new MagicString('abc')
    assert.strictEqual(s.startsWith('a'), true)
  })
})
