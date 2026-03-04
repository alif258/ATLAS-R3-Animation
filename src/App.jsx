import { useState } from 'react'
import './App.css'
import MobileSection from './components/MobileSection'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <MobileSection/>
    </>
  )
}

export default App
