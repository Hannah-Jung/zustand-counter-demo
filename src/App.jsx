import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import CountBox from './components/CountBox'
import counterStore from './store/counterStore'

function App() {
  // const [count, setCount] = useState(0)
  const {count, increase, increaseBy, decrease, decreaseBy, reset} = counterStore()
  return (
    <div>
      <h1>Count: {count}</h1>
      <div className='app-btn'>
        <button onClick={increase}>+1</button>
        <button onClick={() => increaseBy(10)}>+10</button>
        <button onClick={decrease}>-1</button>
        <button onClick={() => decreaseBy(10)}>-10</button>        
      </div>
      <button onClick={reset}>RESET</button>      
      <CountBox/>
    </div>
  )
}

export default App
