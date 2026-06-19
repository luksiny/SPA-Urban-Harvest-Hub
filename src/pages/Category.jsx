import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useTranslation } from 'react-i18next';
import ProductCardImage from '../components/ProductCardImage';

const Category = () => {
    const { categoryName } = useParams();
    const { getItemsByCategory, categories } = useAppContext();
    const { t } = useTranslation();
    const decodedCategory = decodeURIComponent(categoryName || '');

    const categoryItems = getItemsByCategory(decodedCategory);

    return (
        <main className="container mx-auto px-4 py-8">
            <div className="mb-8">
                <nav className="text-sm text-gray-500 mb-4" aria-label="Breadcrumb">
                    <ol className="flex items-center space-x-2">
                        <li><Link to="/" className="hover:text-eco-green-700">{t('nav_home')}</Link></li>
                        <li>/</li>
                        <li className="text-gray-900 font-semibold">{decodedCategory ? t('category_' + decodedCategory, { defaultValue: decodedCategory }) : t('all_categories')}</li>
                    </ol>
                </nav>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                    {decodedCategory ? t('category_' + decodedCategory, { defaultValue: decodedCategory }) : t('all_products')}
                </h1>
                <p className="text-gray-600">
                    {categoryItems.length} {t('items_found')}
                </p>
            </div>

            {/* Category Filter */}
            <div className="mb-8 flex flex-wrap gap-3">
                <Link
                    to="/category/All"
                    className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 ${
                        !decodedCategory || decodedCategory === 'All'
                            ? 'bg-gradient-to-r from-eco-green-600 to-eco-green-700 text-white shadow-lg scale-105'
                            : 'bg-white text-gray-700 hover:bg-eco-green-50 hover:text-eco-green-700 border-2 border-gray-200 hover:border-eco-green-300'
                    }`}
                    aria-label={t('all_categories')}
                >
                    {t('filter_all')}
                </Link>
                {categories.map((cat) => (
                    <Link
                        key={cat}
                        to={`/category/${encodeURIComponent(cat)}`}
                        className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 ${
                            decodedCategory === cat
                                ? 'bg-gradient-to-r from-eco-green-600 to-eco-green-700 text-white shadow-lg scale-105'
                                : 'bg-white text-gray-700 hover:bg-eco-green-50 hover:text-eco-green-700 border-2 border-gray-200 hover:border-eco-green-300'
                        }`}
                        aria-label={`Filter by ${t('category_' + cat, { defaultValue: cat })} category`}
                    >
                        {t('category_' + cat, { defaultValue: cat })}
                    </Link>
                ))}
            </div>

            {/* Items Grid */}
            {categoryItems.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categoryItems.map((item, idx) => (
                        <article
                            key={item.id}
                            className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden card-hover card-glow group flex flex-col h-full fade-in"
                            style={{ animationDelay: `${idx * 0.1}s` }}
                        >
                            <Link
                                to={`/products/${item.id}`}
                                className="block"
                                aria-label={`View details for ${t('product_' + item.id + '_name', { defaultValue: item.name })}`}
                            >
                                <div className="relative h-64 flex-shrink-0 overflow-hidden bg-gradient-to-br from-gray-50 to-white border-b border-gray-100">
                                    <div className="absolute inset-0 bg-gradient-to-br from-eco-green-50/0 to-eco-green-100/0 group-hover:from-eco-green-50/50 group-hover:to-eco-green-100/30 transition-all duration-500 z-10"></div>
                                    <ProductCardImage
                                        item={item}
                                        className="w-full h-full object-contain p-6 group-hover:scale-110 transition-transform duration-700 relative z-0"
                                    />
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-bold text-eco-green-700 shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                                        {t('view_details')}
                                    </div>
                                </div>
                                <div className="p-6 flex flex-col flex-grow bg-white">
                                    <h2 className="text-lg font-bold text-gray-900 mb-2 leading-tight group-hover:text-eco-green-700 transition-colors duration-300">
                                        {t('product_' + item.id + '_name', { defaultValue: item.name })}
                                    </h2>
                                    <p className="text-gray-500 mb-4 text-sm line-clamp-2 leading-relaxed">
                                        {t('product_' + item.id + '_description', { defaultValue: item.description })}
                                    </p>
                                    <div className="mt-auto pt-4 border-t border-gray-100">
                                        <div className="flex items-center justify-between">
                                            <span className="text-2xl font-bold gradient-text">
                                                ${item.price.toFixed(2)}
                                            </span>
                                            <div className="w-8 h-8 rounded-full bg-eco-green-100 group-hover:bg-eco-green-200 flex items-center justify-center transition-colors duration-300">
                                                <ArrowRight className="h-4 w-4 text-eco-green-700 group-hover:translate-x-1 transition-transform" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </article>
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 bg-gradient-to-br from-gray-50 to-white rounded-2xl border-2 border-dashed border-gray-200 shadow-inner">
                    <div className="w-24 h-24 mx-auto mb-6 bg-eco-green-100 rounded-full flex items-center justify-center">
                        <svg className="w-12 h-12 text-eco-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                        </svg>
                    </div>
                    <p className="text-xl font-semibold text-gray-700 mb-2">{t('no_items_in_category')}</p>
                    <p className="text-gray-500 mb-6">Try browsing other categories or return to home.</p>
                    <Link
                        to="/"
                        className="btn-primary inline-flex items-center space-x-2"
                    >
                        <span>{t('return_to_home')}</span>
                        <ArrowRight className="h-5 w-5" />
                    </Link>
                </div>
            )}
        </main>
    );
};

export default Category;
