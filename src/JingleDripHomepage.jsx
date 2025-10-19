import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Star, Clock, Package, TrendingUp, Zap, Heart, Award, ChevronRight, Instagram, Facebook, Twitter, Sparkles, Gift, Bell } from 'lucide-react';

export default function JingleDripUI() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [timeLeft, setTimeLeft] = useState({ days: 58, hours: 5, minutes: 32, seconds: 45 });
  const [currentHero, setCurrentHero] = useState(0);
  const [wishlist, setWishlist] = useState([]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const heroTimer = setInterval(() => {
      setCurrentHero(prev => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(heroTimer);
  }, []);

  const snowflakes = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 8,
    duration: 8 + Math.random() * 12,
    size: 6 + Math.random() * 14,
    opacity: 0.4 + Math.random() * 0.6
  }));

  const bells = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    left: 10 + (i * 12),
    delay: i * 0.5,
    size: 20 + Math.random() * 15
  }));

  const heroSlides = [
    { emoji: '🔔', text: 'Ring In Style', subtext: 'Legendary Holiday Sweaters' },
    { emoji: '🎁', text: 'Wrapped Perfect', subtext: 'Premium Gift Collections' },
    { emoji: '✨', text: 'Sparkle Season', subtext: 'Luxury Holiday Drip' }
  ];

  const products = [
    { id: 1, name: 'Jingle Bells Deluxe', price: 59.99, oldPrice: 89.99, category: 'sweaters', stock: 3, image: '🔔', rating: 5.0, reviews: 342, badge: 'BESTSELLER', discount: 33 },
    { id: 2, name: 'Frosty Premium Edition', price: 54.99, oldPrice: 79.99, category: 'sweaters', stock: 7, image: '⛄', rating: 4.9, reviews: 267, badge: 'HOT', discount: 31 },
    { id: 3, name: 'Santa Luxe Collection', price: 64.99, oldPrice: 99.99, category: 'sweaters', stock: 2, image: '🎅', rating: 5.0, reviews: 428, badge: 'TRENDING', discount: 35 },
    { id: 4, name: 'Sparkle Elf Supreme', price: 49.99, oldPrice: 74.99, category: 'sweaters', stock: 11, image: '✨', rating: 4.8, reviews: 198, discount: 33 },
    { id: 5, name: 'Golden Bell Wrap Set', price: 27.99, oldPrice: 44.99, category: 'wrapping', stock: 16, image: '🎁', rating: 4.9, reviews: 512, badge: 'NEW', discount: 38 },
    { id: 6, name: 'Crystal Winter Pattern', price: 32.99, oldPrice: 49.99, category: 'wrapping', stock: 14, image: '🎀', rating: 4.9, reviews: 356, discount: 34 },
    { id: 7, name: 'Ultimate Jingle Bundle', price: 129.99, oldPrice: 219.99, category: 'bundles', stock: 5, image: '💎', rating: 5.0, reviews: 643, badge: 'EXCLUSIVE', discount: 41 },
    { id: 8, name: 'Enchanted Forest Luxe', price: 57.99, oldPrice: 84.99, category: 'sweaters', stock: 8, image: '🎄', rating: 4.9, reviews: 289, badge: 'LIMITED', discount: 32 }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const addToCart = () => {
    setCartCount(prev => prev + 1);
  };

  const toggleWishlist = (id) => {
    setWishlist(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-950 via-red-950 to-slate-950 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none z-50">
        {snowflakes.map(flake => (
          <div
            key={flake.id}
            className="absolute text-white"
            style={{
              left: `${flake.left}%`,
              top: '-20px',
              animation: `fall ${flake.duration}s linear infinite`,
              animationDelay: `${flake.delay}s`,
              fontSize: `${flake.size}px`,
              opacity: flake.opacity,
              filter: 'drop-shadow(0 0 5px rgba(255,255,255,0.9))'
            }}
          >
            ❄
          </div>
        ))}
        {bells.map(bell => (
          <div
            key={bell.id}
            className="absolute text-yellow-300"
            style={{
              left: `${bell.left}%`,
              top: '-30px',
              animation: `bellFall ${15 + bell.id * 2}s linear infinite, bellSwing 1.5s ease-in-out infinite`,
              animationDelay: `${bell.delay}s`,
              fontSize: `${bell.size}px`,
              opacity: 0.6,
              filter: 'drop-shadow(0 0 8px rgba(253, 224, 71, 0.8))'
            }}
          >
            🔔
          </div>
        ))}
      </div>

      <style>{`
        @keyframes fall {
          to { transform: translateY(100vh) rotate(360deg); }
        }
        @keyframes bellFall {
          to { transform: translateY(100vh); }
        }
        @keyframes bellSwing {
          0%, 100% { transform: rotate(-15deg); }
          50% { transform: rotate(15deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 25px rgba(251, 191, 36, 0.6); }
          50% { box-shadow: 0 0 50px rgba(251, 191, 36, 0.9); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(5deg); }
        }
        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes jingle {
          0%, 100% { transform: rotate(0deg) scale(1); }
          25% { transform: rotate(-20deg) scale(1.1); }
          50% { transform: rotate(20deg) scale(1.1); }
          75% { transform: rotate(-10deg) scale(1.05); }
        }
        @keyframes sparkle {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.3); }
        }
        .animate-pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-jingle { animation: jingle 0.8s ease-in-out; }
        .animate-sparkle { animation: sparkle 1.5s ease-in-out infinite; }
        .gradient-animate {
          background-size: 200% 200%;
          animation: gradient-shift 5s ease infinite;
        }
        .glass-effect {
          background: rgba(255, 255, 255, 0.06);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.15);
        }
        .glass-gold {
          background: rgba(253, 224, 71, 0.1);
          backdrop-filter: blur(12px);
          border: 2px solid rgba(253, 224, 71, 0.3);
        }
      `}</style>

      <nav className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        scrolled 
          ? 'bg-black/90 backdrop-blur-xl shadow-2xl border-b-2 border-yellow-400/40' 
          : 'bg-gradient-to-r from-emerald-900/40 via-red-900/40 to-emerald-900/40 backdrop-blur-md'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            <div className="flex items-center space-x-4 group cursor-pointer">
              <div className="text-6xl transform group-hover:animate-jingle transition-transform animate-float">🔔</div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-300 gradient-animate">
                    Jingle
                  </span>
                  <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-cyan-300 to-blue-300 gradient-animate">
                    Drip
                  </span>
                </div>
                <div className="text-xs text-yellow-400 font-bold tracking-widest flex items-center space-x-1">
                  <Bell className="w-3 h-3 animate-sparkle" />
                  <span>HOLIDAY COLLECTION 2025</span>
                  <Bell className="w-3 h-3 animate-sparkle" />
                </div>
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-white hover:text-yellow-300 font-bold text-lg transition-all transform hover:scale-110 flex items-center space-x-1">
                <span>Home</span>
              </a>
              <a href="#shop" className="text-white hover:text-yellow-300 font-bold text-lg transition-all transform hover:scale-110 flex items-center space-x-1">
                <span>Shop</span>
                <Sparkles className="w-4 h-4 animate-sparkle" />
              </a>
              <a href="#about" className="text-white hover:text-yellow-300 font-bold text-lg transition-all transform hover:scale-110">About</a>
              <button className="relative text-white hover:text-yellow-300 transition-all transform hover:scale-110">
                <Heart className="w-7 h-7" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                    {wishlist.length}
                  </span>
                )}
              </button>
              <button 
                onClick={addToCart}
                className="relative group"
              >
                <div className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-400 p-3 rounded-full shadow-xl group-hover:shadow-yellow-400/60 transition-all transform group-hover:scale-110 gradient-animate">
                  <ShoppingCart className="w-6 h-6 text-black" />
                </div>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-sm font-bold rounded-full w-7 h-7 flex items-center justify-center animate-pulse-glow">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white bg-yellow-400/20 p-3 rounded-xl border border-yellow-400/30"
            >
              {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden glass-effect border-t-2 border-yellow-400/30">
            <div className="px-4 py-5 space-y-4">
              <a href="#" className="block text-white hover:text-yellow-300 font-bold text-lg">Home</a>
              <a href="#shop" className="block text-white hover:text-yellow-300 font-bold text-lg">Shop</a>
              <a href="#about" className="block text-white hover:text-yellow-300 font-bold text-lg">About</a>
            </div>
          </div>
        )}
      </nav>

      <div className="relative pt-32 pb-32 min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 via-red-600 to-yellow-600 opacity-70 gradient-animate"></div>
        
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 3px 3px, rgba(253, 224, 71, 0.08) 2px, transparent 0)',
          backgroundSize: '50px 50px'
        }}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <div className="inline-flex items-center glass-gold px-10 py-4 rounded-full font-black mb-10 shadow-2xl border-2 border-yellow-400 animate-pulse-glow">
            <Bell className="w-7 h-7 mr-3 text-yellow-400 animate-jingle" />
            <span className="text-yellow-300 text-xl">FREE SHIPPING $50+ • JINGLE ALL THE WAY</span>
            <Bell className="w-7 h-7 ml-3 text-yellow-400 animate-jingle" />
          </div>
          
          <div className="mb-8 animate-float">
            <div className="text-[120px] mb-6 transform hover:scale-110 transition-transform cursor-pointer">
              {heroSlides[currentHero].emoji}
            </div>
            <h1 className="text-6xl md:text-8xl font-black mb-4 leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-200 gradient-animate drop-shadow-2xl">
                {heroSlides[currentHero].text}
              </span>
            </h1>
            <p className="text-2xl md:text-3xl text-yellow-300 font-black mb-3 drop-shadow-lg">
              {heroSlides[currentHero].subtext}
            </p>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-white leading-tight drop-shadow-xl">
            Where Bells Meet<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-300 gradient-animate">
              Pure Luxury
            </span>
          </h2>
          
          <p className="text-xl md:text-2xl mb-10 text-white/95 max-w-4xl mx-auto font-bold leading-relaxed drop-shadow-lg">
            Premium ugly sweaters and gift wrap that make the season unforgettable. 
            <span className="text-yellow-300 font-black"> Ring in the holidays with unmatched style.</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <button 
              onClick={addToCart}
              className="group bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-400 text-black px-12 py-5 rounded-full text-2xl font-black hover:shadow-2xl hover:shadow-yellow-400/60 transform hover:scale-110 transition-all flex items-center space-x-3 gradient-animate border-4 border-yellow-300"
            >
              <Bell className="w-7 h-7 group-hover:animate-jingle" />
              <span>Shop Now</span>
              <ChevronRight className="w-7 h-7 group-hover:translate-x-2 transition-transform" />
            </button>
            
            <button className="glass-gold text-white border-3 border-yellow-400/40 px-10 py-5 rounded-full text-xl font-black hover:bg-yellow-400/20 transform hover:scale-105 transition-all flex items-center space-x-2">
              <Gift className="w-6 h-6" />
              <span>View Collection</span>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="glass-gold p-6 rounded-3xl border-2 border-yellow-400/30 transform hover:scale-105 transition-all">
              <div className="text-3xl font-black text-yellow-400 flex items-center justify-center space-x-2">
                <Bell className="w-7 h-7 animate-jingle" />
                <span>12K+</span>
              </div>
              <div className="text-white/90 font-bold mt-2 text-sm">Happy Customers</div>
            </div>
            <div className="glass-gold p-6 rounded-3xl border-2 border-yellow-400/30 transform hover:scale-105 transition-all">
              <div className="text-3xl font-black text-yellow-400 flex items-center justify-center space-x-1">
                <span>5.0</span>
                <Star className="w-6 h-6 fill-yellow-400 animate-sparkle" />
              </div>
              <div className="text-white/90 font-bold mt-2 text-sm">Perfect Rating</div>
            </div>
            <div className="glass-gold p-6 rounded-3xl border-2 border-yellow-400/30 transform hover:scale-105 transition-all">
              <div className="text-3xl font-black text-yellow-400 flex items-center justify-center">
                <Sparkles className="w-7 h-7 mr-2 animate-sparkle" />
                <span>100%</span>
              </div>
              <div className="text-white/90 font-bold mt-2 text-sm">Luxury Quality</div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 bg-black/70 backdrop-blur-xl border-t-4 border-yellow-400">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
              <div className="flex items-center space-x-3">
                <Clock className="w-8 h-8 text-yellow-400 animate-pulse" />
                <span className="text-xl font-black text-white">ORDER BY DEC 15 FOR CHRISTMAS:</span>
              </div>
              <div className="flex space-x-4">
                {[
                  { value: timeLeft.days, label: 'DAYS' },
                  { value: timeLeft.hours, label: 'HRS' },
                  { value: timeLeft.minutes, label: 'MIN' },
                  { value: timeLeft.seconds, label: 'SEC' }
                ].map((item, i) => (
                  <div key={i} className="text-center">
                    <div className="bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 text-black px-5 py-4 rounded-2xl font-black text-3xl min-w-[80px] shadow-2xl border-2 border-yellow-300">
                      {String(item.value).padStart(2, '0')}
                    </div>
                    <div className="text-xs text-yellow-400 mt-2 font-black">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="shop" className="relative py-28 bg-gradient-to-b from-slate-950 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center glass-gold px-8 py-3 rounded-full mb-8 border-2 border-yellow-400/40">
              <Bell className="w-6 h-6 text-yellow-400 mr-3 animate-jingle" />
              <span className="text-yellow-400 font-black text-lg">TRENDING THIS SEASON</span>
              <Bell className="w-6 h-6 text-yellow-400 ml-3 animate-jingle" />
            </div>
            <h2 className="text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-200 mb-6 gradient-animate">
              Premium Jingle Collection
            </h2>
            <p className="text-2xl text-white/80 max-w-3xl mx-auto font-bold">
              Curated luxury pieces that ring in the holidays with unmatched style
            </p>
          </div>

          <div className="flex justify-center mb-20 space-x-4 flex-wrap gap-6">
            {[
              { id: 'all', label: 'All Products', icon: '🔔' },
              { id: 'sweaters', label: 'Ugly Sweaters', icon: '🎄' },
              { id: 'wrapping', label: 'Gift Wrap', icon: '🎁' },
              { id: 'bundles', label: 'Luxury Bundles', icon: '💎' }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`group px-10 py-5 rounded-3xl font-black text-xl transition-all transform hover:scale-105 ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-400 text-black shadow-2xl shadow-yellow-400/60 border-3 border-yellow-300'
                    : 'glass-gold text-white border-2 border-yellow-400/30 hover:border-yellow-400/60'
                }`}
              >
                <span className="mr-3 text-3xl">{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group relative bg-gradient-to-br from-slate-800 via-slate-900 to-black rounded-3xl shadow-2xl overflow-hidden transform hover:scale-105 hover:-rotate-1 transition-all duration-500 border-3 border-white/10 hover:border-yellow-400/60"
              >
                {product.badge && (
                  <div className="absolute top-5 left-5 z-10 bg-gradient-to-r from-red-600 via-red-700 to-red-600 text-white px-5 py-2 rounded-full text-xs font-black shadow-xl animate-pulse border-2 border-red-500">
                    {product.badge}
                  </div>
                )}

                <div className="absolute top-5 right-5 z-10 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black px-4 py-2 rounded-full text-sm font-black shadow-xl border-2 border-yellow-300">
                  -{product.discount}%
                </div>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-20 right-5 z-10 glass-gold p-3 rounded-full hover:scale-110 transition-transform border border-yellow-400/30"
                >
                  <Heart 
                    className={`w-6 h-6 ${wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-yellow-400'}`} 
                  />
                </button>

                <div className="relative bg-gradient-to-br from-emerald-900/40 via-red-900/40 to-yellow-900/40 p-20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <div className="text-[120px] animate-float">{product.image}</div>
                  
                  {product.stock < 10 && (
                    <div className="absolute bottom-5 left-5 right-5 bg-red-600/95 backdrop-blur-sm text-white px-4 py-3 rounded-xl text-sm font-black text-center animate-pulse border-2 border-red-500">
                      🔥 Only {product.stock} Left - Ring Now!
                    </div>
                  )}
                </div>
                
                <div className="p-7 space-y-5">
                  <h3 className="font-black text-2xl text-white group-hover:text-yellow-400 transition-colors">
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-current" />
                        ))}
                      </div>
                      <span className="text-sm text-white/80 font-bold">{product.rating}</span>
                    </div>
                    <span className="text-sm text-white/60 font-semibold">({product.reviews} reviews)</span>
                  </div>
                  
                  <div className="flex items-baseline space-x-4">
                    <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">
                      ${product.price}
                    </span>
                    <span className="text-xl text-white/40 line-through font-bold">
                      ${product.oldPrice}
                    </span>
                  </div>

                  <button
                    onClick={addToCart}
                    className="w-full bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-400 text-black px-6 py-5 rounded-2xl font-black text-xl hover:shadow-2xl hover:shadow-yellow-400/60 transform hover:scale-105 transition-all flex items-center justify-center space-x-3 group border-3 border-yellow-300"
                  >
                    <ShoppingCart className="w-6 h-6" />
                    <span>Add to Cart</span>
                    <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24">
            {[
              { icon: <Package className="w-10 h-10" />, title: 'Free Shipping', desc: 'On orders $50+' },
              { icon: <Award className="w-10 h-10" />, title: '100% Authentic', desc: 'Premium quality' },
              { icon: <Clock className="w-10 h-10" />, title: 'Fast Delivery', desc: '5-8 days' },
              { icon: <Star className="w-10 h-10" />, title: '5.0 Rating', desc: '12K+ reviews' }
            ].map((badge, i) => (
              <div key={i} className="glass-gold p-8 rounded-3xl text-center border-2 border-yellow-400/30 hover:border-yellow-400/60 transition-all transform hover:scale-105">
                <div className="text-yellow-400 flex justify-center mb-4">{badge.icon}</div>
                <div className="text-white font-black text-xl">{badge.title}</div>
                <div className="text-white/70 text-base font-semibold mt-1">{badge.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <footer className="relative bg-black border-t-4 border-yellow-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-4 mb-8">
                <div className="text-6xl animate-float">🔔</div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-400">
                      Jingle
                    </span>
                    <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
                      Drip
                    </span>
                  </div>
                  <div className="text-xs text-yellow-400 font-bold tracking-widest flex items-center space-x-1 mt-1">
                    <Bell className="w-3 h-3 animate-sparkle" />
                    <span>HOLIDAY COLLECTION 2025</span>
                    <Bell className="w-3 h-3 animate-sparkle" />
                  </div>
                </div>
              </div>
              <p className="text-white/80 text-xl leading-relaxed mb-8 max-w-lg font-medium">
                Where premium quality meets holiday magic. Curating the finest ugly sweaters and luxury gift wrap for those who celebrate in style.
              </p>
              <div className="flex space-x-5">
                <a href="#" className="glass-gold p-4 rounded-full text-yellow-400 hover:bg-yellow-400 hover:text-black transition-all transform hover:scale-110 border border-yellow-400/30">
                  <Instagram className="w-7 h-7" />
                </a>
                <a href="#" className="glass-gold p-4 rounded-full text-yellow-400 hover:bg-yellow-400 hover:text-black transition-all transform hover:scale-110 border border-yellow-400/30">
                  <Facebook className="w-7 h-7" />
                </a>
                <a href="#" className="glass-gold p-4 rounded-full text-yellow-400 hover:bg-yellow-400 hover:text-black transition-all transform hover:scale-110 border border-yellow-400/30">
                  <Twitter className="w-7 h-7" />
                </a>
              </div>
            </div>
            
            <div>
              <h3 className="text-3xl font-black text-yellow-400 mb-8 flex items-center space-x-2">
                <Gift className="w-7 h-7" />
                <span>Service</span>
              </h3>
              <ul className="space-y-4 text-white/80">
                <li className="hover:text-yellow-400 transition-colors cursor-pointer font-bold text-lg">Contact Us</li>
                <li className="hover:text-yellow-400 transition-colors cursor-pointer font-bold text-lg">Track Order</li>
                <li className="hover:text-yellow-400 transition-colors cursor-pointer font-bold text-lg">Returns</li>
                <li className="hover:text-yellow-400 transition-colors cursor-pointer font-bold text-lg">Size Guide</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-3xl font-black text-yellow-400 mb-8 flex items-center space-x-2">
                <Package className="w-7 h-7" />
                <span>Shipping</span>
              </h3>
              <ul className="space-y-4 text-white/80 font-bold text-lg">
                <li className="flex items-center space-x-3">
                  <span className="text-yellow-400 text-xl">✓</span>
                  <span>5-8 Day US/EU</span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="text-yellow-400 text-xl">✓</span>
                  <span>Free Over $50</span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="text-yellow-400 text-xl">✓</span>
                  <span>30-Day Returns</span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="text-yellow-400 text-xl">✓</span>
                  <span>Premium Package</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="glass-gold border-2 border-yellow-400/40 rounded-3xl p-10 mb-16">
            <div className="text-center max-w-3xl mx-auto">
              <h3 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-400 mb-4 flex items-center justify-center space-x-3">
                <Bell className="w-10 h-10 text-yellow-400 animate-jingle" />
                <span>Join The Jingle Club</span>
                <Bell className="w-10 h-10 text-yellow-400 animate-jingle" />
              </h3>
              <p className="text-white/80 mb-8 text-xl font-medium">
                Get exclusive access to new drops, VIP deals, and holiday styling tips
              </p>
              <div className="flex flex-col sm:flex-row gap-5 max-w-2xl mx-auto">
                <input 
                  type="email" 
                  placeholder="your@email.com" 
                  className="flex-1 px-8 py-5 rounded-2xl bg-white/10 border-3 border-yellow-400/30 text-white placeholder-white/60 focus:border-yellow-400 focus:outline-none font-bold text-lg"
                />
                <button className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-400 text-black px-12 py-5 rounded-2xl font-black text-lg hover:shadow-xl hover:shadow-yellow-400/60 transition-all transform hover:scale-105 border-3 border-yellow-300">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t-2 border-yellow-400/20 pt-10">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-5 md:space-y-0">
              <p className="text-white/70 text-center md:text-left text-lg font-medium">
                © 2025 Jingle Drip. All rights reserved. Crafted with <span className="text-red-500">❤️</span> and <span className="text-yellow-400">🔔</span>
              </p>
              <div className="flex space-x-8 text-base font-bold">
                <a href="#" className="text-white/70 hover:text-yellow-400 transition-colors">Privacy Policy</a>
                <a href="#" className="text-white/70 hover:text-yellow-400 transition-colors">Terms of Service</a>
                <a href="#" className="text-white/70 hover:text-yellow-400 transition-colors">Cookies</a>
              </div>
            </div>
          </div>

          <div className="mt-16 glass-gold rounded-3xl p-8 border-2 border-yellow-400/30">
            <div className="flex flex-wrap items-center justify-center gap-10 text-center">
              <div className="flex items-center space-x-3">
                <Award className="w-8 h-8 text-yellow-400" />
                <span className="text-white font-black text-lg">Featured in GQ & Vogue</span>
              </div>
              <div className="flex items-center space-x-3">
                <Star className="w-8 h-8 text-yellow-400 fill-yellow-400" />
                <span className="text-white font-black text-lg">12,000+ 5-Star Reviews</span>
              </div>
              <div className="flex items-center space-x-3">
                <TrendingUp className="w-8 h-8 text-yellow-400" />
                <span className="text-white font-black text-lg">#1 Holiday Brand 2025</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}