import { Outlet, Route, Routes } from 'react-router-dom'
import Navbar from './components/navbar'
import HomePage from './pages/homePage'
import Login from './pages/loginPage'
import { Toaster } from 'react-hot-toast'
import './App.css'
import Register from "./pages/register"
import MakeAppointments from './pages/makeAppointmentsPage'
import MyAppointments from './pages/myAppointmentsPage'

function App() {

  return (
    <>
      <Toaster />
      <Routes>
        <Route element={<><Navbar /><Outlet /></>}>
          <Route index element={<HomePage />} />
          <Route path='/make-appointments' element={<MakeAppointments />} />
          <Route path='/my-appointments' element={<MyAppointments/>}/>
        </Route>
        <Route path='/login' element={<Login />} />
        <Route path="/register" element={<Register/>}/>
      </Routes>
    </>
  )
}

export default App
