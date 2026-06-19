import React from 'react';
import { Leaf, Users, Heart, Globe, Award, Sprout } from 'lucide-react';

const AboutSection = () => {
    return (
        <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="text-eco-green-600 font-bold uppercase tracking-wider text-sm">Our Story</span>
                <h2 className="text-3xl md:text-4xl font-bold text-eco-green-900 mt-2 mb-6">Cultivating a Greener Future, Together</h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                    Urban Harvest Hub wasn't started in a boardroom, but in a small backyard garden.
                    What began as a simple seed exchange between neighbors has blossomed into a city-wide movement
                    empowering individuals to reclaim their connection with nature.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
                <div className="relative">
                    <div className="absolute -top-4 -left-4 w-24 h-24 bg-orange-100 rounded-full z-0"></div>
                    <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-eco-green-100 rounded-full z-0"></div>
                    <img
                        src="/images/workshop2.jpg"
                        alt="Community Gardening"
                        className="relative z-10 rounded-2xl shadow-xl w-full object-cover h-[400px]"
                    />
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-6">Our Mission</h3>
                    <div className="space-y-6">
                        <div className="flex gap-4">
                            <div className="bg-eco-green-100 p-3 rounded-xl h-fit">
                                <Leaf className="h-6 w-6 text-eco-green-700" />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg text-gray-900 mb-2">Sustainable Living</h4>
                                <p className="text-gray-600">Making eco-friendly practices accessible and affordable for every urban household.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="bg-orange-100 p-3 rounded-xl h-fit">
                                <Users className="h-6 w-6 text-orange-600" />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg text-gray-900 mb-2">Community Building</h4>
                                <p className="text-gray-600">Connecting like-minded individuals to knowledge, resources, and each other.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="bg-blue-100 p-3 rounded-xl h-fit">
                                <Globe className="h-6 w-6 text-blue-600" />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg text-gray-900 mb-2">Environmental Impact</h4>
                                <p className="text-gray-600">Reducing city carbon footprints through local growing and composting initiatives.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-eco-green-900 rounded-3xl p-8 md:p-12 text-white mb-20 text-center">
                <h3 className="text-2xl font-bold mb-10">Our Impact in Numbers</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div className="border-r border-eco-green-700 last:border-0">
                        <div className="text-4xl font-bold text-eco-green-300 mb-2">5k+</div>
                        <div className="text-eco-green-100 text-sm">Active Members</div>
                    </div>
                    <div className="border-r border-eco-green-700 last:border-0">
                        <div className="text-4xl font-bold text-eco-green-300 mb-2">120+</div>
                        <div className="text-eco-green-100 text-sm">Workshops</div>
                    </div>
                    <div className="border-r border-eco-green-700 last:border-0">
                        <div className="text-4xl font-bold text-eco-green-300 mb-2">300</div>
                        <div className="text-eco-green-100 text-sm">Gardens Started</div>
                    </div>
                    <div>
                        <div className="text-4xl font-bold text-eco-green-300 mb-2">25t</div>
                        <div className="text-eco-green-100 text-sm">Waste Composted</div>
                    </div>
                </div>
            </div>

            <div className="text-center max-w-2xl mx-auto">
                <Heart className="h-12 w-12 text-red-500 mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Join the Movement</h3>
                <p className="text-gray-600 mb-8">
                    Whether you have a sprawling backyard or a single windowsill, there's a place for you here.
                    Let's grow something beautiful together.
                </p>
                <button className="bg-eco-green-600 hover:bg-eco-green-700 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl transition-all">
                    Become a Member
                </button>
            </div>
        </div>
    );
};

export default AboutSection;
