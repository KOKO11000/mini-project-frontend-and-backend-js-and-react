import { createContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
export const GlobalContext = createContext("light")
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <GlobalContext.Provider value='light'>

    </GlobalContext.Provider>
    </>
  )
}

export default App
