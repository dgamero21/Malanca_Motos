import React, { useState, useEffect } from 'react';
import { 
  ShoppingCart, 
  CircleUser, 
  ArrowRight, 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  CheckCircle2, 
  Info,
  ChevronRight,
  ChevronDown,
  ShieldAlert,
  PhoneCall,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  MessageSquare,
  Search
} from 'lucide-react';
import { CATALOG_PRODUCTS, NAV_CONFIG } from './data/catalog';
import { Product, Category, CartItem } from './types';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('TODOS');
  const [activeSubCategory, setActiveSubCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState<Category | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileCat, setExpandedMobileCat] = useState<Category | null>(null);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [emailSubscription, setEmailSubscription] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Auto dismiss toast
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const handleAddToCart = (product: Product, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setToastMessage(`¡${product.name} agregado al carrito!`);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === productId) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean) as CartItem[]);
  };

  const handleRemoveItem = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalCartValue = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  // Filter products by category, subCategory, and search query
  const filteredProducts = CATALOG_PRODUCTS.filter(p => {
    if (activeCategory !== 'TODOS' && p.category !== activeCategory) return false;
    if (activeSubCategory && p.subCategory !== activeSubCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchBrand = p.brand.toLowerCase().includes(q);
      const matchDesc = p.description.toLowerCase().includes(q);
      const matchSub = p.subCategory.toLowerCase().includes(q);
      if (!matchName && !matchBrand && !matchDesc && !matchSub) return false;
    }
    return true;
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailSubscription.trim()) {
      setIsSubscribed(true);
      setToastMessage('¡Bienvenido al Club Malanca! Te enviamos un email de confirmación.');
      setEmailSubscription('');
    }
  };

  const scrollToCatalog = (cat: Category, subCategoryKey?: string) => {
    setActiveCategory(cat);
    setActiveSubCategory(subCategoryKey || null);
    setHoveredCategory(null);
    setMobileMenuOpen(false);
    setIsSearchOpen(false);
    const elem = document.getElementById('catalogo-section');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Separate nav configs for Row 1 and Row 2 matching the MASERA MOTOS layout
  const navRow1 = NAV_CONFIG.filter(n => ['MOTOS', 'REPUESTOS', 'ACCESORIOS', 'CASCOS', 'INDUMENTARIA', 'PRODUCTOS DE FUERZA'].includes(n.category));
  const navRow2 = NAV_CONFIG.filter(n => ['KIDS', 'MÁS'].includes(n.category));

  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1] font-body selection:bg-[#FFCC00] selection:text-[#0F0F0F]">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#201F1F] border-2 border-[#FFCC00] px-6 py-4 flex items-center gap-3 shadow-[0_0_30px_rgba(255,204,0,0.2)] animate-bounce duration-300">
          <CheckCircle2 className="text-[#FFCC00] w-6 h-6 shrink-0" />
          <span className="font-display font-bold uppercase tracking-wider text-sm text-white">{toastMessage}</span>
        </div>
      )}

      {/* TopNavBar matching MASERA MOTOS example */}
      <header className="bg-[#0A0A0A] border-b border-[#2a2a2a] sticky top-0 z-40 w-full shadow-2xl select-none">
        <div className="max-w-[1340px] mx-auto px-4 sm:px-8 py-3.5 flex justify-between items-center gap-4 sm:gap-8">
          
          {/* Logo Section matching screenshot (MALANCA + MOTOS below/next) */}
          <div className="flex items-center gap-6 shrink-0">
            <a 
              href="#" 
              onClick={() => { setActiveCategory('TODOS'); setActiveSubCategory(null); setSearchQuery(''); }}
              className="group flex flex-col leading-none"
            >
              <span className="font-display text-3xl sm:text-4xl font-black text-white tracking-tighter uppercase transition-transform group-hover:scale-[1.02] origin-left">
                MALANCA
              </span>
              <span className="font-display text-xs sm:text-sm font-bold text-[#FFCC00] tracking-[0.25em] uppercase self-end -mt-1 drop-shadow-[0_0_10px_rgba(255,204,0,0.3)]">
                MOTOS
              </span>
            </a>
          </div>

          {/* Desktop Navigation Hierarchy (Row 1 & Row 2 stacked/flexed exactly like image) */}
          <div className="hidden xl:flex flex-col gap-2 flex-1 justify-center max-w-[850px]">
            
            {/* Row 1 */}
            <div className="flex items-center justify-start gap-7 border-b border-[#222222] pb-2">
              {navRow1.map((item) => {
                const isCatActive = activeCategory === item.category;
                const isHovered = hoveredCategory === item.category;
                const hasDropdown = !!item.dropdown?.length;

                return (
                  <div 
                    key={item.category}
                    className="relative py-1"
                    onMouseEnter={() => hasDropdown && setHoveredCategory(item.category)}
                    onMouseLeave={() => setHoveredCategory(null)}
                  >
                    <button
                      onClick={() => scrollToCatalog(item.category)}
                      className={`font-display text-sm font-bold tracking-widest uppercase transition-all flex items-center gap-1 cursor-pointer ${
                        isCatActive 
                          ? 'text-[#FFCC00]' 
                          : 'text-[#e5e2e1] hover:text-[#FFCC00]'
                      }`}
                    >
                      {item.category}
                      {hasDropdown && <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isHovered ? 'rotate-180 text-[#FFCC00]' : 'text-gray-400'}`} />}
                    </button>

                    {/* Dropdown Menu Popup matching MASERA MOTOS screenshot */}
                    {hasDropdown && isHovered && (
                      <div className="absolute left-0 top-full pt-2 z-50 min-w-[220px] animate-fade-in">
                        <div className="bg-[#0A0A0A] border border-[#2a2a2a] shadow-2xl border-t-2 border-t-[#E42313] py-2">
                          {item.dropdown!.map((sub) => (
                            <button
                              key={sub.subCategoryKey}
                              onClick={() => scrollToCatalog(item.category, sub.subCategoryKey)}
                              className={`w-full text-left px-5 py-3 font-display text-xs font-bold tracking-widest uppercase transition-colors flex items-center justify-between group/sub ${
                                activeSubCategory === sub.subCategoryKey && activeCategory === item.category
                                  ? 'bg-[#1c1b1b] text-[#FFCC00] border-l-2 border-[#FFCC00]'
                                  : 'text-gray-300 hover:bg-[#181818] hover:text-white'
                              }`}
                            >
                              <span>{sub.label}</span>
                              <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover/sub:opacity-100 text-[#FFCC00] transition-opacity -translate-x-2 group-hover/sub:translate-x-0 transition-all" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Row 2: KIDS | MÁS */}
            <div className="flex items-center justify-start gap-8 pt-0.5">
              {navRow2.map((item) => {
                const isCatActive = activeCategory === item.category;
                const isHovered = hoveredCategory === item.category;
                const hasDropdown = !!item.dropdown?.length;

                return (
                  <div 
                    key={item.category}
                    className="relative"
                    onMouseEnter={() => hasDropdown && setHoveredCategory(item.category)}
                    onMouseLeave={() => setHoveredCategory(null)}
                  >
                    <button
                      onClick={() => scrollToCatalog(item.category)}
                      className={`font-display text-xs font-bold tracking-widest uppercase transition-all flex items-center gap-1 cursor-pointer ${
                        isCatActive 
                          ? 'text-[#FFCC00]' 
                          : 'text-[#b7b5b4] hover:text-[#FFCC00]'
                      }`}
                    >
                      {item.category}
                      {hasDropdown && <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isHovered ? 'rotate-180 text-[#FFCC00]' : 'text-gray-500'}`} />}
                    </button>

                    {/* Dropdown Menu Row 2 */}
                    {hasDropdown && isHovered && (
                      <div className="absolute left-0 top-full pt-2 z-50 min-w-[220px] animate-fade-in">
                        <div className="bg-[#0A0A0A] border border-[#2a2a2a] shadow-2xl border-t-2 border-t-[#E42313] py-2">
                          {item.dropdown!.map((sub) => (
                            <button
                              key={sub.subCategoryKey}
                              onClick={() => scrollToCatalog(item.category, sub.subCategoryKey)}
                              className="w-full text-left px-5 py-3 font-display text-xs font-bold tracking-widest uppercase text-gray-300 hover:bg-[#181818] hover:text-white transition-colors flex items-center justify-between group/sub"
                            >
                              <span>{sub.label}</span>
                              <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover/sub:opacity-100 text-[#FFCC00] transition-all" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>

          {/* Action Icons on Right Side matching MASERA MOTOS screenshot (Search 🔍 & Cart 🛒) */}
          <div className="flex items-center gap-3 sm:gap-5">
            
            {/* Search Button */}
            <button 
              onClick={() => setIsSearchOpen(true)}
              aria-label="Buscar productos"
              className="p-2.5 text-white hover:text-[#FFCC00] hover:bg-[#181818] transition-all duration-200 cursor-pointer rounded-full"
              title="Buscar (Ctrl + K)"
            >
              <Search className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.2]" />
            </button>

            {/* Cart Button */}
            <button 
              onClick={() => setIsCartOpen(true)}
              aria-label="Ver carrito"
              className="relative p-2.5 text-white hover:text-[#FFCC00] hover:bg-[#181818] transition-all duration-200 cursor-pointer rounded-full"
            >
              <ShoppingCart className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.2]" />
              {totalCartCount > 0 && (
                <span className="absolute top-1 right-1 bg-[#E42313] text-white font-display text-[10px] font-black w-4 h-4 flex items-center justify-center rounded-full shadow-md animate-pulse">
                  {totalCartCount}
                </span>
              )}
            </button>
            
            {/* User Account */}
            <button 
              onClick={() => setToastMessage("Panel de Clientes VIP en Calchín")}
              aria-label="Mi Cuenta"
              className="p-2.5 text-gray-400 hover:text-[#FFCC00] hover:bg-[#181818] transition-all duration-200 hidden md:block rounded-full cursor-pointer"
            >
              <CircleUser className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2]" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 text-white hover:text-[#FFCC00] border border-[#3A3A3A] bg-[#141414]"
              aria-label="Menú"
            >
              <ChevronDown className={`w-6 h-6 transition-transform ${mobileMenuOpen ? 'rotate-180 text-[#FFCC00]' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Accordion Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-[#0F0F0F] border-t border-[#2a2a2a] px-6 py-4 space-y-3 max-h-[80vh] overflow-y-auto animate-fade-in divide-y divide-[#222222]">
            {NAV_CONFIG.map((item) => {
              const isExpanded = expandedMobileCat === item.category;
              const hasDropdown = !!item.dropdown?.length;

              return (
                <div key={item.category} className="pt-3 first:pt-0">
                  <div className="flex justify-between items-center">
                    <button
                      onClick={() => scrollToCatalog(item.category)}
                      className={`font-display text-base font-bold tracking-wider uppercase ${
                        activeCategory === item.category ? 'text-[#FFCC00]' : 'text-white'
                      }`}
                    >
                      {item.category}
                    </button>
                    {hasDropdown && (
                      <button 
                        onClick={() => setExpandedMobileCat(isExpanded ? null : item.category)}
                        className="p-2 text-gray-400 hover:text-white"
                      >
                        <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180 text-[#FFCC00]' : ''}`} />
                      </button>
                    )}
                  </div>

                  {hasDropdown && isExpanded && (
                    <div className="pl-4 mt-2 space-y-2 border-l border-[#FFCC00]/50 py-1 bg-[#141414]/50">
                      {item.dropdown!.map((sub) => (
                        <button
                          key={sub.subCategoryKey}
                          onClick={() => scrollToCatalog(item.category, sub.subCategoryKey)}
                          className={`block w-full text-left py-1.5 font-display text-xs tracking-widest uppercase ${
                            activeSubCategory === sub.subCategoryKey ? 'text-[#FFCC00] font-bold' : 'text-gray-400'
                          }`}
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </header>

      {/* Interactive Search Modal Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-md flex items-start justify-center pt-20 px-4 animate-fade-in">
          <div className="bg-[#181818] border-2 border-[#FFCC00] max-w-2xl w-full shadow-2xl overflow-hidden animate-scale-up">
            
            {/* Search Input Box */}
            <div className="p-5 bg-[#0F0F0F] border-b border-[#3A3A3A] flex items-center gap-4">
              <Search className="w-6 h-6 text-[#FFCC00] shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeCategory !== 'TODOS') setActiveCategory('TODOS');
                  if (activeSubCategory) setActiveSubCategory(null);
                }}
                placeholder="BUSCAR CASCO SHOEI, BOTAS ALPINESTARS, ESCAPE AKRAPOVIC..."
                className="w-full bg-transparent text-white font-display text-base font-bold tracking-wider uppercase outline-none placeholder:text-gray-600 placeholder:text-xs sm:placeholder:text-sm"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="p-1 text-gray-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              )}
              <button 
                onClick={() => setIsSearchOpen(false)}
                className="px-3 py-1 bg-[#2a2a2a] hover:bg-[#FFCC00] hover:text-black font-display text-xs font-bold text-gray-300 uppercase transition-colors shrink-0"
              >
                ESC
              </button>
            </div>

            {/* Quick Suggestions or Results List */}
            <div className="max-h-[60vh] overflow-y-auto p-4 space-y-3 divide-y divide-[#282828]">
              {filteredProducts.length === 0 ? (
                <div className="py-12 text-center text-gray-500 font-display text-sm uppercase">
                  No se encontraron productos para "{searchQuery}"
                </div>
              ) : (
                <>
                  <div className="text-[10px] font-display font-bold text-[#FFCC00] tracking-widest px-2 pb-1 uppercase">
                    Resultados Rápidos ({filteredProducts.length})
                  </div>
                  {filteredProducts.map((p) => (
                    <div 
                      key={p.id}
                      onClick={() => {
                        setSelectedProduct(p);
                        setIsSearchOpen(false);
                      }}
                      className="pt-3 first:pt-0 flex items-center justify-between gap-4 p-2.5 hover:bg-[#252525] cursor-pointer transition-colors group"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <img src={p.image} alt={p.name} className="w-14 h-14 object-cover bg-black border border-[#3A3A3A] shrink-0" />
                        <div className="min-w-0">
                          <span className="text-[10px] text-gray-400 font-display tracking-widest uppercase">{p.brand} / {p.subCategory}</span>
                          <h4 className="font-display font-bold text-sm text-white group-hover:text-[#FFCC00] transition-colors truncate">{p.name}</h4>
                          <p className="text-xs font-display font-bold text-[#FFCC00] mt-0.5">{p.formattedPrice}</p>
                        </div>
                      </div>
                      <ArrowRight className="w-5 h-5 text-gray-600 group-hover:text-[#FFCC00] group-hover:translate-x-1 transition-all shrink-0" />
                    </div>
                  ))}
                </>
              )}
            </div>

            <div className="bg-[#0A0A0A] p-3 border-t border-[#3A3A3A] text-center text-[11px] font-display text-gray-500 uppercase tracking-widest">
              Navega con clicks o busca por marca / modelo
            </div>

          </div>
        </div>
      )}

      <main className="w-full">
        {/* Hero Section */}
        <section className="relative w-full h-[600px] overflow-hidden bg-black">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F]/40 to-transparent z-10"></div>
            <div 
              className="w-full h-full bg-cover bg-center transition-transform duration-1000 scale-105 hover:scale-100" 
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=2000')`
              }}
            />
          </div>

          <div className="relative z-20 h-full max-w-[1280px] mx-auto px-6 flex flex-col justify-center items-start">
            <div className="space-y-4 max-w-2xl animate-fade-in">
              <span className="bg-[#E42313] text-white font-display text-xs font-bold tracking-widest px-4 py-1.5 uppercase inline-block">
                LANZAMIENTO EXCLUSIVO
              </span>
              <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-extrabold text-white leading-[0.9] uppercase italic tracking-tight">
                EL PODER EN<br />
                <span className="text-[#FFCC00] drop-shadow-[0_0_25px_rgba(255,204,0,0.3)]">TUS MANOS</span>
              </h1>
              <p className="font-body text-base md:text-lg text-[#c8c6c5] max-w-lg font-normal">
                Experimenta la ingeniería de precisión. Nuestra nueva línea de alta cilindrada ya está disponible en nuestro showroom en Calchín.
              </p>
              
              <div className="pt-4 flex flex-wrap gap-4">
                <button 
                  onClick={() => scrollToCatalog('MOTOS')}
                  className="bg-[#FFCC00] text-[#0F0F0F] font-display text-sm font-bold tracking-widest px-8 py-4 uppercase border-2 border-[#FFCC00] hover:bg-transparent hover:text-[#FFCC00] transition-all duration-300 shadow-lg cursor-pointer"
                >
                  Explorar Motos
                </button>
                <button 
                  onClick={() => scrollToCatalog('REPUESTOS')}
                  className="border-2 border-[#e5e2e1] bg-black/40 backdrop-blur-sm text-[#e5e2e1] font-display text-sm font-bold tracking-widest px-8 py-4 uppercase hover:bg-[#e5e2e1] hover:text-[#0F0F0F] transition-all duration-300 cursor-pointer"
                >
                  Repuestos
                </button>
              </div>
            </div>
          </div>

          {/* Hero Pagination Dots */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-30 items-center">
            <div className="w-4 h-4 bg-[#FFCC00] scale-110"></div>
            <div className="w-3 h-3 border-2 border-[#FFCC00] cursor-pointer hover:bg-[#FFCC00]/50 transition-colors"></div>
            <div className="w-3 h-3 border-2 border-[#FFCC00] cursor-pointer hover:bg-[#FFCC00]/50 transition-colors"></div>
          </div>
        </section>

        {/* Category Bento Grid */}
        <section className="max-w-[1280px] mx-auto px-6 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            
            {/* Large Item 1: CASCOS */}
            <div 
              onClick={() => scrollToCatalog('CASCOS')}
              className="sm:col-span-2 sm:row-span-2 group relative overflow-hidden bg-[#201F1F] border border-[#3A3A3A] hover:border-[#FFCC00] h-[400px] cursor-pointer transition-all duration-300 shadow-xl"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=1200')`
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F]/30 to-transparent p-8 flex flex-col justify-end">
                <h3 className="font-display text-4xl sm:text-5xl font-extrabold text-white uppercase italic tracking-tight">
                  Cascos Pro
                </h3>
                <p className="text-[#FFCC00] font-display text-sm font-bold tracking-widest mt-2 flex items-center gap-2 group-hover:translate-x-2 transition-transform duration-300">
                  VER COLECCIÓN <ArrowRight className="w-4 h-4" />
                </p>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-1.5 bg-[#FFCC00] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </div>

            {/* Small Item 1: REPUESTOS */}
            <div 
              onClick={() => scrollToCatalog('REPUESTOS')}
              className="col-span-1 group relative overflow-hidden bg-[#201F1F] border border-[#3A3A3A] hover:border-[#FFCC00] h-[192px] cursor-pointer transition-all duration-300 shadow-lg"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800')`
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/95 via-[#0F0F0F]/40 to-transparent p-5 flex flex-col justify-end">
                <h3 className="font-display text-xl font-bold text-white uppercase tracking-wider group-hover:text-[#FFCC00] transition-colors">
                  Repuestos
                </h3>
              </div>
            </div>

            {/* Small Item 2: INDUMENTARIA */}
            <div 
              onClick={() => scrollToCatalog('INDUMENTARIA')}
              className="col-span-1 group relative overflow-hidden bg-[#201F1F] border border-[#3A3A3A] hover:border-[#FFCC00] h-[192px] cursor-pointer transition-all duration-300 shadow-lg"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800')`
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/95 via-[#0F0F0F]/40 to-transparent p-5 flex flex-col justify-end">
                <h3 className="font-display text-xl font-bold text-white uppercase tracking-wider group-hover:text-[#FFCC00] transition-colors">
                  Indumentaria
                </h3>
              </div>
            </div>

            {/* Medium Item: ACCESORIOS TÉCNICOS */}
            <div 
              onClick={() => scrollToCatalog('ACCESORIOS')}
              className="sm:col-span-2 group relative overflow-hidden bg-[#201F1F] border border-[#3A3A3A] hover:border-[#FFCC00] h-[192px] cursor-pointer transition-all duration-300 shadow-lg"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&q=80&w=1000')`
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/95 via-[#0F0F0F]/40 to-transparent p-6 flex flex-col justify-end">
                <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wider group-hover:text-[#FFCC00] transition-colors">
                  Accesorios Técnicos
                </h3>
                <span className="text-xs text-gray-400 font-display tracking-widest mt-1">HERRAMIENTAS & ESCAPES TITANIO</span>
              </div>
            </div>

          </div>
        </section>

        {/* Catalog & Novedades en Equipamiento */}
        <section id="catalogo-section" className="bg-[#0e0e0e] py-16 border-t border-[#2a2a2a] scroll-mt-24">
          <div className="max-w-[1280px] mx-auto px-6">
            
            {/* Section Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6 border-l-4 border-[#FFCC00] pl-5">
              <div>
                <p className="text-[#FFCC00] font-display text-xs font-bold tracking-[0.2em] mb-1 uppercase">
                  {activeCategory === 'TODOS' ? 'LO ÚLTIMO EN CATÁLOGO' : `SECCIÓN: ${activeCategory}`}
                  {activeSubCategory && ` / SUBCATEGORÍA: ${activeSubCategory}`}
                  {searchQuery && ` / BÚSQUEDA: "${searchQuery}"`}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white uppercase italic tracking-tight">
                  {activeCategory === 'TODOS' ? 'Novedades en Equipamiento' : `Colección ${activeCategory}`}
                </h2>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-2">
                {(['TODOS', 'MOTOS', 'CASCOS', 'INDUMENTARIA', 'REPUESTOS', 'ACCESORIOS', 'PRODUCTOS DE FUERZA', 'KIDS', 'MÁS'] as Category[]).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setActiveCategory(cat);
                      setActiveSubCategory(null);
                    }}
                    className={`font-display text-xs font-bold tracking-wider px-3.5 py-2 border uppercase transition-all cursor-pointer ${
                      activeCategory === cat && !activeSubCategory
                        ? 'bg-[#FFCC00] text-black border-[#FFCC00]' 
                        : 'bg-[#181818] text-gray-300 border-[#3A3A3A] hover:border-[#FFCC00]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Active SubCategory Filter Reset Banner */}
            {(activeSubCategory || searchQuery) && (
              <div className="mb-8 p-3.5 bg-[#201F1F] border border-[#FFCC00]/60 flex items-center justify-between font-display text-xs tracking-widest uppercase text-[#FFCC00]">
                <span>
                  Filtro Activo: {activeSubCategory ? `[${activeSubCategory}]` : ''} {searchQuery ? `Búsqueda: "${searchQuery}"` : ''} ({filteredProducts.length} resultados)
                </span>
                <button 
                  onClick={() => { setActiveCategory('TODOS'); setActiveSubCategory(null); setSearchQuery(''); }}
                  className="underline hover:text-white flex items-center gap-1 font-bold cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" /> Ver Todo
                </button>
              </div>
            )}

            {/* Product Cards Grid */}
            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center border border-dashed border-[#3A3A3A] bg-[#141414]">
                <ShieldAlert className="w-12 h-12 text-[#FFCC00] mx-auto mb-3 opacity-80" />
                <h3 className="font-display text-xl font-bold uppercase text-white">No se encontraron productos con estos filtros</h3>
                <button 
                  onClick={() => { setActiveCategory('TODOS'); setActiveSubCategory(null); setSearchQuery(''); }}
                  className="mt-4 font-display text-xs uppercase bg-[#3A3A3A] px-6 py-2.5 text-white hover:bg-[#FFCC00] hover:text-black font-bold transition-colors cursor-pointer"
                >
                  Restablecer Catálogo
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <div 
                    key={product.id}
                    onClick={() => setSelectedProduct(product)}
                    className="group bg-[#201F1F] border border-[#3A3A3A] overflow-hidden hover:border-[#FFCC00] transition-all duration-300 flex flex-col justify-between cursor-pointer shadow-lg hover:shadow-[0_0_20px_rgba(255,204,0,0.15)]"
                  >
                    <div>
                      {/* Image Box */}
                      <div className="relative h-64 overflow-hidden bg-[#181818]">
                        {product.isNew && (
                          <span className="absolute top-0 left-0 bg-[#E42313] text-white font-display text-xs font-bold tracking-widest px-3 py-1 z-10 uppercase">
                            NEW
                          </span>
                        )}
                        <div 
                          className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110" 
                          style={{ backgroundImage: `url('${product.image}')` }}
                        />
                      </div>

                      {/* Content */}
                      <div className="p-5 space-y-2">
                        <p className="text-[#9a9078] font-display text-[11px] font-bold tracking-widest uppercase">
                          {product.brand} / {product.subCategory}
                        </p>
                        <h4 className="font-display text-xl font-bold text-white group-hover:text-[#FFCC00] transition-colors line-clamp-1">
                          {product.name}
                        </h4>
                        <p className="text-gray-400 text-xs line-clamp-2 font-normal mt-1">
                          {product.description}
                        </p>
                      </div>
                    </div>

                    {/* Price & CTA */}
                    <div className="p-5 pt-0 mt-2 space-y-3">
                      <div className="flex justify-between items-baseline border-t border-[#3A3A3A]/60 pt-3">
                        <span className="text-xs text-gray-400 uppercase font-display">Contado Calchín</span>
                        <p className="text-[#FFCC00] font-display text-3xl font-extrabold tracking-tight">
                          {product.formattedPrice}
                        </p>
                      </div>

                      <button 
                        onClick={(e) => handleAddToCart(product, e)}
                        className="w-full bg-[#3A3A3A] text-white font-display text-sm font-bold tracking-widest py-3.5 hover:bg-[#FFCC00] hover:text-[#0F0F0F] transition-all duration-200 uppercase flex items-center justify-center gap-2 cursor-pointer active:scale-98"
                      >
                        <Plus className="w-4 h-4" /> Agregar al Carrito
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            )}

          </div>
        </section>

        {/* Dynamic Brand Experience: CLUB MALANCA */}
        <section className="relative w-full py-20 overflow-hidden bg-gradient-to-r from-[#0a0a0a] via-[#161515] to-[#0a0a0a] border-t border-b border-[#3A3A3A]">
          <div className="relative z-10 max-w-[1280px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left space-y-2">
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white uppercase tracking-tight italic">
                Únete al <span className="text-[#FFCC00]">Club Malanca</span>
              </h2>
              <p className="text-[#c8c6c5] font-body text-base max-w-lg">
                Recibe ofertas exclusivas, invitaciones a rodadas en Córdoba y novedades antes que nadie.
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="w-full max-w-md">
              {isSubscribed ? (
                <div className="bg-[#201F1F] border-2 border-[#FFCC00] p-4 text-center font-display font-bold text-[#FFCC00] uppercase tracking-wider flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-5 h-5" /> Ya eres parte del club VIP
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row shadow-2xl">
                  <input 
                    type="email"
                    required
                    value={emailSubscription}
                    onChange={(e) => setEmailSubscription(e.target.value)}
                    placeholder="TU EMAIL" 
                    className="flex-grow bg-[#0F0F0F] border border-[#3A3A3A] px-5 py-4 text-white focus:border-[#FFCC00] outline-none font-display text-sm font-bold tracking-widest uppercase placeholder:text-gray-600"
                  />
                  <button 
                    type="submit"
                    className="bg-[#FFCC00] text-[#0F0F0F] font-display text-sm font-bold tracking-widest px-8 py-4 uppercase border border-[#FFCC00] hover:bg-transparent hover:text-[#FFCC00] transition-all duration-300 cursor-pointer shrink-0 mt-2 sm:mt-0"
                  >
                    Suscribirse
                  </button>
                </div>
              )}
            </form>
          </div>
        </section>

        {/* Showroom Banner Info */}
        <section className="max-w-[1280px] mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div className="bg-[#181818] border border-[#2a2a2a] p-6 flex items-center gap-4">
            <div className="p-3 bg-[#FFCC00]/10 border border-[#FFCC00] text-[#FFCC00] shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold uppercase text-white tracking-wider">Showroom Calchín</h4>
              <p className="text-xs text-gray-400 mt-0.5">Ruta Provincial 13, Córdoba, Argentina</p>
            </div>
          </div>

          <div className="bg-[#181818] border border-[#2a2a2a] p-6 flex items-center gap-4">
            <div className="p-3 bg-[#FFCC00]/10 border border-[#FFCC00] text-[#FFCC00] shrink-0">
              <PhoneCall className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold uppercase text-white tracking-wider">Atención Directa</h4>
              <p className="text-xs text-gray-400 mt-0.5">+54 9 351 6855691 (WhatsApp Oficial)</p>
            </div>
          </div>

          <div className="bg-[#181818] border border-[#2a2a2a] p-6 flex items-center gap-4">
            <div className="p-3 bg-[#FFCC00]/10 border border-[#FFCC00] text-[#FFCC00] shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold uppercase text-white tracking-wider">Horario Taller & Venta</h4>
              <p className="text-xs text-gray-400 mt-0.5">Lun a Vie de 09:00 a 18:00hs</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#0F0F0F] border-t-2 border-[#3A3A3A] pt-12">
        <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 pb-12">
          
          <div className="space-y-4">
            <div className="font-display text-2xl font-extrabold text-[#FFCC00] uppercase tracking-tight">
              Malanca Motos
            </div>
            <p className="font-body text-sm text-[#c8c6c5] leading-relaxed max-w-sm">
              Expertos en alta cilindrada y equipamiento premium para el motociclista exigente. Pasión por la velocidad, compromiso innegociable con la seguridad.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="p-2.5 bg-[#201F1F] border border-[#3A3A3A] text-gray-300 hover:text-[#FFCC00] hover:border-[#FFCC00] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2.5 bg-[#201F1F] border border-[#3A3A3A] text-gray-300 hover:text-[#FFCC00] hover:border-[#FFCC00] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2.5 bg-[#201F1F] border border-[#3A3A3A] text-gray-300 hover:text-[#FFCC00] hover:border-[#FFCC00] transition-colors">
                <MessageSquare className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <div className="font-display text-xs font-bold tracking-[0.15em] text-white uppercase border-b border-[#3A3A3A] pb-2">
              CONTACTO & UBICACIÓN
            </div>
            <ul className="space-y-2.5 font-body text-sm text-[#c8c6c5]">
              <li className="flex items-center gap-2 hover:text-white transition-colors">
                <ChevronRight className="w-4 h-4 text-[#FFCC00]" /> Ubicación: Calchín, Córdoba
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors">
                <ChevronRight className="w-4 h-4 text-[#FFCC00]" /> Contacto: +54 9 351 6855691
              </li>
              <li className="flex items-center gap-2 hover:text-white transition-colors">
                <ChevronRight className="w-4 h-4 text-[#FFCC00]" /> Horarios: Lun a Vie 09:00 - 18:00
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <div className="font-display text-xs font-bold tracking-[0.15em] text-white uppercase border-b border-[#3A3A3A] pb-2">
              REDES SOCIALES
            </div>
            <ul className="space-y-2.5 font-body text-sm">
              <li>
                <a href="#" className="text-[#c8c6c5] hover:text-[#FFCC00] transition-colors font-semibold flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-[#FFCC00]" /> Instagram Oficial
                </a>
              </li>
              <li>
                <a href="#" className="text-[#c8c6c5] hover:text-[#FFCC00] transition-colors font-semibold flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-[#FFCC00]" /> Facebook Comunidad
                </a>
              </li>
              <li>
                <a href="#" className="text-[#c8c6c5] hover:text-[#FFCC00] transition-colors font-semibold flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-[#FFCC00]" /> WhatsApp Asesoría
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="bg-[#0e0e0e] border-t border-[#3A3A3A] py-6">
          <div className="max-w-[1280px] mx-auto px-6 text-center font-body text-xs text-gray-500 uppercase tracking-widest">
            © {new Date().getFullYear()} Malanca Motos. Calchín - Córdoba. Ingeniería de alta competición.
          </div>
        </div>
      </footer>

      {/* Slide-out Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div 
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-[#181818] border-l-2 border-[#FFCC00] flex flex-col justify-between shadow-2xl animate-slide-left">
              
              {/* Drawer Header */}
              <div className="p-6 bg-[#0F0F0F] border-b border-[#3A3A3A] flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <ShoppingCart className="w-6 h-6 text-[#FFCC00]" />
                  <h3 className="font-display text-xl font-bold uppercase tracking-wider text-white">
                    Carrito de Compra ({totalCartCount})
                  </h3>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 text-gray-400 hover:text-white bg-[#201F1F] border border-[#3A3A3A]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Body / Items */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 divide-y divide-[#2a2a2a]">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center text-gray-500 space-y-3">
                    <ShoppingCart className="w-16 h-16 stroke-1 text-[#3A3A3A]" />
                    <p className="font-display text-base uppercase font-bold tracking-widest">Tu carrito está vacío</p>
                    <button 
                      onClick={() => { setIsCartOpen(false); scrollToCatalog('TODOS'); }}
                      className="font-display text-xs uppercase bg-[#FFCC00] text-black px-6 py-2.5 font-bold hover:bg-white transition-colors cursor-pointer"
                    >
                      Explorar Productos
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.product.id} className="pt-4 first:pt-0 flex gap-4 items-center">
                      <img 
                        src={item.product.image} 
                        alt={item.product.name}
                        className="w-20 h-20 object-cover bg-[#0F0F0F] border border-[#3A3A3A] shrink-0" 
                      />
                      
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] text-[#FFCC00] font-display font-bold tracking-widest uppercase">
                          {item.product.brand}
                        </p>
                        <h4 className="font-display font-bold text-sm text-white truncate">
                          {item.product.name}
                        </h4>
                        <p className="text-xs font-display font-bold text-gray-300 mt-1">
                          ${(item.product.price * item.quantity).toLocaleString('es-AR')}
                        </p>

                        {/* Qty Controls */}
                        <div className="flex items-center gap-3 mt-2">
                          <div className="flex items-center border border-[#3A3A3A] bg-[#0F0F0F]">
                            <button 
                              onClick={() => handleUpdateQuantity(item.product.id, -1)}
                              className="px-2 py-1 text-gray-400 hover:text-white hover:bg-[#2a2a2a]"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3 font-display text-xs font-bold text-white">
                              {item.quantity}
                            </span>
                            <button 
                              onClick={() => handleUpdateQuantity(item.product.id, 1)}
                              className="px-2 py-1 text-gray-400 hover:text-white hover:bg-[#2a2a2a]"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button 
                            onClick={() => handleRemoveItem(item.product.id)}
                            className="text-gray-500 hover:text-[#E42313] transition-colors p-1"
                            title="Eliminar"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Drawer Footer / Checkout */}
              {cart.length > 0 && (
                <div className="p-6 bg-[#0F0F0F] border-t border-[#3A3A3A] space-y-4">
                  <div className="space-y-1.5 font-display text-sm">
                    <div className="flex justify-between text-gray-400">
                      <span>Retiro en Showroom Calchín</span>
                      <span className="text-[#FFCC00]">GRATIS</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold text-white border-t border-[#2a2a2a] pt-2">
                      <span className="uppercase tracking-widest">Total Contado:</span>
                      <span className="text-[#FFCC00]">${totalCartValue.toLocaleString('es-AR')}</span>
                    </div>
                  </div>

                  <a
                    href={`https://wa.me/5493516855691?text=${encodeURIComponent(
                      `Hola Malanca Motos! Quiero encargar los siguientes productos:\n` +
                      cart.map(i => `- ${i.quantity}x ${i.product.name} ($${(i.product.price * i.quantity).toLocaleString('es-AR')})`).join('\n') +
                      `\nTotal estimado: $${totalCartValue.toLocaleString('es-AR')}`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full bg-[#FFCC00] text-black font-display text-sm font-bold tracking-widest py-4 uppercase flex items-center justify-center gap-2 hover:bg-white transition-colors cursor-pointer shadow-xl"
                  >
                    Encargar por WhatsApp <ChevronRight className="w-4 h-4" />
                  </a>

                  <button 
                    onClick={() => setCart([])}
                    className="w-full text-center text-xs text-gray-500 hover:text-gray-300 underline uppercase tracking-wider font-display py-1 cursor-pointer"
                  >
                    Vaciar carrito
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-[#201F1F] border-2 border-[#FFCC00] max-w-3xl w-full overflow-hidden shadow-2xl relative animate-scale-up">
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-10 bg-black/60 p-2 text-white hover:text-[#FFCC00] border border-[#3A3A3A]"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="h-80 md:h-full bg-[#141414] relative">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-4 left-4 bg-black/80 px-3 py-1 font-display text-xs font-bold text-[#FFCC00] border border-[#FFCC00] uppercase">
                  {selectedProduct.brand}
                </span>
              </div>

              <div className="p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <span className="text-xs text-gray-400 font-display tracking-widest uppercase">
                    CATALOGO {selectedProduct.category} / {selectedProduct.subCategory}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white uppercase italic">
                    {selectedProduct.name}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {selectedProduct.description}
                  </p>

                  {/* Specs Pill */}
                  {selectedProduct.specs && (
                    <div className="bg-[#141414] border border-[#3A3A3A] p-4 space-y-2 mt-4 font-display text-xs">
                      <div className="text-[#FFCC00] font-bold uppercase tracking-wider mb-1 flex items-center gap-1.5">
                        <Info className="w-3.5 h-3.5" /> Especificaciones Técnicas
                      </div>
                      {Object.entries(selectedProduct.specs).map(([key, val]) => (
                        <div key={key} className="flex justify-between border-b border-[#2a2a2a] pb-1 last:border-0">
                          <span className="text-gray-400 capitalize">{key}:</span>
                          <span className="text-white font-bold">{val}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-4 border-t border-[#3A3A3A] pt-4">
                  <div className="flex justify-between items-baseline">
                    <span className="text-xs text-gray-400 uppercase font-display">Precio Oficial</span>
                    <span className="font-display text-3xl font-extrabold text-[#FFCC00]">
                      {selectedProduct.formattedPrice}
                    </span>
                  </div>

                  <div className="flex gap-3">
                    <button 
                      onClick={() => {
                        handleAddToCart(selectedProduct);
                        setSelectedProduct(null);
                        setIsCartOpen(true);
                      }}
                      className="flex-1 bg-[#FFCC00] text-black font-display text-sm font-bold tracking-widest py-4 uppercase hover:bg-white transition-colors cursor-pointer text-center"
                    >
                      Sumar al Pedido
                    </button>
                    <a
                      href={`https://wa.me/5493516855691?text=${encodeURIComponent(`Hola Malanca Motos, estoy interesado en: ${selectedProduct.name} (${selectedProduct.formattedPrice})`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-4 bg-[#3A3A3A] text-white hover:bg-[#25D366] transition-colors flex items-center justify-center"
                      title="Consultar por WhatsApp"
                    >
                      <PhoneCall className="w-5 h-5" />
                    </a>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
