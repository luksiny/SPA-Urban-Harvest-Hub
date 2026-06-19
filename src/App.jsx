import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Outlet, useLocation, useSearchParams, useNavigate } from 'react-router-dom';
import { useAppContext } from './context/AppContext';
import { Sprout, Search, Heart, ShoppingCart, User, Menu, ChevronDown, LogOut, Settings, Bell, LayoutDashboard, Calendar as CalendarIcon, Package, Users, Shield, Leaf, Globe, MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AppProvider } from './context/AppContext';
import Home from './pages/Home';
import Details from './pages/Details';
import Category from './pages/Category';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Workshops from './pages/Workshops';
import Events from './pages/Events';
import UserDashboard from './pages/user/Dashboard';
import AdminDashboard from './pages/admin/Dashboard';
import LanguageSelector from './components/LanguageSelector';
import BottomNav from './components/BottomNav';

// Mock Auth Context (Simplified for Demo)
const useAuth = () => {
    // Roles: 'guest', 'user', 'admin'
    const [role, setRole] = useState('guest');
    const login = (r) => setRole(r);
    const logout = () => setRole('guest');
    return { role, login, logout };
};

// Layout component
function Layout({ auth }) {
    const [searchTerm, setSearchTerm] = useState('');
    const { t } = useTranslation();
    const { cart } = useAppContext();
    const [activeSection, setActiveSection] = useState('');
    const location = useLocation();
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const isSearchPage = location.pathname === '/search';
    const searchTermFromUrl = isSearchPage ? (searchParams.get('q') ?? '') : '';
    const effectiveSearchTerm = isSearchPage ? searchTermFromUrl : searchTerm;

    const handleSearchChange = useCallback((value) => {
        setSearchTerm(value);
        if (isSearchPage && value.trim() === '') {
            navigate('/');
        } else if (isSearchPage) {
            setSearchParams(value ? { q: value } : {}, { replace: true });
        }
    }, [isSearchPage, navigate, setSearchParams]);

    const handleSearchSubmit = useCallback((e) => {
        e?.preventDefault();
        const q = (e?.target?.querySelector?.('input[type="search"]')?.value ?? searchTerm ?? '').trim();
        if (q) {
            setSearchTerm(q);
            navigate(`/search?q=${encodeURIComponent(q)}`);
        }
    }, [searchTerm, navigate]);

    // ScrollSpy Logic (Only active on Home) – observe only nav targets so Home and About update correctly
    useEffect(() => {
        if (location.pathname !== '/' && location.pathname !== '/search') return;
        setActiveSection('home');
        const observerOptions = { root: null, rootMargin: '-120px 0px -50% 0px', threshold: 0 };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) setActiveSection(entry.target.id);
            });
        }, observerOptions);
        const navIds = ['home', 'new-arrivals', 'workshops', 'events', 'about'];
        const sections = navIds
            .map((id) => document.getElementById(id))
            .filter(Boolean);
        sections.forEach((section) => observer.observe(section));
        return () => sections.forEach((section) => observer.unobserve(section));
    }, [location.pathname]);

    const navLinkClass = (sectionId) =>
        `hover:text-white transition-all duration-300 relative px-1 py-1 ${activeSection === sectionId ? 'text-white font-bold after:content-[""] after:absolute after:left-0 after:bottom-0 after:w-full after:h-0.5 after:bg-white' : ''}`;

    return (
        <div className="min-h-screen flex flex-col bg-white">
            {/* Skip to main content - visible on focus for keyboard users */}
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-6 focus:py-3 focus:bg-white focus:text-eco-green-800 focus:font-bold focus:rounded-xl focus:ring-2 focus:ring-eco-green-500 focus:ring-offset-2 focus:outline-none"
            >
                {t('skip_to_main')}
            </a>
            {/* Top Navigation Bar */}
            <header className="sticky top-0 z-50 bg-eco-green-700 shadow-lg border-b border-eco-green-800" role="banner">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between gap-6">
                        {/* Logo */}
                        <Link to="/" className="flex items-center space-x-2 flex-shrink-0 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-eco-green-700 focus:outline-none rounded" aria-label="Urban Harvest Hub Home">
                            <div className="bg-white p-1 rounded-full" aria-hidden="true">
                                <Sprout className="h-8 w-8 text-eco-green-700" aria-hidden="true" />
                            </div>
                            <span className="text-3xl font-bold tracking-tight text-white">{t('app_title')}</span>
                        </Link>

                        {/* Search Bar (Hidden on Mobile) */}
                        <form className="flex-grow max-w-xl relative hidden md:block" role="search" onSubmit={handleSearchSubmit} aria-label="Search products and events">
                            <div className="relative">
                                <label htmlFor="main-search" className="sr-only">Search products and services</label>
                                <input
                                    id="main-search"
                                    type="search"
                                    className="w-full pl-6 pr-14 py-2.5 rounded-full border-2 border-transparent focus:border-white focus:outline-none focus:ring-2 focus:ring-white/50 text-gray-800 bg-white placeholder-gray-500 shadow-md"
                                    placeholder={t('search_placeholder')}
                                    value={effectiveSearchTerm}
                                    onChange={(e) => { setSearchTerm(e.target.value); if (isSearchPage) handleSearchChange(e.target.value); }}
                                    aria-label="Search products, workshops, and events"
                                />
                                <button
                                    type="submit"
                                    className="absolute right-1 top-1 h-[calc(100%-8px)] px-4 text-white bg-eco-green-800 hover:bg-eco-green-900 rounded-r-full flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-eco-green-700"
                                    aria-label="Submit search"
                                >
                                    <Search className="h-5 w-5" aria-hidden="true" />
                                </button>
                            </div>
                        </form>

                        {/* Right Icons & Language */}
                        <div className="flex items-center space-x-4 text-white">
                            <Link
                                to="/cart"
                                className="relative p-2 rounded-full hover:bg-eco-green-600 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-eco-green-700 focus:outline-none"
                                aria-label={`Cart, ${cart.length} items`}
                            >
                                <ShoppingCart className="h-6 w-6" aria-hidden />
                                {cart.length > 0 && (
                                    <span className="absolute -top-0.5 -right-0.5 min-w-[1.25rem] h-5 px-1 flex items-center justify-center bg-white text-eco-green-800 text-xs font-bold rounded-full" aria-hidden>
                                        {cart.length > 99 ? '99+' : cart.length}
                                    </span>
                                )}
                            </Link>
                            <LanguageSelector />

                            {/* Auth State Switcher (Demo Only) */}
                            <div className="hidden lg:flex bg-white/20 rounded-full px-2 py-1 text-xs space-x-2">
                                <button onClick={() => auth.login('guest')} className={`px-2 py-1 rounded-full ${auth.role === 'guest' ? 'bg-white text-eco-green-900' : 'text-white'}`}>{t('guest')}</button>
                                <button onClick={() => auth.login('user')} className={`px-2 py-1 rounded-full ${auth.role === 'user' ? 'bg-white text-eco-green-900' : 'text-white'}`}>{t('user')}</button>
                                <button onClick={() => auth.login('admin')} className={`px-2 py-1 rounded-full ${auth.role === 'admin' ? 'bg-white text-eco-green-900' : 'text-white'}`}>{t('admin')}</button>
                            </div>

                            {/* User Menu */}
                            {auth.role === 'guest' ? (
                                <button onClick={() => auth.login('user')} className="flex items-center space-x-1 hover:bg-eco-green-600 px-4 py-2 rounded-full font-bold focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-eco-green-700 focus:outline-none">
                                    <User className="h-5 w-5" /> <span className="hidden lg:inline">{t('sign_in')}</span>
                                </button>
                            ) : (
                                <div className="relative">
                                    <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="flex items-center space-x-2 hover:bg-eco-green-600 px-3 py-2 rounded-full focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-eco-green-700 focus:outline-none"
                                        aria-expanded={isProfileOpen}
                                        aria-haspopup="true"
                                        aria-controls="profile-menu"
                                        id="profile-menu-button">
                                        <div className="bg-eco-green-200 text-eco-green-800 rounded-full p-1"><User className="h-5 w-5" /></div>
                                        <span className="font-bold hidden md:inline">{auth.role === 'admin' ? t('admin') : t('my_account')}</span>
                                        <ChevronDown className="h-4 w-4" />
                                    </button>

                                    {isProfileOpen && (
                                        <div id="profile-menu" role="menu" aria-labelledby="profile-menu-button" className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-2xl py-2 text-gray-800 border border-gray-100 z-50">
                                            {auth.role === 'user' && (
                                                <>
                                                    <div className="px-4 py-3 border-b border-gray-100 mb-2">
                                                        <p className="font-bold">User1</p>
                                                        <p className="text-sm text-gray-500">Community Member</p>
                                                    </div>
                                                    <Link to="/dashboard" className="flex items-center px-4 py-2 hover:bg-gray-50"><LayoutDashboard className="h-4 w-4 mr-3" /> {t('my_dashboard')}</Link>
                                                    <Link to="/bookings" className="flex items-center px-4 py-2 hover:bg-gray-50"><CalendarIcon className="h-4 w-4 mr-3" /> {t('my_bookings')}</Link>
                                                    <Link to="/settings" className="flex items-center px-4 py-2 hover:bg-gray-50"><Settings className="h-4 w-4 mr-3" /> {t('settings')}</Link>
                                                </>
                                            )}
                                            {auth.role === 'admin' && (
                                                <>
                                                    <div className="px-4 py-3 border-b border-gray-100 mb-2 bg-purple-50">
                                                        <p className="font-bold text-purple-900">{t('admin_control')}</p>
                                                    </div>
                                                    <Link to="/admin" className="flex items-center px-4 py-2 hover:bg-gray-50"><LayoutDashboard className="h-4 w-4 mr-3" /> {t('admin_dashboard')}</Link>
                                                    <Link to="/admin/workshops" className="flex items-center px-4 py-2 hover:bg-gray-50"><Sprout className="h-4 w-4 mr-3" /> {t('manage_workshops')}</Link>
                                                    <Link to="/admin/users" className="flex items-center px-4 py-2 hover:bg-gray-50"><Users className="h-4 w-4 mr-3" /> {t('manage_users')}</Link>
                                                    <Link to="/admin/moderation" className="flex items-center px-4 py-2 hover:bg-gray-50"><Shield className="h-4 w-4 mr-3" /> {t('moderation')}</Link>
                                                </>
                                            )}
                                            <div className="border-t border-gray-100 mt-2 pt-2">
                                                <button onClick={() => auth.logout()} className="flex items-center w-full px-4 py-2 text-red-600 hover:bg-red-50 text-left"><LogOut className="h-4 w-4 mr-3" /> {t('logout')}</button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Mobile Search (Visible only on small screens) */}
                    <form className="mt-4 md:hidden relative" role="search" onSubmit={handleSearchSubmit} aria-label="Search products and events">
                        <label htmlFor="mobile-search" className="sr-only">Search products and services</label>
                        <input
                            id="mobile-search"
                            type="search"
                            className="w-full pl-4 pr-10 py-3 rounded-full border border-transparent bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-eco-green-500"
                            placeholder={t('search_placeholder')}
                            value={effectiveSearchTerm}
                            onChange={(e) => { setSearchTerm(e.target.value); if (isSearchPage) handleSearchChange(e.target.value); }}
                            aria-label="Search products, workshops, and events"
                        />
                        <button type="submit" className="absolute right-3 top-3 p-1 text-gray-400 hover:text-eco-green-700 focus:outline-none focus:ring-2 focus:ring-eco-green-500 rounded" aria-label="Submit search">
                            <Search className="h-6 w-6" aria-hidden="true" />
                        </button>
                    </form>

                    {/* Secondary Navigation (Desktop) */}
                    <nav className="mt-4 hidden md:block border-t border-eco-green-600 pt-4" role="navigation" aria-label="Main navigation">
                        <ul className="flex items-center justify-center space-x-8 text-md font-bold text-eco-green-100" role="list">
                            <li role="listitem"><a href="/#home" onClick={() => window.scrollTo(0, 0)} className={navLinkClass('home')} aria-label={t('nav_home')}>{t('nav_home')}</a></li>
                            <li role="listitem"><a href="/#new-arrivals" className={navLinkClass('new-arrivals')} aria-label={t('nav_eco_products')}>{t('nav_eco_products')}</a></li>
                            <li role="listitem"><a href="/#workshops" className={navLinkClass('workshops')} aria-label={t('nav_workshops')}>{t('nav_workshops')}</a></li>
                            <li role="listitem"><a href="/#events" className={navLinkClass('events')} aria-label={t('nav_events')}>{t('nav_events')}</a></li>
                            <li role="listitem"><a href="/#about" className={navLinkClass('about')} aria-label={t('nav_about_us')}>{t('nav_about_us')}</a></li>
                        </ul>
                    </nav>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-grow container mx-auto px-4 py-8 mb-16 md:mb-0" id="main-content">
                <Outlet context={[effectiveSearchTerm, handleSearchChange]} />
            </main>

            {/* Footer - compact */}
            <footer className="bg-eco-green-900 text-white py-6 pb-16 md:pb-6" id="about">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="grid md:grid-cols-2 gap-6 mb-6 border-b border-eco-green-800 pb-6 items-start">
                        <div className="text-center md:text-left">
                            <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                                <span className="bg-white p-1 rounded-full"><Sprout className="h-4 w-4 text-eco-green-900" aria-hidden /></span>
                                <span className="font-bold text-lg tracking-tight">{t('app_title')}</span>
                            </div>
                            <h3 className="text-lg font-bold text-eco-green-300 mb-2">{t('our_story')}</h3>
                            <p className="text-eco-green-100 text-sm leading-relaxed max-w-md mx-auto md:mx-0">
                                {t('story_paragraph')}
                            </p>
                        </div>
                        <div className="text-center md:text-left">
                            <h3 className="text-lg font-bold text-eco-green-300 mb-3">{t('our_mission')}</h3>
                            <div className="grid gap-3 max-w-md mx-auto md:mx-0">
                                <div className="flex gap-3 items-start">
                                    <div className="bg-eco-green-800 p-2 rounded-lg flex-shrink-0">
                                        <Leaf className="h-4 w-4 text-eco-green-300" aria-hidden />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white text-sm mb-0.5">{t('sustainable_living')}</h4>
                                        <p className="text-xs text-eco-green-200 leading-relaxed">{t('sustainable_living_desc')}</p>
                                    </div>
                                </div>
                                <div className="flex gap-3 items-start">
                                    <div className="bg-eco-green-800 p-2 rounded-lg flex-shrink-0">
                                        <Users className="h-4 w-4 text-eco-green-300" aria-hidden />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white text-sm mb-0.5">{t('community_building')}</h4>
                                        <p className="text-xs text-eco-green-200 leading-relaxed">{t('community_building_desc')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-5 text-sm justify-items-center md:justify-items-start">
                        <div className="text-center md:text-left">
                            <h4 className="font-bold mb-2 text-eco-green-300">{t('quick_links')}</h4>
                            <ul className="space-y-1 text-eco-green-100 text-xs">
                                <li><a href="/#home" className="hover:text-white transition-colors">{t('nav_home')}</a></li>
                                <li><a href="/#new-arrivals" className="hover:text-white transition-colors">{t('nav_eco_products')}</a></li>
                                <li><a href="/#workshops" className="hover:text-white transition-colors">{t('nav_workshops')}</a></li>
                                <li><a href="/#events" className="hover:text-white transition-colors">{t('nav_events')}</a></li>
                            </ul>
                        </div>
                        <div className="text-center md:text-left">
                            <h4 className="font-bold mb-2 text-eco-green-300">{t('legal')}</h4>
                            <ul className="space-y-1 text-eco-green-100 text-xs">
                                <li><a href="#" className="hover:text-white transition-colors">{t('privacy_policy')}</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">{t('terms_of_service')}</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">{t('cookie_policy')}</a></li>
                            </ul>
                        </div>
                        <div className="text-center md:text-left">
                            <h4 className="font-bold mb-2 text-eco-green-300">{t('support')}</h4>
                            <ul className="space-y-1 text-eco-green-100 text-xs">
                                <li><a href="#" className="hover:text-white transition-colors">{t('help_center')}</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">{t('return_policy')}</a></li>
                            </ul>
                        </div>
                        <div className="text-center md:text-left">
                            <h4 className="font-bold mb-2 text-eco-green-300">{t('connect')}</h4>
                            <div className="flex justify-center md:justify-start space-x-2 mb-2">
                                <a href="#" className="bg-eco-green-800 p-1.5 rounded hover:bg-white hover:text-eco-green-900 transition-all" aria-label="Website"><Globe className="h-4 w-4" aria-hidden /></a>
                                <a href="#" className="bg-eco-green-800 p-1.5 rounded hover:bg-white hover:text-eco-green-900 transition-all" aria-label="Message"><MessageCircle className="h-4 w-4" aria-hidden /></a>
                            </div>
                            <p className="text-xs text-eco-green-200">hello@urbanharvesthub.com</p>
                        </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-eco-green-800 text-center text-eco-green-400 text-xs">
                        © {new Date().getFullYear()} {t('app_title')}. {t('all_rights_reserved')}
                    </div>
                </div>
            </footer>

            {/* PWA Bottom Navigation (Mobile Only) */}
            <BottomNav />
        </div>
    );
}

function App() {
    const auth = useAuth();
    const { i18n } = useTranslation();

    return (
        <AppProvider>
            <Router key={i18n.language || 'en'}>
                <Routes>
                    <Route element={<Layout auth={auth} />}>
                        <Route path="/" element={<Home />} />
                        <Route path="/search" element={<Home />} />
                        <Route path="/products/:id" element={<Details />} />
                        <Route path="/category/:categoryName?" element={<Category />} />
                        <Route path="/cart" element={<Cart />} />
                        <Route path="/checkout" element={<Checkout />} />

                        {/* User Routes */}
                        <Route path="/dashboard" element={<UserDashboard />} />

                        {/* Admin Routes */}
                        <Route path="/admin" element={<AdminDashboard />} />
                    </Route>
                </Routes>
            </Router>
        </AppProvider>
    );
}

export default App;
