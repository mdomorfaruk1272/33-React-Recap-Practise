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
  
  const handleClick = () => setCount(count + 1);
  return (
    <div>
      <button onClick={handleClick}>Add Movie</button>
      <h3>Number of movies: {count}</h3>
      <MovieDisplay movies = {count}></MovieDisplay>
      <MovieDisplay movies = {count + 10}></MovieDisplay>
      <MovieDisplay movies = {count + 5}></MovieDisplay>
      <MovieDisplay movies = {count}></MovieDisplay>
      <MovieDisplay movies = {count}></MovieDisplay>
    </div>
  )
}

function MovieDisplay(props){
  return (
    <h4>Movies I have acted: {props.movies}</h4>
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
