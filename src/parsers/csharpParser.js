export const parseCSharp = (code) => {
    const functions = []

    const methodRegex = /(?:public|private|protected|static|\s)+\s*(\w+)\s+(\w+)\s*\([^)]*\)\s*{/g

    let match

    while ((match = methodRegex.exec(code)) !== null) {
        const functionName = match[2]

        const braceStart = code.indexOf('{', match.index)
        const { body } = extractBody(code, braceStart)
        console.log(functionName)

        functions.push({
            name: functionName,
            body
        })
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