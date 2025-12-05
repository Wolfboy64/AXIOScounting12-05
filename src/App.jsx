import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)
  document.title = `${count}`
  return (
    <>
      <button onClick={() => setCount((count) => count + 1)}>növelés</button>
    </>
  )
}

export default App
