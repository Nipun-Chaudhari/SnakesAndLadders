import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import GameBoard from './components/GameBoard.jsx'
import Players from './components/Players.jsx'
import Dice from './components/Dice.jsx'

function App() {

  return (
    <div className='flex w-full h-full justify-center p-4 bg-red-200 z-[-1]'>
      <Players />
      <GameBoard />
      <Dice />
    </div>
  )
}

export default App
