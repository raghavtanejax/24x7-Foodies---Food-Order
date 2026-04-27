import { useState } from 'react';
import { Plus } from 'lucide-react';

const MENU_ITEMS = [
  { id: 1, name: "Gulab Jamun", price: 30, image: "/images/gulab_jamun.jpg", category: "Dessert" },
  { id: 2, name: "Samosa", price: 60, image: "/images/indian_cuisine.jpg", category: "Snacks" },
  { id: 3, name: "Plain Naan", price: 30, image: "/images/plain_naan.jpg", category: "Breads" },
  { id: 4, name: "Pulav", price: 180, image: "/images/pulav.jpg", category: "Rice" },
  { id: 5, name: "Pizza", price: 350, image: "/images/pizza.jpg", category: "Main Course" },
  { id: 6, name: "Paneer Bhurji", price: 200, image: "/images/paneer-bhurji.jpg", category: "Main Course" },
  { id: 7, name: "Prawn Biryani", price: 300, image: "/images/prawn_biryani.jpg", category: "Rice" },
  { id: 8, name: "Fried Pomfret", price: 250, image: "/images/fish.jpg", category: "Seafood" },
  { id: 9, name: "Mutton Biryani", price: 270, image: "/images/mutton_dum_biryani.jpg", category: "Rice" }
];

const Menu = ({ addToCart }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Our Delicious Menu</h2>
        <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full"></div>
        <p className="mt-4 text-gray-600">Freshly prepared, just for you.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {MENU_ITEMS.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100 group">
            <div className="h-48 overflow-hidden relative">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" }}
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-semibold text-gray-800 shadow-sm">
                {item.category}
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
                <span className="text-xl font-extrabold text-orange-600">₹{item.price}</span>
              </div>
              
              <button 
                onClick={() => addToCart(item)}
                className="w-full flex items-center justify-center py-3 bg-gray-900 hover:bg-orange-600 text-white rounded-xl font-medium transition-colors duration-300"
              >
                <Plus size={20} className="mr-2" /> Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;
