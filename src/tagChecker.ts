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
      const tagType = input[i] === "/" ? "closing" : "opening"

      // 3. Get the string immediately following, up until the closing angle bracket
      if (tagType === "closing") {
        i += 1
      }
      const tag = input[i]

      // 4. Validate this - it should be only one uppercase letter, otherwise ignore it
      i += 1
      const isValidTag = tag !== undefined && isUpperCaseRegex(tag) && (input[i] === ">")

      if (isValidTag){
        // 5. If opening tag, push to the stack array
        if (tagType === "opening") {
          stack.push(tag)
        } else if (tagType === "closing") {
          // 6. If closing tag, but there's nothing in the stack array, print "Expected # found </C>"
          if (stack.length === 0) {
            return `Expected # found </${tag}>`
          }
          
          // 7. If closing tag, but it doesn't match the last tag in the stack array, print "Expected </C> found </B>"
          if (tag !== stack[stack.length - 1]) {
            return `Expected </${stack[stack.length - 1]}> found </${tag}>`
          }

          // 8. If closing tag, and it matches the last tag in the stack array, pop it off the stack
          if (tag === stack[stack.length - 1]) {
            stack.pop()
          }
        }
        i += 1
      } else {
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


  return "Correctly tagged paragraph"
  
}

// Expected: "Correctly tagged paragraph"
console.log(checkTags(String.raw`The following text<C><B>is centred and in boldface</B></C>`))

// Expected: "Correctly tagged paragraph"
console.log(checkTags(String.raw`<B>This <\g>is <B>boldface</B> in <<*> a</B> <\6> <<d>sentence`))

// Expected: "Expected </C> found </B>"
console.log(checkTags(String.raw`<B><C> This should be centred and in boldface, but the tags are wrongly nested </B></C>`))

// Expected: "Expected # found </C>"
console.log(checkTags(String.raw`<B>This should be in boldface, but there is an extra closing tag</B></C>`))

// Expected: "Expected </B> found #"
console.log(checkTags(String.raw`<B><C>This should be centred and in boldface, but there is a missing closing tag</C>`))