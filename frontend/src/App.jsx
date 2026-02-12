import react from 'react'
import { Route, Routes, Navigate } from 'react-router-dom'
import SignUp from './pages/signUp'
import SignIn from './pages/signIn'
import ForgotPassword from './pages/ForgotPassword'
import useGetCurrentUser from '../hooks/useGetCurrentUser.jsx'
import { useSelector } from 'react-redux'
import  Home  from './pages/home.jsx'
import useGetCity from '../hooks/useGetCity.jsx'
export const serverUrl = 'https://ominous-space-broccoli-69rrrvwj9xx7crqg7-8000.app.github.dev'
function App() {
  useGetCurrentUser()
  useGetCity()
  const {userData} = useSelector(state=>state.user)
  return (
    <Routes>
      <Route path='/signup' element={!userData?<SignUp/>: <Navigate to={"/"}/>}/>
      <Route path='/signin' element={!userData?<SignIn/>: <Navigate to={"/"}/>}/>
      <Route path='/forgot-password' element={!userData?<ForgotPassword/>: <Navigate to={"/"}/>}/>
      <Route path='/' element={userData?<Home/>: <Navigate to={"/signin"}/>}/>
    </Routes>
  )
}
export default App