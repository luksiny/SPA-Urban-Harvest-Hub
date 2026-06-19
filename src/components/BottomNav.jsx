import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home, Sprout, Calendar, ShoppingBag, ShoppingCart, User } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const BottomNav = () => {
    const { t } = useTranslation();
    const { cart } = useAppContext();
    const navItems = [
        { icon: Home, labelKey: 'nav_home', path: '/' },
        { icon: Sprout, labelKey: 'nav_workshops', path: '/category/Workshops' },
        { icon: Calendar, labelKey: 'nav_events', path: '/category/Events' },
        { icon: ShoppingBag, labelKey: 'nav_eco_products', path: '/category/Produce' },
        { icon: ShoppingCart, labelKey: 'nav_cart', path: '/cart', badge: cart.length },
        { icon: User, labelKey: 'profile', path: '/dashboard' },
    ];

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2 px-6 md:hidden z-50 pb-safe">
            <div className="flex justify-between items-center">
                {navItems.map((item) => (
                    <NavLink
                        key={item.labelKey}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex flex-col items-center space-y-1 relative ${isActive ? 'text-eco-green-600' : 'text-gray-500 hover:text-gray-900'
                            }`
                        }
                    >
                        <span className="relative inline-block">
                            <item.icon className="h-6 w-6" />
                            {item.badge > 0 && (
                                <span className="absolute -top-1.5 -right-2 min-w-[14px] h-3.5 px-1 flex items-center justify-center bg-eco-green-600 text-white text-[10px] font-bold rounded-full">
                                    {item.badge > 99 ? '99+' : item.badge}
                                </span>
                            )}
                        </span>
                        <span className="text-[10px] font-medium">{t(item.labelKey)}</span>
                    </NavLink>
                ))}
            </div>
        </div>
    );
};

export default BottomNav;
