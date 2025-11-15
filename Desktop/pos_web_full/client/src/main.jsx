import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Sales from './pages/Sales';
import Members from './pages/Members';
import Promotions from './pages/Promotions';
import Reports from './pages/Reports';
import PrivateRoute from './components/PrivateRoute';
import NavBar from './components/NavBar';

function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login/>} />
        <Route path='/dashboard' element={<PrivateRoute><NavBar/><Dashboard/></PrivateRoute>} />
        <Route path='/products' element={<PrivateRoute><NavBar/><Products/></PrivateRoute>} />
        <Route path='/sales' element={<PrivateRoute><NavBar/><Sales/></PrivateRoute>} />
        <Route path='/members' element={<PrivateRoute><NavBar/><Members/></PrivateRoute>} />
        <Route path='/promotions' element={<PrivateRoute><NavBar/><Promotions/></PrivateRoute>} />
        <Route path='/reports' element={<PrivateRoute><NavBar/><Reports/></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App/>);
