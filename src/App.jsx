import { Route,Routes } from 'react-router-dom'
import HomePage from './pages/homePage'
import Login from './pages/loginPage'
import './App.css'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/login' element={<Login />} />
      </Routes>
    </>
  )
}

export default App
