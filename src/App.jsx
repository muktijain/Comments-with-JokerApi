import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import CommentsForm from './CommentsForm'
import Comments from './Comments'
import './App.css'
import Joker from './Joker'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Joker />
      <Comments />
    </>
  )
}

export default App
