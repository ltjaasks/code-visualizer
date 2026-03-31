import './App.css'
import { useState } from 'react'

import { analyzeCode } from './analyzers/codeAnalyzer'

const FunctionNode = ({ name, graph, expanded, toggle, depth = 0, visited = new Set() }) => {
  if (visited.has(name)) return null

  const newVisited = new Set(visited)
  newVisited.add(name)

  const calls = graph[name] || []

  return (
    <div style={{ marginLeft: depth * 15 }}>
      
      <div onClick={() => toggle(name)} style={{ cursor: "pointer" }}>
        {calls.length > 0 ? (expanded[name] ? "▼" : "▶") : "•"} {name}
      </div>

      {expanded[name] &&
        calls.map(call => (
          <FunctionNode
            key={call}
            name={call}
            graph={graph}
            expanded={expanded}
            toggle={toggle}
            depth={depth + 1}
            visited={newVisited}
          />
        ))}
    </div>
  )
}

const App = () => {
  const [ code, setCode ] = useState("")
  const [ functions, setFunctions ] = useState([])
  const [graph, setGraph] = useState({})
  const [expanded, setExpanded] = useState({})
  const [language, setLanguage] = useState('javascript')

  const toggle = (name) => {
    setExpanded(prev => ({
      ...prev,
      [name]: !prev[name]
    }))
  }

  const analyze = () => {
    const result = analyzeCode(code, language)

    setGraph(result.graph)
  }

  const getRoots = (graph) => {
    const allFunctions = Object.keys(graph)
    const calledFunctions = new Set(Object.values(graph).flat())

    return allFunctions.filter(fn => !calledFunctions.has(fn))
  }

  return (
    <div className="container">
      <div>
        <select onChange={(e) => setLanguage(e.target.value)}>
          <option value="javascript">JavaScript</option>
          <option value="csharp">C#</option>
        </select>
      </div>
      <textarea className="input" onChange={e => setCode(e.target.value)} placeholder="Paste your code here..." />
      <button onClick={analyze}>Analyze</button>
      <div className="output">
        {getRoots(graph).map(root => (
          <FunctionNode
            key={root}
            name={root}
            graph={graph}
            expanded={expanded}
            toggle={toggle}
          />
        ))}
      </div>
    </div>
  )
}

export default App