import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React from 'react'

function App() {

  return (
    <>
      <div>
      <Nayok></Nayok>
      <Nayok></Nayok>
      <Nayok></Nayok>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
    </>
  )
}

function Nayok(){
  const nayokStyle = {
    border: '2px solid purple',
    margin: '20px',

  }
  return (
    <div style={nayokStyle}>
      <h1>Ami khol Nayok</h1>
      <h3>I have done 5 movies</h3>
    </div>
  )
}

export default App
