import { Outlet, Route, Routes } from 'react-router-dom'
import Navbar from './components/navbar'
import HomePage from './pages/homePage'
import Login from './pages/loginPage'
import { Toaster } from 'react-hot-toast'
import './App.css'
import Register from "./pages/register"
import SearchAppointments from './pages/searchAppointmentsPage'
import MyAppointments from './pages/myAppointmentsPage'
import MakeAppointment from './pages/makeAppointmentPage'
import AdminPage from './pages/adminPage'

function App() {

  return (
    <>
      <Toaster />
      <Routes>
        <Route element={<><Navbar /><Outlet /></>}>
          <Route index element={<HomePage />} />
          <Route path='/search-appointments' element={<SearchAppointments />} />
          <Route path='/my-appointments' element={<MyAppointments/>}/>
          <Route path="/makeAppointment" element={<MakeAppointment/>}/>

        </Route>
        <Route path='/login' element={<Login />} />
        <Route path="/register" element={<Register/>}/>
        <Route path="/admin" element={<AdminPage/>}/>
      </Routes>
    </>
  )
}

export default App
