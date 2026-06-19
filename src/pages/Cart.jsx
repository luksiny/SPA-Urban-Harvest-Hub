import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAppContext } from '../context/AppContext';
import { ShoppingCart, Trash2, ArrowRight } from 'lucide-react';
import ProductCardImage from '../components/ProductCardImage';

const Cart = () => {
    const { t } = useTranslation();
    const { cart, removeFromCart } = useAppContext();
    const navigate = useNavigate();

    const subtotal = cart.reduce((sum, item) => sum + (Number(item.price) || 0), 0);

    if (cart.length === 0) {
        return (
            <main className="container mx-auto px-4 py-8">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <ShoppingCart className="h-8 w-8 text-eco-green-600" aria-hidden />
                    {t('cart_title')}
                </h1>
                <div className="bg-eco-green-50 border border-eco-green-200 rounded-2xl p-8 text-center">
                    <p className="text-gray-700 text-lg mb-6">{t('cart_empty')}</p>
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 btn-primary"
                    >
                        <ArrowRight className="h-5 w-5 rotate-180" aria-hidden />
                        {t('back_to_shop')}
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="container mx-auto px-4 py-8">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 flex items-center gap-2">
                <ShoppingCart className="h-8 w-8 text-eco-green-600" aria-hidden />
                {t('cart_title')} ({cart.length})
            </h1>

            <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-4">
                    {cart.map((item, index) => (
                        <article
                            key={`${item.id}-${index}`}
                            className="bg-white rounded-2xl border border-gray-100 p-4 flex gap-4 shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                                <ProductCardImage
                                    item={item}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="flex-grow min-w-0">
                                <h2 className="font-bold text-gray-900 truncate">
                                    {t('product_' + item.id + '_name', { defaultValue: item.name })}
                                </h2>
                                <p className="text-eco-green-700 font-semibold mt-1">
                                    ${Number(item.price).toFixed(2)}
                                </p>
                            </div>
                            <div className="flex flex-col items-end justify-between">
                                <button
                                    type="button"
                                    onClick={() => removeFromCart(index)}
                                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors focus-visible:ring-2 focus-visible:ring-eco-green-500 focus-visible:outline-none"
                                    aria-label={`${t('remove')} ${t('product_' + item.id + '_name', { defaultValue: item.name })}`}
                                >
                                    <Trash2 className="h-5 w-5" aria-hidden />
                                </button>
                                <span className="text-sm text-gray-500">{t('quantity')} 1</span>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="lg:col-span-1">
                    <div className="bg-eco-green-50 border border-eco-green-200 rounded-2xl p-6 sticky top-24">
                        <p className="text-gray-700 font-medium flex justify-between text-lg mb-4">
                            <span>{t('subtotal')}</span>
                            <span className="font-bold text-eco-green-800">${subtotal.toFixed(2)}</span>
                        </p>
                        <button
                            type="button"
                            onClick={() => navigate('/checkout')}
                            className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-lg"
                        >
                            {t('proceed_to_checkout')}
                            <ArrowRight className="h-5 w-5" aria-hidden />
                        </button>
                        <Link
                            to="/"
                            className="block text-center text-eco-green-700 font-medium mt-4 hover:underline focus-visible:ring-2 focus-visible:ring-eco-green-500 focus-visible:outline-none rounded"
                        >
                            {t('back_to_shop')}
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default Cart;
