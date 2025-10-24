const isUpperCaseRegex = (char: string | undefined) => {
  return char !== undefined && /[A-Z]/.test(char)
}

export const checkTags = (input: string): string => {
  const stack: string[] = []
  let i = 0

  // 1. Parse the string until we hit an opening angle bracket
  while (i < input.length) {
    if (input[i] === "<") {
      const startPos = i
      // 2. Check if next char is "/" to see if opening tag or closing tag
      i += 1
      const isClosingTag = input[i] === "/"

      // 3. Get the char immediately following
      if (isClosingTag) {
        i += 1
      }
      const tag = input[i]

      // 4. Validate the tag - it should be a single uppercase letter, followed by a ">"
      i += 1
      const isValidTag = tag !== undefined && isUpperCaseRegex(tag) && (input[i] === ">")

      if (isValidTag){
        if (isClosingTag) {
          // 5. If closing tag, but there's nothing in the stack array, print "Expected # found </C>"
          if (stack.length === 0) {
            return `Expected # found </${tag}>`
          }
          
          // 6. If closing tag, but it doesn't match the last tag in the stack array, print "Expected </C> found </B>"
          if (tag !== stack[stack.length - 1]) {
            return `Expected </${stack[stack.length - 1]}> found </${tag}>`
          }

          // 7. If closing tag, and it matches the last tag in the stack array, pop it off the stack
          stack.pop()
        } else {
          // 8. If opening tag, push to the stack array
          stack.push(tag)
        }
        i += 1
      } else {
        // Invalid tag format - reset to the char after '<' and continue parsing
        i = startPos + 1
      }
    } else {
      i += 1
    }
  }
  // 9. Repeat steps above

  // 10. When the end of the string is reached, if there's nothing in the stack array print "Correctly tagged paragraph"
  if (stack.length === 0) {
    return "Correctly tagged paragraph"
  } else {
    // 11. If there's something left in the stack array, print "Expected </B> found #"
    return `Expected </${stack[stack.length - 1]}> found #`
  }
}
