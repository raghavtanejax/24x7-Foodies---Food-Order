import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Login from './pages/Login';
import Cart from './pages/Cart';
import { useState } from 'react';

function App() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900 font-sans">
        <Navbar cartCount={cart.length} user={user} setUser={setUser} />
        <main className="flex-grow pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu addToCart={addToCart} />} />
            <Route path="/login" element={<Login setUser={setUser} />} />
            <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} user={user} setCart={setCart} />} />
          </Routes>
        </main>
        <footer className="bg-gray-900 text-white py-8 text-center">
          <p>&copy; {new Date().getFullYear()} 24x7 Foodies. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
