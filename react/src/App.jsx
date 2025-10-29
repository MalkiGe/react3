import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Color from './components/Color'
import Mail from './components/Mail'
import PasswordStrengthIndicator from './components/PasswordStrengthIndicator'


function App() {

  return (
    <>
      <div> 
      <Mail />
      <Color />
     <PasswordStrengthIndicator />
      </div>
 
    </>
  )
}

export default App
