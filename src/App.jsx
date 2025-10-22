import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useState } from 'react'

function App() {
  const nayoks = ['Jasim', 'Deepjol', 'BappaRaz']

  return (
    <>
      <div>
        <MovieCounter></MovieCounter>
        <Nayok name={nayoks[1]} age="45"></Nayok>
        <Nayok name="Sakib Khan"></Nayok>
        <Nayok name={nayoks[0]}></Nayok>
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

function MovieCounter(){
  const [count, setCount] = useState(0);
  
  console.log(count, setCount);
  return (
    <div>
      <button>Add Movie</button>
      <h3>Number of movies: {}</h3>
    </div>
  )
}

function Nayok(props){
  // console.log(props )
  const nayokStyle = {
    border: '2px solid purple',
    margin: '20px',

  }
  return (
    <div style={nayokStyle}>
      <h1>Ami Nayok - {props.name}</h1>
      <h3>I have done 5 movies in {props.age || 30} years</h3>
    </div>
  )
}

export default App
