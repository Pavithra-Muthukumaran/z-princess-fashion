import React from 'react';
import Navbar from './components/Navbar';
import { Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CartItems from './pages/CartItems';
import WhyChoose from './pages/ChooseUs';
import Signup from './pages/Signup';
import Login from './pages/Login';
import AboutUs from './pages/Aboutus';
import InsightPage from './pages/Insights';
import KashmiriPage from './pages/Kashmiri';


const App = () => {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/cart' element={<CartItems />} />
        <Route path='/knowledge-hub' element={<knowledgeHub />} />
        <Route path='/why-us' element={<WhyChoose />} />
        <Route path='/signup' element={<Signup/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/about-us' element={<AboutUs/>} />
        <Route path='/insights' element={<InsightPage/>} />
        <Route path='/kashmiri-saffron' element={<KashmiriPage/>} />
        </Routes>

      <Footer />
    </div>
  );
};

export default App;
