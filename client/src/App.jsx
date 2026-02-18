import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css'
import HomePage from './pages/HomePage';
import SubmitComplaintPage from './pages/SubmitComplaintPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminComplaintsPage from './pages/AdminComplaintsPage';
import { ProviderContext } from './components/ProviderContext';
import Protected from './components/Protected';

function App() {

  return (
    <ProviderContext>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/submit' element={<SubmitComplaintPage />} />
          <Route path='/admin/login' element={<AdminLoginPage />} />
          <Route path='/admin' element={
            <Protected>
              <AdminComplaintsPage />
            </Protected>
          } />
        </Routes>
      </BrowserRouter>
    </ProviderContext>
  )
}

export default App
