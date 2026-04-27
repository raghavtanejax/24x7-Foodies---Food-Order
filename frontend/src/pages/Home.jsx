import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0" 
          style={{ backgroundImage: 'url("/images/background3.jpg")' }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
            Craving Something <span className="text-orange-500">Delicious?</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto font-light">
            Order your favorite meals anytime, anywhere. We are open 24x7 to satisfy your hunger!
          </p>
          <Link 
            to="/menu" 
            className="inline-flex items-center px-8 py-4 text-lg font-bold rounded-full text-white bg-orange-600 hover:bg-orange-700 hover:scale-105 transition-all duration-300 shadow-lg shadow-orange-500/30"
          >
            Explore Menu <ArrowRight className="ml-2" size={24} />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Why Choose Us?</h2>
            <div className="w-24 h-1 bg-orange-500 mx-auto mt-4 rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Lightning Fast Delivery", desc: "Hot food delivered to your doorstep in under 30 minutes.", icon: "🚀" },
              { title: "24/7 Availability", desc: "Midnight cravings? We've got you covered round the clock.", icon: "🌙" },
              { title: "Premium Quality", desc: "Prepared by top chefs using only the freshest ingredients.", icon: "👨‍🍳" }
            ].map((feature, idx) => (
              <div key={idx} className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                <div className="text-5xl mb-6">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
