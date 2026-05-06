// ==================== LAYOUT - Sénégal ====================
import { Menu, X, Home, Search, UserPlus, LayoutDashboard } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useState } from 'react';

export function Navbar() {
  const { currentPage, setCurrentPage } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { page: 'home' as const, label: 'Accueil', icon: Home },
    { page: 'browse' as const, label: 'Prestataires', icon: Search },
    { page: 'register' as const, label: 'Devenir Prestataire', icon: UserPlus },
    { page: 'dashboard' as const, label: 'Tableau de Bord', icon: LayoutDashboard },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-green-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button onClick={() => setCurrentPage('home')} className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-lg group-hover:scale-110 transition-transform overflow-hidden" style={{ background: 'linear-gradient(135deg, #00853f, #fdef42 50%, #e31b23)' }}>
              S
            </div>
            <span className="text-xl font-black text-gray-900">
              Servi<span className="text-green-600">Pro</span>
              <span className="text-xs ml-1">🇸🇳</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map(item => (
              <button
                key={item.page}
                onClick={() => setCurrentPage(item.page)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  currentPage === item.page
                    ? 'text-white shadow-lg'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
                style={currentPage === item.page ? { backgroundColor: '#00853f', boxShadow: '0 10px 15px -3px rgba(0,133,63,0.3)' } : {}}
              >
                <item.icon size={16} />
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="md:hidden pb-4 animate-slide-down">
            {navItems.map(item => (
              <button
                key={item.page}
                onClick={() => { setCurrentPage(item.page); setMobileOpen(false); }}
                className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  currentPage === item.page
                    ? 'bg-green-600 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}

// ==================== FOOTER - Sénégal ====================
export function Footer() {
  const { setCurrentPage } = useApp();

  return (
    <footer className="text-white" style={{ background: '#0f172a' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-lg overflow-hidden" style={{ background: 'linear-gradient(135deg, #00853f, #fdef42 50%, #e31b23)' }}>
                S
              </div>
              <span className="text-xl font-black">
                Servi<span className="text-green-400">Pro</span>
                <span className="text-sm ml-1">🇸🇳</span>
              </span>
            </div>
            <p className="text-gray-400 max-w-sm mb-4">
              La plateforme locale qui connecte rapidement clients et prestataires fiables au Sénégal. Trouvez le professionnel idéal à Dakar, Thiès, Saint-Louis et contactez-le directement via WhatsApp.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-green-600 transition-colors">
                <span className="text-lg">📘</span>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-green-600 transition-colors">
                <span className="text-lg">📸</span>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-green-600 transition-colors">
                <span className="text-lg">🐦</span>
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li><button onClick={() => setCurrentPage('home')} className="text-gray-400 hover:text-white transition-colors">Accueil</button></li>
              <li><button onClick={() => setCurrentPage('browse')} className="text-gray-400 hover:text-white transition-colors">Prestataires</button></li>
              <li><button onClick={() => setCurrentPage('register')} className="text-gray-400 hover:text-white transition-colors">Devenir Prestataire</button></li>
              <li><button onClick={() => setCurrentPage('dashboard')} className="text-gray-400 hover:text-white transition-colors">Tableau de Bord</button></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-4">Villes</h4>
            <ul className="space-y-2 text-gray-400">
              <li>📍 Dakar</li>
              <li>📍 Thiès</li>
              <li>📍 Saint-Louis</li>
              <li>📍 Mbour / Saly</li>
              <li>📍 Kaolack</li>
              <li>📍 Ziguinchor</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">© 2024 ServiPro Sénégal. Tous droits réservés.</p>
          <p className="text-gray-500 text-sm">Fait avec ❤️ à Dakar, Sénégal 🇸🇳</p>
        </div>
      </div>
    </footer>
  );
}
