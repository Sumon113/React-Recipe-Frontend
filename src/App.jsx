import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import MyRecipe from './pages/MyRecipe'
import FavRecipe from './pages/FavRecipe'
import AddFoodRecipe from './pages/AddFoodRecipe'
import EditRecipe from './pages/EditRecipe'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/myRecipe' element={<MyRecipe/>} />
        <Route path='/FavRecipe' element={<FavRecipe/>} />
        <Route path='/addRecipe' element={<AddFoodRecipe/>} />
        <Route path='/editRecipe/:id' element={<EditRecipe/>} />
      </Routes>
    </>
  )
}

export default App
