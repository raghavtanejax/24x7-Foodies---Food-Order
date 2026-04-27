import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag } from 'lucide-react';

const Cart = ({ cart, removeFromCart, user, setCart }) => {
  const navigate = useNavigate();
  const [ordered, setOrdered] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleOrder = () => {
    if (!user) {
      alert('Please login to place an order!');
      navigate('/login');
      return;
    }
    
    if (cart.length === 0) return;

    // Simulate order placement
    setOrdered(true);
    setCart([]);
  };

  if (ordered) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <div className="bg-green-50 text-green-800 p-8 rounded-2xl">
          <ShoppingBag className="mx-auto h-16 w-16 mb-4 text-green-600" />
          <h2 className="text-3xl font-bold mb-4">Order Placed Successfully!</h2>
          <p className="text-lg">Thank you for ordering with 24x7 Foodies. Your delicious food is on the way.</p>
          <button 
            onClick={() => { setOrdered(false); navigate('/menu'); }}
            className="mt-8 px-6 py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition-colors"
          >
            Order More
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Your Cart</h2>

      {cart.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
          <ShoppingCartIcon className="mx-auto h-16 w-16 text-gray-300 mb-4" />
          <p className="text-xl text-gray-500 mb-6">Your cart is empty.</p>
          <button 
            onClick={() => navigate('/menu')}
            className="px-6 py-3 bg-orange-600 text-white rounded-xl font-medium hover:bg-orange-700 transition-colors"
          >
            Browse Menu
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <ul className="divide-y divide-gray-100">
            {cart.map((item, index) => (
              <li key={index} className="flex py-6 px-6 items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-center space-x-4">
                  <img src={item.image} alt={item.name} className="h-16 w-16 rounded-lg object-cover" 
                     onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" }}
                  />
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-500">{item.category}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <span className="text-lg font-bold text-gray-900">₹{item.price}</span>
                  <button 
                    onClick={() => removeFromCart(index)}
                    className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
          
          <div className="bg-gray-50 p-6 border-t border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <span className="text-xl font-medium text-gray-700">Total Amount:</span>
              <span className="text-3xl font-extrabold text-orange-600">₹{total}</span>
            </div>
            
            <button 
              onClick={handleOrder}
              className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-orange-500/30 transition-all duration-300 transform hover:-translate-y-1"
            >
              Confirm Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const ShoppingCartIcon = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

export default Cart;
