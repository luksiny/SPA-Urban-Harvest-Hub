import React, { createContext, useContext, useState, useEffect } from 'react';
import data from '../data.json';

const AppContext = createContext();

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within AppProvider');
    }
    return context;
};

export const AppProvider = ({ children }) => {
    const [items, setItems] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const CART_STORAGE_KEY = 'uhh_cart';
    const [cart, setCart] = useState(() => {
        try {
            const saved = localStorage.getItem(CART_STORAGE_KEY);
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        try {
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
        } catch (e) {
            console.warn('Could not persist cart', e);
        }
    }, [cart]);

    // Normalize API response to always be an array
    const toItemsArray = (raw) => {
        if (Array.isArray(raw)) return raw;
        if (raw && typeof raw === 'object' && Array.isArray(raw.products)) return raw.products;
        if (raw && typeof raw === 'object' && Array.isArray(raw.items)) return raw.items;
        if (raw && typeof raw === 'object' && Array.isArray(raw.data)) return raw.data;
        return [];
    };

    // Load data from JSON file
    useEffect(() => {
        // Try to fetch from API first, fallback to local data
        fetch('/api/products')
            .then(res => {
                if (!res.ok) throw new Error('Failed to fetch');
                return res.json();
            })
            .then(apiData => setItems(toItemsArray(apiData)))
            .catch(() => {
                // Fallback to local data
                setItems(toItemsArray(data));
            });
    }, []);

    // Get items by category
    const getItemsByCategory = (category) => {
        const list = Array.isArray(items) ? items : [];
        if (!category) return list;
        return list.filter(item => item.category === category);
    };

    // Add to cart (saved temporarily in localStorage)
    const addToCart = (item) => {
        setCart(prev => [...prev, item]);
    };

    // Remove one instance of an item from cart (by index)
    const removeFromCart = (index) => {
        setCart(prev => prev.filter((_, i) => i !== index));
    };

    // Clear entire cart (e.g. after successful payment)
    const clearCart = () => {
        setCart([]);
    };

    // Add booking
    const addBooking = (booking) => {
        setBookings(prev => [...prev, booking]);
    };

    // Get unique categories
    const categories = [...new Set((Array.isArray(items) ? items : []).map(item => item.category))];

    const value = {
        items,
        selectedCategory,
        setSelectedCategory,
        getItemsByCategory,
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        bookings,
        addBooking,
        categories
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};
