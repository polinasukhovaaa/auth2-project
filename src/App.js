import './App.css';
import LoginPage from './Pages/Login/LoginPage';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import HomePage from './Pages/Home/HomePage';

const PrivateRoute = () => {
  const isAuth = localStorage.getItem('isAuth') === 'true';

  if (!isAuth) {
    return <Navigate to='/login' replace />
  }
  return <Outlet />;
}

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<PrivateRoute />}>
          <Route path='/home' element={<HomePage />} />
        </Route>
        <Route path="*" element={<Navigate to='/login' />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App