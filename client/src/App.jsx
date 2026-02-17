import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css'
import HomePage from './pages/HomePage';
import SubmitComplaintPage from './pages/SubmitComplaintPage';
import AdminLoginPage from './pages/AdminLoginPage';

function App() {

  return (

    <BrowserRouter>
    <Routes>
      <Route path='/' element={<HomePage/>}/>
      <Route path='/submit' element={<SubmitComplaintPage/>}/>
      <Route path='/admin/login' element={<AdminLoginPage/>}/>
    </Routes>
    </BrowserRouter>

  )
}

export default App
