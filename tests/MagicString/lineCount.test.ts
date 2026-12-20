import { assert, describe, it } from 'vitest'
import { IntegrityCheckingMagicString as MagicString } from '../__utils/IntegrityCheckingMagicString.ts'

describe('magicString.lineCount', () => {
  it('returns 0 for an empty string', () => {
    assert.equal(new MagicString('').lineCount(), 0)
  })

  it('returns 1 for a single line without a trailing newline', () => {
    assert.equal(new MagicString('abc').lineCount(), 1)
  })

  it('returns 1 for a single line with a trailing newline', () => {
    assert.equal(new MagicString('abc\n').lineCount(), 1)
  })

  it('returns the correct count for multiple lines', () => {
    assert.equal(new MagicString('a\nb').lineCount(), 2)
  })

  it('does not count a trailing newline as an extra line', () => {
    assert.equal(new MagicString('a\nb\n').lineCount(), 2)
  })

  it('counts empty lines between newlines', () => {
    assert.equal(new MagicString('a\n\nb').lineCount(), 3)
  })

  it('counts lines added via overwrite', () => {
    const s = new MagicString('a')
    s.overwrite(0, 1, 'x\ny')
    assert.equal(s.lineCount(), 2)
  })

  it('counts lines added via prepend/append only through chunk body, not intro/outro', () => {
    const s = new MagicString('a\nb')
    s.prepend('---\n')
    s.append('\n---')
    // prepend/append set intro/outro; lineCount only counts chunk body
    assert.equal(s.lineCount(), 2)
  })

  it('counts lines across multiple chunks', () => {
    const s = new MagicString('a\nb\nc')
    assert.equal(s.lineCount(), 3)
  })

  it('returns 0 after removing all content', () => {
    const s = new MagicString('a\nb')
    s.remove(0, 3)
    assert.equal(s.lineCount(), 0)
  })

  it('counts whitespace-only content as a line', () => {
    assert.equal(new MagicString('   ').lineCount(), 1)
  })

  it('counts a string of only newlines', () => {
    assert.equal(new MagicString('\n\n').lineCount(), 2)
  })
})
