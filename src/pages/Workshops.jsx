import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import data from '../data.json';

const Workshops = () => {
    const workshops = data.filter(item => item.category === 'Workshops');
    const { t } = useTranslation();

    return (
        <div className="container mx-auto px-4 pt-4 pb-8 fade-in">
            <div className="mb-12 text-center">
                <h2 className="text-3xl md:text-4xl font-display font-bold gradient-text mb-4">{t('upcoming_workshops')}</h2>
                <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">{t('workshops_intro')}</p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3" role="list">
                {workshops.map((workshop, idx) => (
                    <article
                        key={workshop.id}
                        className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 group card-hover card-glow fade-in flex flex-col"
                        style={{ animationDelay: `${idx * 0.1}s` }}
                        role="listitem"
                    >
                        <Link
                            to={`/products/${workshop.id}`}
                            className="block flex-grow flex flex-col focus-visible:ring-2 focus-visible:ring-eco-green-500 focus-visible:ring-offset-2 focus-visible:outline-none rounded-3xl"
                            aria-label={`View details and book ${t('product_' + workshop.id + '_name', { defaultValue: workshop.name })}`}
                        >
                            <div className="relative h-48 overflow-hidden bg-gradient-to-br from-eco-green-50 to-white">
                                <div className="absolute inset-0 bg-gradient-to-br from-eco-green-50/0 to-eco-green-100/0 group-hover:from-eco-green-50/50 group-hover:to-eco-green-100/30 transition-all duration-500 z-10"></div>
                                <img
                                    src={workshop.image}
                                    alt=""
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 relative z-0"
                                />
                                <div className="absolute top-4 right-4 glass-effect px-4 py-2 rounded-full text-sm font-bold text-eco-green-800 shadow-lg border border-white/30">
                                    ${Number(workshop.price).toFixed(2)}
                                </div>
                            </div>
                            <div className="p-6 bg-white flex-grow flex flex-col">
                                <div className="flex items-center gap-2 text-xs font-semibold mb-3">
                                    <span className="bg-gradient-to-r from-eco-green-50 to-eco-green-100 text-eco-green-700 px-3 py-1.5 rounded-lg border border-eco-green-200 shadow-sm">Gardening</span>
                                    <span className="bg-gradient-to-r from-orange-50 to-orange-100 text-orange-700 px-3 py-1.5 rounded-lg border border-orange-200 shadow-sm">Beginner Friendly</span>
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-eco-green-700 transition-colors duration-300">{t('product_' + workshop.id + '_name', { defaultValue: workshop.name })}</h3>
                                <p className="text-gray-600 text-sm line-clamp-2 mb-6 leading-relaxed flex-grow">{t('product_' + workshop.id + '_description', { defaultValue: workshop.description })}</p>

                                <div className="flex items-center gap-4 text-sm text-gray-600 mb-6 bg-gray-50 p-3 rounded-xl">
                                    <div className="flex items-center gap-2">
                                        <Calendar className="h-4 w-4 text-eco-green-600" aria-hidden />
                                        <span className="font-medium">Sat, Aug 12</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Clock className="h-4 w-4 text-eco-green-600" aria-hidden />
                                        <span className="font-medium">10:00 AM</span>
                                    </div>
                                </div>

                                <span className="btn-primary w-full flex items-center justify-center gap-2">
                                    {t('book_now')}
                                    <ArrowRight className="h-5 w-5" aria-hidden />
                                </span>
                            </div>
                        </Link>
                    </article>
                ))}
            </div>

            {workshops.length === 0 && (
                <div className="text-center py-16 bg-gradient-to-br from-gray-50 to-white rounded-2xl border-2 border-dashed border-gray-200 shadow-inner">
                    <div className="w-24 h-24 mx-auto mb-6 bg-eco-green-100 rounded-full flex items-center justify-center">
                        <Calendar className="w-12 h-12 text-eco-green-600" aria-hidden />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{t('no_workshops')}</h3>
                    <p className="text-gray-500">{t('check_back_workshops')}</p>
                    <Link to="/category/Workshops" className="btn-primary inline-flex mt-4">{t('browse_workshops')}</Link>
                </div>
            )}
        </div>
    );
};

export default Workshops;

