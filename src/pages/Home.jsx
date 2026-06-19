import React, { useState, useEffect } from 'react';
import { Link, useOutletContext, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAppContext } from '../context/AppContext';

import WeatherWidget from '../components/WeatherWidget';
import ProductCardImage from '../components/ProductCardImage';
import Workshops from './Workshops';
import Events from './Events';
import AboutSection from '../components/AboutSection';

function Home() {
    const [searchTerm] = useOutletContext();
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { items: contextItems, getItemsByCategory } = useAppContext();
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    // Normalize API/context response to always be an array
    const toItemsArray = (data) => {
        if (Array.isArray(data)) return data;
        if (data && typeof data === 'object' && Array.isArray(data.products)) return data.products;
        if (data && typeof data === 'object' && Array.isArray(data.items)) return data.items;
        if (data && typeof data === 'object' && Array.isArray(data.data)) return data.data;
        return [];
    };

    useEffect(() => {
        // Use context items if available, otherwise fetch
        if (contextItems && contextItems.length > 0) {
            setItems(toItemsArray(contextItems));
            setLoading(false);
        } else {
            fetch('/api/products')
                .then(res => {
                    if (!res.ok) throw new Error('Failed to fetch');
                    return res.json();
                })
                .then(data => {
                    setItems(toItemsArray(data));
                    setLoading(false);
                })
                .catch(err => {
                    console.error("Failed to fetch products, using fallback/local mode or empty:", err);
                    // Fallback for dev mode without backend running on same port or if fetch fails
                    import('../data.json').then(module => {
                        setItems(toItemsArray(module.default));
                        setLoading(false);
                    });
                });
        }
    }, [contextItems]);

    const safeItems = Array.isArray(items) ? items : [];
    const filteredItems = safeItems.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // "Discover our best of winter 2026" – show Produce first (the 10 fresh items), then other non-workshop/event products
    const produceItems = filteredItems.filter(item => item.category === 'Produce');
    const winterBestItems = produceItems.length > 0
        ? produceItems
        : filteredItems.filter(item => item.category !== 'Workshops' && item.category !== 'Events');

    // Categories aligned with data.json: food (Produce, Seeds), lifestyle (Equipment, Soil), education (Workshops, Events)
    const categories = [
        { name: 'Produce', image: '/images/tomatoes.jpeg' },
        { name: 'Seeds', image: '/images/herbgardening.jpg' },
        { name: 'Equipment', image: '/images/composingbucket.jpg' },
        { name: 'Soil', image: '/images/best-soil.webp' },
        { name: 'Workshops', image: '/images/Bacanygardeningworkshop.webp' },
        { name: 'Events', image: '/images/shramadana_campaign_6.png' },
    ];

    return (
        <div id="home">
            {/* Weather Widget */}
            <WeatherWidget />

            {/* Hero Section - Split Banners */}
            <div id="deals" className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 scroll-mt-32 fade-in">
                {/* Large Banner */}
                <div className="md:col-span-2 bg-gradient-to-br from-eco-green-50 via-eco-green-100 to-eco-green-50 rounded-3xl p-8 md:p-12 flex flex-col justify-center relative overflow-hidden group shadow-xl border border-eco-green-200/50">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent"></div>
                    <div className="relative z-10 max-w-lg">
                        <h1 className="text-4xl md:text-6xl font-display text-eco-green-900 mb-6 leading-tight drop-shadow-sm">
                            {t('hero_title')}
                        </h1>
                        <button className="btn-primary flex items-center space-x-2 w-max group/btn">
                            <span>{t('hero_button')}</span>
                            <ArrowRight className="h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                    </div>
                    {/* Background Image Effect */}
                    <div className="absolute right-0 top-0 h-full w-1/2 overflow-hidden rounded-r-3xl">
                        <img
                            src="/images/herbgardening.jpg"
                            alt="Gardening"
                            className="h-full w-full object-cover opacity-15 group-hover:opacity-20 transition-opacity duration-500 scale-110 group-hover:scale-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-l from-eco-green-100/80 to-transparent"></div>
                    </div>
                    {/* Decorative Elements */}
                    <div className="absolute top-4 right-4 w-32 h-32 bg-eco-green-200/20 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-4 left-4 w-24 h-24 bg-eco-green-300/20 rounded-full blur-2xl"></div>
                </div>

                {/* Small Banner */}
                <div className="bg-gradient-to-br from-orange-50 via-orange-100 to-amber-50 rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden group shadow-xl border border-orange-200/50">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent"></div>
                    <div className="relative z-10">
                        <h2 className="text-2xl md:text-3xl font-display text-gray-900 mb-4 drop-shadow-sm">
                            {t('secondary_banner_title')}
                        </h2>
                        <button className="text-sm font-bold text-orange-700 hover:text-orange-800 underline decoration-2 underline-offset-4 transition-colors w-max group/btn">
                            {t('shop_now')}
                            <ArrowRight className="h-4 w-4 inline-block ml-1 group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                    </div>
                    <div className="relative z-10 mt-4">
                        <img
                            src="/images/Selfwateringplants.avif"
                            alt="Planter"
                            className="w-48 h-48 object-contain translate-x-8 translate-y-8 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 drop-shadow-lg"
                        />
                    </div>
                    {/* Decorative Elements */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-orange-200/30 rounded-full blur-2xl"></div>
                </div>
            </div>

            {/* Featured Interests (Categories) */}
            <section id="categories" className="mb-16 scroll-mt-32 fade-in" aria-labelledby="categories-heading">
                <h3 id="categories-heading" className="text-2xl md:text-3xl font-display font-bold text-gray-900 mb-8 gradient-text">{t('featured_interests')}</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6" role="list">
                    {categories.map((cat, idx) => (
                        <Link
                            key={idx}
                            to={`/category/${encodeURIComponent(cat.name)}`}
                            className="flex flex-col items-center group cursor-pointer fade-in"
                            style={{ animationDelay: `${idx * 0.1}s` }}
                            role="listitem"
                            aria-label={`Browse ${t('category_' + cat.name, { defaultValue: cat.name })} category`}
                        >
                            <div className="w-32 h-32 rounded-2xl overflow-hidden mb-4 shadow-lg group-hover:shadow-2xl transition-all duration-500 relative card-glow border-2 border-white group-hover:border-eco-green-300">
                                <div className="absolute inset-0 bg-gradient-to-br from-eco-green-400/0 to-eco-green-600/0 group-hover:from-eco-green-400/20 group-hover:to-eco-green-600/20 transition-all duration-500 z-10"></div>
                                <img src={cat.image} alt={t('category_' + cat.name, { defaultValue: cat.name })} className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700 relative z-0" loading="lazy" />
                            </div>
                            <span className="font-semibold text-gray-700 group-hover:text-eco-green-700 transition-colors duration-300 text-center">{t('category_' + cat.name, { defaultValue: cat.name })}</span>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Product Grid Header */}
            <div id="new-arrivals" className="flex items-center justify-between mb-8 scroll-mt-32">
                <h2 className="text-2xl font-bold text-gray-900">
                    {searchTerm.trim() ? (
                        <>{t('search_results_for')} &ldquo;{searchTerm.trim()}&rdquo; ({winterBestItems.length})</>
                    ) : (
                        t('winter_best')
                    )}
                </h2>
            </div>

            {/* Product Grid - Discover our best of winter 2026 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-10" role="list" aria-label="Product listings">
                {winterBestItems.map((item, idx) => (
                    <article
                        key={item.id}
                        className="bg-white rounded-2xl shadow-md hover:shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 group flex flex-col h-full"
                        style={{ animationDelay: `${idx * 0.05}s` }}
                        role="listitem"
                    >
                        <Link to={`/products/${item.id}`} className="block h-full flex flex-col" aria-label={`View details for ${t('product_' + item.id + '_name', { defaultValue: item.name })}`}>
                            {/* Image inside the card - uses ProductCardImage: shows image or empty box if missing/fails */}
                            <div className="relative h-56 sm:h-64 flex-shrink-0 overflow-hidden bg-gray-100 border-b border-gray-100">
                                <ProductCardImage
                                    item={item}
                                    className="block w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-semibold text-eco-green-700 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-20">
                                    {t('view_details')}
                                </div>
                            </div>
                            <div className="p-5 sm:p-6 flex flex-col flex-grow bg-white">
                                <h3 className="text-lg font-bold text-gray-900 mb-1.5 leading-tight group-hover:text-eco-green-700 transition-colors">
                                    {t('product_' + item.id + '_name', { defaultValue: item.name })}
                                </h3>
                                <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed mb-4 flex-grow">
                                    {t('product_' + item.id + '_description', { defaultValue: item.description })}
                                </p>
                                <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                                    <span className="text-xl sm:text-2xl font-bold text-eco-green-700" aria-label={`Price: $${item.price.toFixed(2)}`}>
                                        ${item.price.toFixed(2)}
                                    </span>
                                    <div className="w-10 h-10 rounded-full bg-eco-green-500 text-white flex items-center justify-center flex-shrink-0 group-hover:bg-eco-green-600 transition-colors shadow-sm">
                                        <ArrowRight className="h-5 w-5" aria-hidden />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </article>
                ))}
            </div>

            {/* Workshops Section */}
            <section id="workshops" className="mt-8 pt-8 border-t border-gray-100 scroll-mt-24">
                <Workshops />
            </section>

            {/* Events Section */}
            <section id="events" className="mt-8 pt-8 border-t border-gray-100 scroll-mt-24">
                <Events />
            </section>



            {filteredItems.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-lg text-gray-500">{t('no_products_match')}</p>
                </div>
            )}
        </div>
    );
}

export default Home;
