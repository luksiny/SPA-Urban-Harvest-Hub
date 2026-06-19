import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAppContext } from '../context/AppContext';
import { CreditCard, CheckCircle, ArrowRight } from 'lucide-react';
import ProductCardImage from '../components/ProductCardImage';

const Checkout = () => {
    const { t } = useTranslation();
    const { cart, clearCart } = useAppContext();
    const navigate = useNavigate();
    const [success, setSuccess] = useState(false);
    const [form, setForm] = useState({
        cardNumber: '',
        expiry: '',
        cvv: '',
        name: ''
    });

    const subtotal = cart.reduce((sum, item) => sum + (Number(item.price) || 0), 0);

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'cardNumber') {
            const v = value.replace(/\D/g, '').slice(0, 16);
            setForm(prev => ({ ...prev, [name]: v }));
        } else if (name === 'expiry') {
            let v = value.replace(/\D/g, '').slice(0, 4);
            if (v.length >= 2) v = v.slice(0, 2) + '/' + v.slice(2);
            setForm(prev => ({ ...prev, [name]: v }));
        } else if (name === 'cvv') {
            setForm(prev => ({ ...prev, [name]: value.replace(/\D/g, '').slice(0, 4) }));
        } else {
            setForm(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        clearCart();
        setSuccess(true);
    };

    if (cart.length === 0 && !success) {
        return (
            <main className="container mx-auto px-4 py-8">
                <p className="text-gray-600 mb-4">{t('cart_empty')}</p>
                <Link to="/" className="text-eco-green-700 font-semibold hover:underline">
                    {t('back_to_shop')}
                </Link>
            </main>
        );
    }

    if (success) {
        return (
            <main className="container mx-auto px-4 py-12 max-w-lg mx-auto text-center">
                <div className="bg-eco-green-50 border border-eco-green-200 rounded-3xl p-8">
                    <CheckCircle className="h-16 w-16 text-eco-green-600 mx-auto mb-4" aria-hidden />
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('payment_success')}</h1>
                    <p className="text-gray-700 mb-6">{t('payment_success_message')}</p>
                    <Link
                        to="/"
                        className="btn-primary inline-flex items-center gap-2"
                    >
                        {t('back_to_shop')}
                        <ArrowRight className="h-5 w-5" aria-hidden />
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="container mx-auto px-4 py-8">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                <CreditCard className="h-8 w-8 text-eco-green-600" aria-hidden />
                {t('checkout_title')}
            </h1>
            <p className="text-gray-600 mb-8">{t('checkout_subtitle')}</p>

            <div className="grid gap-8 lg:grid-cols-2">
                <div>
                    <h2 className="font-bold text-gray-900 mb-4">{t('order_summary')}</h2>
                    <ul className="space-y-3 bg-gray-50 rounded-2xl p-4 max-h-80 overflow-y-auto">
                        {cart.map((item, i) => (
                            <li key={`${item.id}-${i}`} className="flex gap-3 items-center">
                                <div className="w-12 h-12 rounded-lg overflow-hidden bg-white flex-shrink-0">
                                    <ProductCardImage item={item} className="w-full h-full object-cover" />
                                </div>
                                <span className="flex-grow text-sm font-medium truncate">
                                    {t('product_' + item.id + '_name', { defaultValue: item.name })}
                                </span>
                                <span className="text-eco-green-700 font-semibold">${Number(item.price).toFixed(2)}</span>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-4 text-right font-bold text-lg">
                        {t('subtotal')}: <span className="text-eco-green-700">${subtotal.toFixed(2)}</span>
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t('card_number')}</label>
                    <input
                        type="text"
                        name="cardNumber"
                        value={form.cardNumber}
                        onChange={handleChange}
                        placeholder="4242 4242 4242 4242"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-eco-green-500 focus:border-eco-green-500 outline-none mb-4"
                        aria-label={t('card_number')}
                        maxLength={19}
                    />
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">{t('card_expiry')}</label>
                            <input
                                type="text"
                                name="expiry"
                                value={form.expiry}
                                onChange={handleChange}
                                placeholder="MM/YY"
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-eco-green-500 focus:border-eco-green-500 outline-none"
                                aria-label={t('card_expiry')}
                                maxLength={5}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">{t('card_cvv')}</label>
                            <input
                                type="text"
                                name="cvv"
                                value={form.cvv}
                                onChange={handleChange}
                                placeholder="123"
                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-eco-green-500 focus:border-eco-green-500 outline-none"
                                aria-label={t('card_cvv')}
                                maxLength={4}
                            />
                        </div>
                    </div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{t('card_name')}</label>
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-eco-green-500 focus:border-eco-green-500 outline-none mb-6"
                        aria-label={t('card_name')}
                    />
                    <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2 py-4 text-lg">
                        {t('pay_now')}
                        <ArrowRight className="h-5 w-5" aria-hidden />
                    </button>
                </form>
            </div>
        </main>
    );
};

export default Checkout;
