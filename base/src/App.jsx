import { useState } from 'react'

import './App.css'
import Menu from './Components/Menu'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h1 className="text-3xl font-bold underline">
      Home page menu
    </h1> 
    <Menu />
    </>
  )
}

export default App
