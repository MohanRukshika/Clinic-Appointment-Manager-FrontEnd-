import { lazy, Suspense } from 'react'
import { Outlet, Route, Routes } from 'react-router-dom'
import Navbar from './components/navbar'
import LoadingAnimation from './components/loadingAnimation'
import HomePage from './pages/homePage'
import { Toaster } from 'react-hot-toast'
import './App.css'

const Login = lazy(() => import('./pages/loginPage'))
const Register = lazy(() => import('./pages/register'))
const SearchAppointments = lazy(() => import('./pages/searchAppointmentsPage'))
const MyAppointments = lazy(() => import('./pages/myAppointmentsPage'))
const MakeAppointment = lazy(() => import('./pages/makeAppointmentPage'))
const AdminPage = lazy(() => import('./pages/adminPage'))
const loadingPage = <div className="p-6"><LoadingAnimation /></div>

function App() {

  return (
    <>
      <Toaster />
      <Suspense fallback={loadingPage}>
        <Routes>
          <Route element={
            <div className="flex min-h-dvh flex-col">
              <Navbar />
              <Suspense fallback={loadingPage}><Outlet /></Suspense>
            </div>
          }>
          <Route index element={<HomePage />} />
          <Route path='/search-appointments' element={<SearchAppointments />} />
          <Route path='/my-appointments' element={<MyAppointments/>}/>
          <Route path="/makeAppointment" element={<MakeAppointment/>}/>

          </Route>
          <Route path='/login' element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin/*" element={<AdminPage />} />
        </Routes>
      </Suspense>
    </>
  )
}

export default App
