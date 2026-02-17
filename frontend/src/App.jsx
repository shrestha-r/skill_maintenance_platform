import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import Header from './components/Header'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <button className='text-blue-900'>Hello world 2</button>
    </>
  )
}

export default App
