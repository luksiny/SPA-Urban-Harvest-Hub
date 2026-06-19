import React, { useState, useRef, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Star, Calendar, Clock, User, Mail, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAppContext } from '../context/AppContext';
import items from '../data.json';
import ProductCardImage from '../components/ProductCardImage';

function Details() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { t } = useTranslation();
    const { addToCart, addBooking } = useAppContext();
    const [showBookingForm, setShowBookingForm] = useState(false);
    const modalRef = useRef(null);
    const bookButtonRef = useRef(null);
    const [cartMessage, setCartMessage] = useState('');
    const [bookingAnnouncement, setBookingAnnouncement] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        notes: ''
    });
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    // Find the item by ID (convert id from string to number)
    const product = items.find(item => item.id === parseInt(id));

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        } else if (formData.name.trim().length < 2) {
            newErrors.name = 'Name must be at least 2 characters';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^[\d\s\-\+\(\)]+$/.test(formData.phone)) {
            newErrors.phone = 'Please enter a valid phone number';
        }

        if ((product?.category === 'Workshops' || product?.category === 'Events') && !formData.date) {
            newErrors.date = 'Date is required';
        }

        if (product?.category === 'Workshops' && !formData.time) {
            newErrors.time = 'Time is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            const booking = {
                ...formData,
                itemId: product.id,
                itemName: t('product_' + product.id + '_name', { defaultValue: product.name }),
                itemCategory: product.category,
                timestamp: new Date().toISOString()
            };
            addBooking(booking);
            setSubmitted(true);
            setBookingAnnouncement('Booking successful. We will send you a confirmation email shortly.');
            setTimeout(() => {
                setShowBookingForm(false);
                setSubmitted(false);
                setFormData({ name: '', email: '', phone: '', date: '', time: '', notes: '' });
            }, 2000);
            setTimeout(() => setBookingAnnouncement(''), 4000);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleAddToCart = () => {
        if (product) {
            addToCart(product);
            setCartMessage(`${t('product_' + product.id + '_name', { defaultValue: product.name })} added to cart!`);
            setTimeout(() => setCartMessage(''), 3000);
        }
    };

    // Modal: focus trap and return focus on close
    useEffect(() => {
        if (!showBookingForm || !modalRef.current) return;
        const previouslyFocused = document.activeElement;
        const focusable = modalRef.current.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (first) first.focus();

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setShowBookingForm(false);
                if (bookButtonRef.current) bookButtonRef.current.focus();
                return;
            }
            if (e.key !== 'Tab') return;
            if (e.shiftKey) {
                if (document.activeElement === first) {
                    e.preventDefault();
                    last?.focus();
                }
            } else {
                if (document.activeElement === last) {
                    e.preventDefault();
                    first?.focus();
                }
            }
        };
        modalRef.current.addEventListener('keydown', handleKeyDown);
        return () => {
            modalRef.current?.removeEventListener('keydown', handleKeyDown);
            if (bookButtonRef.current && previouslyFocused?.tagName === 'BUTTON') bookButtonRef.current.focus();
        };
    }, [showBookingForm]);

    if (!product) {
        return (
            <main className="text-center py-20" role="main">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">{t('product_not_found')}</h2>
                <Link to="/" className="text-eco-green-600 hover:text-eco-green-800 font-medium">
                    {t('back_to_marketplace')}
                </Link>
            </main>
        );
    }

    const isWorkshopOrEvent = product.category === 'Workshops' || product.category === 'Events';

    return (
        <main className="max-w-6xl mx-auto" role="main">
            {/* Screen reader and visible announcements */}
            <div aria-live="polite" aria-atomic="true" className="sr-only">
                {cartMessage}
            </div>
            <div aria-live="polite" aria-atomic="true" className="sr-only">
                {bookingAnnouncement}
            </div>
            {cartMessage && (
                <div role="status" className="mb-6 py-3 px-4 bg-eco-green-100 text-eco-green-800 rounded-xl border border-eco-green-200 font-medium">
                    {cartMessage}
                </div>
            )}
            <nav aria-label="Breadcrumb">
<button
                                    onClick={() => navigate(-1)}
                                    className="mb-8 flex items-center text-gray-600 hover:text-eco-green-700 transition-colors"
                                    aria-label={t('back_to_marketplace')}
                                >
                                    <ArrowLeft className="h-5 w-5 mr-2" aria-hidden="true" />
                                    {t('back_to_marketplace')}
                                </button>
            </nav>

            <article className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-gray-100 fade-in">
                {/* Image Section */}
                <div className="md:w-1/2 h-96 md:h-auto relative overflow-hidden" role="img" aria-label={`Image of ${t('product_' + product.id + '_name', { defaultValue: product.name })}`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-eco-green-50/50 to-transparent z-10"></div>
                    <ProductCardImage
                        item={product}
                        className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-700"
                    />
                    <div className="absolute top-6 left-6 glass-effect px-5 py-2.5 rounded-full text-sm font-bold text-eco-green-800 shadow-lg backdrop-blur-md border border-white/30">
                        {product.category}
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>

                {/* Info Section */}
                <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-between bg-gradient-to-br from-white to-gray-50">
                    <div>
                        <div className="flex items-center space-x-2 text-yellow-400 mb-6" role="img" aria-label="5 star rating">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className="h-5 w-5 fill-current drop-shadow-sm" aria-hidden="true" />
                            ))}
                            <span className="text-gray-500 text-sm ml-2 font-medium">(12 reviews)</span>
                        </div>

                        <h1 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6 leading-tight gradient-text">
                            {t('product_' + product.id + '_name', { defaultValue: product.name })}
                        </h1>

                        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                            {t('product_' + product.id + '_description', { defaultValue: product.description })}
                        </p>

                        <div className="flex flex-wrap items-center gap-3 mb-8" role="list" aria-label="Product availability and shipping information">
                            <span className="inline-flex items-center bg-gradient-to-r from-eco-green-50 to-eco-green-100 text-eco-green-700 px-4 py-2 rounded-xl text-sm font-semibold border border-eco-green-200 shadow-sm" role="listitem">
                                <span className="w-2 h-2 bg-eco-green-500 rounded-full mr-2 animate-pulse"></span>
                                {t('in_stock')}
                            </span>
                            {product.category !== 'Workshops' && product.category !== 'Events' && (
                                <span className="inline-flex items-center bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 px-4 py-2 rounded-xl text-sm font-semibold border border-blue-200 shadow-sm" role="listitem">
                                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                                    {t('fast_shipping')}
                                </span>
                            )}
                            {isWorkshopOrEvent && (
                                <span className="inline-flex items-center bg-gradient-to-r from-orange-50 to-orange-100 text-orange-700 px-4 py-2 rounded-xl text-sm font-semibold border border-orange-200 shadow-sm" role="listitem">
                                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                                    {product.spotsLeft != null
                                        ? (product.spotsLeft <= 5 ? `Only ${product.spotsLeft} spots left` : `${product.spotsLeft} spots available`)
                                        : t('registration_available')}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="pt-8 border-t border-gray-200">
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <span className="text-sm text-gray-500 font-medium block mb-1">{t('price')}</span>
                                <span className="text-5xl font-bold gradient-text" aria-label={`Price: $${product.price.toFixed(2)}`}>
                                    ${product.price.toFixed(2)}
                                </span>
                            </div>
                        </div>
                        
                        {product.category !== 'Workshops' && product.category !== 'Events' ? (
                            <button
                                onClick={handleAddToCart}
                                className="btn-primary w-full flex items-center justify-center space-x-3 text-lg py-4"
                                aria-label={`Add ${t('product_' + product.id + '_name', { defaultValue: product.name })} to cart`}
                            >
                                <ShoppingCart className="h-6 w-6" aria-hidden="true" />
                                <span>{t('add_to_cart')}</span>
                            </button>
                        ) : (
                            <button
                                ref={bookButtonRef}
                                onClick={() => setShowBookingForm(true)}
                                className="btn-primary w-full flex items-center justify-center space-x-3 text-lg py-4"
                                aria-label={`Book ${t('product_' + product.id + '_name', { defaultValue: product.name })}`}
                            >
                                <Calendar className="h-6 w-6" aria-hidden="true" />
                                <span>{product.category === 'Workshops' ? t('book_workshop') : t('register_for_event')}</span>
                            </button>
                        )}
                    </div>
                </div>
            </article>

            {/* Booking/Registration Form Modal */}
            {showBookingForm && (
                <div
                    ref={modalRef}
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 fade-in"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="booking-form-title"
                    onClick={() => { setShowBookingForm(false); bookButtonRef.current?.focus(); }}
                >
                    <div
                        className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto scale-in border border-gray-200"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-eco-green-50 to-eco-green-100">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h2 id="booking-form-title" className="text-2xl font-display font-bold gradient-text mb-1">
                                        {product.category === 'Workshops' ? t('book_workshop') : t('register_for_event')}
                                    </h2>
                                    <p className="text-sm text-gray-600">{t('product_' + product.id + '_name', { defaultValue: product.name })}</p>
                                </div>
                                <button
                                    onClick={() => setShowBookingForm(false)}
                                    className="text-gray-400 hover:text-gray-600 hover:bg-white/50 rounded-full p-2 transition-all duration-300"
                                    aria-label="Close booking form"
                                >
                                    <span className="text-2xl">&times;</span>
                                </button>
                            </div>
                        </div>

                        {submitted ? (
                            <div className="p-12 text-center">
                                <div className="w-20 h-20 mx-auto mb-6 bg-eco-green-100 rounded-full flex items-center justify-center">
                                    <svg className="w-10 h-10 text-eco-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div className="bg-gradient-to-br from-eco-green-50 to-eco-green-100 text-eco-green-800 p-6 rounded-2xl border border-eco-green-200 shadow-lg">
                                    <p className="font-bold text-xl mb-2">{t('booking_successful')} 🎉</p>
                                    <p className="text-sm">{t('booking_success_message')}</p>
                                </div>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="p-8" noValidate>
                                <div className="space-y-4">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                                            {t('full_name')} <span className="text-red-500" aria-label="required">*</span>
                                        </label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" aria-hidden="true" />
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleInputChange}
                                                className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                                                    errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-eco-green-500'
                                                }`}
                                                aria-required="true"
                                                aria-invalid={errors.name ? 'true' : 'false'}
                                                aria-describedby={errors.name ? 'name-error' : undefined}
                                            />
                                        </div>
                                        {errors.name && (
                                            <p id="name-error" className="mt-1 text-sm text-red-600" role="alert">
                                                {errors.name}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                                            {t('email')} <span className="text-red-500" aria-label="required">*</span>
                                        </label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" aria-hidden="true" />
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                                                    errors.email ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-eco-green-500'
                                                }`}
                                                aria-required="true"
                                                aria-invalid={errors.email ? 'true' : 'false'}
                                                aria-describedby={errors.email ? 'email-error' : undefined}
                                            />
                                        </div>
                                        {errors.email && (
                                            <p id="email-error" className="mt-1 text-sm text-red-600" role="alert">
                                                {errors.email}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                                            {t('phone_number')} <span className="text-red-500" aria-label="required">*</span>
                                        </label>
                                        <div className="relative">
                                            <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-400" aria-hidden="true" />
                                            <input
                                                type="tel"
                                                id="phone"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                                className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                                                    errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-eco-green-500'
                                                }`}
                                                aria-required="true"
                                                aria-invalid={errors.phone ? 'true' : 'false'}
                                                aria-describedby={errors.phone ? 'phone-error' : undefined}
                                            />
                                        </div>
                                        {errors.phone && (
                                            <p id="phone-error" className="mt-1 text-sm text-red-600" role="alert">
                                                {errors.phone}
                                            </p>
                                        )}
                                    </div>

                                    {isWorkshopOrEvent && (
                                        <>
                                            <div>
                                                <label htmlFor="date" className="block text-sm font-semibold text-gray-700 mb-2">
                                                    {t('preferred_date')} <span className="text-red-500" aria-label="required">*</span>
                                                </label>
                                                <div className="relative">
                                                    <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" aria-hidden="true" />
                                                    <input
                                                        type="date"
                                                        id="date"
                                                        name="date"
                                                        value={formData.date}
                                                        onChange={handleInputChange}
                                                        min={new Date().toISOString().split('T')[0]}
                                                        className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                                                            errors.date ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-eco-green-500'
                                                        }`}
                                                        aria-required="true"
                                                        aria-invalid={errors.date ? 'true' : 'false'}
                                                        aria-describedby={errors.date ? 'date-error' : undefined}
                                                    />
                                                </div>
                                                {errors.date && (
                                                    <p id="date-error" className="mt-1 text-sm text-red-600" role="alert">
                                                        {errors.date}
                                                    </p>
                                                )}
                                            </div>

                                            {product.category === 'Workshops' && (
                                                <div>
                                                    <label htmlFor="time" className="block text-sm font-semibold text-gray-700 mb-2">
                                                        {t('preferred_time')} <span className="text-red-500" aria-label="required">*</span>
                                                    </label>
                                                    <div className="relative">
                                                        <Clock className="absolute left-3 top-3 h-5 w-5 text-gray-400" aria-hidden="true" />
                                                        <input
                                                            type="time"
                                                            id="time"
                                                            name="time"
                                                            value={formData.time}
                                                            onChange={handleInputChange}
                                                            className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                                                                errors.time ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-eco-green-500'
                                                            }`}
                                                            aria-required="true"
                                                            aria-invalid={errors.time ? 'true' : 'false'}
                                                            aria-describedby={errors.time ? 'time-error' : undefined}
                                                        />
                                                    </div>
                                                    {errors.time && (
                                                        <p id="time-error" className="mt-1 text-sm text-red-600" role="alert">
                                                            {errors.time}
                                                        </p>
                                                    )}
                                                </div>
                                            )}
                                        </>
                                    )}

                                    <div>
                                        <label htmlFor="notes" className="block text-sm font-semibold text-gray-700 mb-2">
                                            {t('additional_notes')}
                                        </label>
                                        <textarea
                                            id="notes"
                                            name="notes"
                                            value={formData.notes}
                                            onChange={handleInputChange}
                                            rows="3"
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-eco-green-500"
                                            aria-describedby="notes-description"
                                        />
                                        <p id="notes-description" className="mt-1 text-xs text-gray-500">
                                            {t('notes_placeholder')}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-8 flex space-x-4">
                                    <button
                                        type="button"
                                        onClick={() => setShowBookingForm(false)}
                                        className="btn-secondary flex-1"
                                        aria-label="Cancel booking"
                                    >
                                        {t('cancel')}
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn-primary flex-1"
                                        aria-label="Submit booking form"
                                    >
                                        {product.category === 'Workshops' ? t('book_now') : t('register')}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            )}
        </main>
    );
}

export default Details;
