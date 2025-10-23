import { checkTags } from './tagChecker'

describe('Tag Checker', () => {
  // Basic test cases
  test('correctly nested tags', () => {
    expect(checkTags('The following text<C><B>is centred and in boldface</B></C>'))
      .toBe('Correctly tagged paragraph')
  })

  test('invalid tags ignored', () => {
    expect(checkTags(String.raw`<B>This <\g>is <B>boldface</B> in <<*> a</B> <\6> <<d>sentence`))
      .toBe('Correctly tagged paragraph')
  })

  test('wrongly nested tags', () => {
    expect(checkTags('<B><C> This should be centred and in boldface, but the tags are wrongly nested </B></C>'))
      .toBe('Expected </C> found </B>')
  })

  test('extra closing tag', () => {
    expect(checkTags('<B>This should be in boldface, but there is an extra closing tag</B></C>'))
      .toBe('Expected # found </C>')
  })

  test('missing closing tag', () => {
    expect(checkTags('<B><C>This should be centred and in boldface, but there is a missing closing tag</C>'))
      .toBe('Expected </B> found #')
  })

  // Additional edge cases
  test('plain text no tags', () => {
    expect(checkTags('Just plain text'))
      .toBe('Correctly tagged paragraph')
  })

  test('single opening tag', () => {
    expect(checkTags('<B>Text'))
      .toBe('Expected </B> found #')
  })

  test('multiple nested tags', () => {
    expect(checkTags('<A><B><C>Text</C></B></A>'))
      .toBe('Correctly tagged paragraph')
  })
})