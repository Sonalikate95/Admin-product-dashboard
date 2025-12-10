import logo from './logo.svg';
import './App.css';
import { Paper } from '@mui/material';
import { Navigate, Route, Routes } from 'react-router-dom';
import LoginComponent from './auth/LoginComponent';
import UseAuth from './hooks/UseAuth';
import Dashboard from './Pages/Dashboard';
import Home from './Pages/Home';
import Layout from './Pages/Layout';
import Sidebar from './Pages/Sidebar';
import Doctor from './Pages/Doctor';
import Patients from './Pages/Patients';
import Appoinments from './Pages/Appoinments';
import Specialities from './Pages/Specialities';
import ProductComponent from './Pages/Products/ProductComponent';
import { useEffect, useState } from 'react';
import CouponsPage from './Pages/CouponsPage';
import ConcernsPage from './Pages/ConcernsPage';
import ReferralPage from './Pages/ReferralPage';
import CustomizationPage from './Pages/CustomizationPage';
import WalletPage from './Pages/WalletPage';
import RefundPage from './Pages/RefundPage';



function App() {
    const isAuthenticated = UseAuth()
 const [products, setProducts] = useState(
    JSON.parse(localStorage.getItem("products")) || []
  );

  const saveProduct = (product) => {
    const updated = [...products, product];
    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));
  };
 

  return (
    <div className="App">
      <Routes>
        <Route path='/' element={<Navigate to={isAuthenticated?"/Dashboard":"/login"} replace={true}></Navigate>}></Route>
        <Route path='login' element={<LoginComponent />}></Route>
         <Route path="/*" element={<Layout />}>
          <Route path="home" element={<Home/>} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="doctor" element={<Doctor />} />
          <Route path="patients" element={<Patients />} />
          <Route path='appoinments' element={<Appoinments/>}></Route>
          <Route path='specialities' element={<Specialities/>}></Route>
          <Route
              path="products/*"
              element={<ProductComponent/>}
            ></Route>
          
          <Route path='coupons-page' element={<CouponsPage/>}></Route>
          <Route path='concerns-page' element={<ConcernsPage/>}></Route>
          <Route path='referral-page' element={<ReferralPage/>}></Route>
          <Route path='customization-page' element={<CustomizationPage/>}></Route>
          <Route path='wallet-page' element={<WalletPage/>}></Route>
          <Route path='refund-page' element={<RefundPage/>}></Route>





        </Route>

      </Routes>
 

    </div>
  );
}

export default App;
