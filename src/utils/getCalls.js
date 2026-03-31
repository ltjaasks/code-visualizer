  export const getCalls = (functions) => {
    const functionNames = functions.map(fn => fn.name)
    const graph = {}

    functions.forEach(fn => {
      const calls = functionNames.filter(name =>
        name !== fn.name && fn.body.includes(name + '(')
      )

      graph[fn.name] = calls
    })

    return graph
  }