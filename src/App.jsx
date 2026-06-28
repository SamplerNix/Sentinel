import { Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './Components/Login/Login'
import Signup from './Components/signup/Signup'
import Forgot from './Components/Forgot_Psw/Forgot'
function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<>
          <Login />
        </>}>
        </Route>
        <Route path='/Signup' element={<>
            <Signup />
          </>}>
        </Route>
        <Route path='/Forgot' element={<>
        <Forgot/>
        </>}/>
      </Routes>
    </>
  )
}

export default App
