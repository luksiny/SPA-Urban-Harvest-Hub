import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Users, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import data from '../data.json';

const Events = () => {
    const events = data.filter(item => item.category === 'Events');
    const { t } = useTranslation();

    return (
        <div className="container mx-auto px-4 pt-4 pb-8 fade-in">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-display font-bold gradient-text mb-4">{t('community_events')}</h2>
                <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed mb-6">{t('events_intro')}</p>
                <Link
                    to="/category/Events"
                    className="inline-flex items-center gap-2 text-eco-green-700 font-bold hover:text-eco-green-800 transition-all hover:gap-3 focus-visible:ring-2 focus-visible:ring-eco-green-500 focus-visible:ring-offset-2 focus-visible:outline-none rounded"
                    aria-label={t('view_calendar')}
                >
                    {t('view_calendar')} <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3" role="list">
                {events.map((event, idx) => (
                    <article
                        key={event.id}
                        className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden flex flex-col hover:shadow-2xl transition-all duration-500 card-hover card-glow fade-in"
                        style={{ animationDelay: `${idx * 0.1}s` }}
                        role="listitem"
                    >
                        <Link
                            to={`/products/${event.id}`}
                            className="block flex flex-col h-full focus-visible:ring-2 focus-visible:ring-eco-green-500 focus-visible:ring-offset-2 focus-visible:outline-none rounded-3xl"
                            aria-label={`View details and register for ${t('product_' + event.id + '_name', { defaultValue: event.name })}`}
                        >
                            {/* Fixed height image */}
                            <div className="h-48 w-full flex-shrink-0 overflow-hidden relative bg-gradient-to-br from-eco-green-50 to-white group">
                                <div className="absolute inset-0 bg-gradient-to-br from-eco-green-50/0 to-eco-green-100/0 group-hover:from-eco-green-50/50 group-hover:to-eco-green-100/30 transition-all duration-500 z-10"></div>
                                <img
                                    src={event.image}
                                    alt=""
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 relative z-0"
                                />
                                <div className="absolute top-4 left-4 glass-effect px-4 py-2 rounded-xl text-center shadow-lg border border-white/30">
                                    <span className="block text-xs font-bold text-gray-500 uppercase tracking-wider">Aug</span>
                                    <span className="block text-2xl font-bold gradient-text">15</span>
                                </div>
                            </div>
                            {/* Fixed height body so all cards align: image 12rem + body 17rem = same total */}
                            <div className="p-6 flex flex-col min-h-[17rem] bg-white">
                                <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2 group-hover:text-eco-green-700 transition-colors duration-300">{t('product_' + event.id + '_name', { defaultValue: event.name })}</h3>
                                <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed flex-grow">{t('product_' + event.id + '_description', { defaultValue: event.description })}</p>

                                <div className="space-y-3 bg-gray-50 p-4 rounded-xl mt-auto">
                                    <div className="flex items-center gap-2 text-sm text-gray-700">
                                        <MapPin className="h-4 w-4 flex-shrink-0 text-eco-green-600" aria-hidden />
                                        <span className="font-medium">{t('city_central_park')}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-gray-700">
                                        <Users className="h-4 w-4 flex-shrink-0 text-eco-green-600" aria-hidden />
                                        <span className="font-medium">{event.price === 0 ? t('free_entry') : `$${Number(event.price).toFixed(2)} ${t('entry_fee')}`}</span>
                                    </div>
                                </div>
                                <span className="btn-secondary w-full mt-4 inline-flex items-center justify-center gap-2">
                                    {t('join_event')}
                                    <ArrowRight className="h-4 w-4" aria-hidden />
                                </span>
                            </div>
                        </Link>
                    </article>
                ))}
            </div>

            {events.length === 0 && (
                <div className="text-center py-16 bg-gradient-to-br from-gray-50 to-white rounded-2xl border-2 border-dashed border-gray-200 shadow-inner">
                    <div className="w-24 h-24 mx-auto mb-6 bg-eco-green-100 rounded-full flex items-center justify-center">
                        <Calendar className="w-12 h-12 text-eco-green-600" aria-hidden />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{t('no_upcoming_events')}</h3>
                    <p className="text-gray-500">{t('check_back_events')}</p>
                    <Link to="/category/Events" className="btn-primary inline-flex mt-4">{t('browse_events')}</Link>
                </div>
            )}
        </div>
    );
};

export default Events;
