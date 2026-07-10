import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import SearchHouseboat from './components/SearchHouseboat'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AddHouseboat from './components/AddHouseboat'
import DeleteHouseboat from './components/DeleteHouseboat'
import ViewHouseboat from './components/ViewHouseboat'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <BrowserRouter>
     <Routes>
      <Route path='/' element={<AddHouseboat/>}/>
      <Route path='/search' element={<SearchHouseboat/>}/>
      <Route path='/delete' element={<DeleteHouseboat/>}/>
      <Route path='/view' element={<ViewHouseboat/>}/>
     </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
