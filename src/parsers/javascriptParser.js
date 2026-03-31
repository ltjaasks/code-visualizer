  export const parseJavaScript = (code) => {
    const functions = []

    let indexOfLatest = code.indexOf("function")

    while (indexOfLatest !== -1) {
      const start = indexOfLatest + "function ".length
      const end = code.indexOf("(", start)

      const functionName = code.substring(start, end).trim()

      const braceStart = code.indexOf('{', end)
      const { body } = extractBody(code, braceStart)

      functions.push({ name: functionName, body})

      // move forward in the string
      indexOfLatest = code.indexOf("function", indexOfLatest + 1)
    }

    return functions
  }

  const extractBody = (code, startIndex) => {
    let brackets = 0
    let i = startIndex

    for (; i < code.length; i++) {
      if (code[i] === '{') {
        brackets++
      } else if (code[i] === '}') {
        brackets--
      }

      if (brackets === 0) {
        break
      }
    }
    
    const body = code.substring(startIndex + 1, i)

    return { body }
  }
