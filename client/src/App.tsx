import { useEffect } from 'react'
import './App.css'

function App() {
  useEffect( () => {
    fetch("http://localhost:3000/api/health")
      .then(res => res.json())
      .then(data => console.log(data))
  }, [])

  return (
    <>
      <h1>HOLA MUNDO</h1>
    </>
  )
}

export default App
