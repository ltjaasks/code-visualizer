import { parseJavaScript } from "../parsers/javascriptParser"
import { parseCSharp } from "../parsers/csharpParser"
import { getCalls } from "../utils/getCalls"

  export const analyzeCode = (code, language) => {
    let functions = []

    if (language === 'javascript') {
      functions = parseJavaScript(code)
    } else if (language === 'csharp') {
      functions = parseCSharp(code)
    }

    const graph = getCalls(functions)
    
    return {
        functions,
        graph
    }
  }