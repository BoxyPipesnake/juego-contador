import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import CounterGame from './CounterGame'
import './App.css'

function App() {
  return (
    <div style={{ 
      minHeight: '100vh',
      backgroundColor: '#f0f2f5',
      padding: '20px'
    }}>
      <CounterGame />
    </div>
  )
}

export default App
