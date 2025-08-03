import { useState } from 'react'

import { CalendarApp } from './CalendarApp.jsx'



function App() {
  const [count, setCount] = useState(0)

  return (
  <div className="container mt-5">
    <CalendarApp />
  </div>
  )
}

export default App
