import { useState } from 'react'



function App() {
  const [count, setCount] = useState(0)

  return (
  <div className="container mt-5">
    <div className="card text-center">
      <div className="card-header">
        Counter Example
      </div>
      <div className="card-body">
        <h5 className="card-title">Count: {count}</h5>
        <button className="btn btn-primary me-2" onClick={() => setCount(count + 1)}>
          Increment
        </button>
        <button className="btn btn-danger" onClick={() => setCount(count - 1)}>
          Decrement
        </button>
      </div>
    </div>
  </div>
  )
}

export default App
