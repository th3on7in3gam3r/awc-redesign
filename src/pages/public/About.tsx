import React from 'react';
import { Link } from 'react-router-dom';
import { TAGLINE } from '../../constants';

/**
 * /about — who AWC is: vision, mission and values, with doors to
 * Beliefs, Leadership, Ministries and Visit. (Doctrine lives on /beliefs.)
 */
const About: React.FC = () => {
    const values = [
        {
            title: 'Worship',
            description: 'We prioritize authentic, passionate worship that ushers in God\'s presence.',
            color: 'from-purple-500 to-church-burgundy'
        },
        {
            title: 'Community',
            description: 'We foster genuine relationships and create a family atmosphere where everyone belongs.',
            color: 'from-church-gold to-yellow-600'
        },
        {
            title: 'Excellence',
            description: 'We pursue excellence in all we do as an offering of worship to God.',
            color: 'from-blue-500 to-indigo-600'
        },
        {
            title: 'Generosity',
            description: 'We give freely of our time, talents, and resources to advance God\'s kingdom.',
            color: 'from-green-500 to-emerald-600'
        }
    ];

    const explore = [
        { to: '/beliefs', icon: 'fa-book-bible', title: 'Our Beliefs', text: 'What we believe about God, Scripture, salvation and the Church.' },
        { to: '/leadership', icon: 'fa-user-tie', title: 'Our Leadership', text: 'Meet our Pastor, First Lady, elders and ministry leaders.' },
        { to: '/ministries', icon: 'fa-people-group', title: 'Ministries', text: 'Find your place to serve and grow with the AWC family.' },
        { to: '/visit', icon: 'fa-location-dot', title: 'Plan Your Visit', text: 'Service times, directions and what to expect on Sunday.' },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <section className="relative overflow-hidden bg-church-burgundy pt-32 pb-16 md:pt-40 md:pb-20">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&q=80&w=2000"
                        className="w-full h-full object-cover opacity-30"
                        alt=""
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-church-burgundy/95 via-church-burgundy/80 to-church-burgundy/40"></div>
                </div>
                <div className="container mx-auto px-6 relative z-10">
                    <div className="max-w-3xl">
                        <span className="text-church-gold font-black tracking-[0.4em] uppercase text-xs mb-5 block">About Us</span>
                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 serif leading-tight">Anointed Worship Center</h1>
                        <p className="text-lg md:text-2xl text-gray-200 leading-relaxed font-light">{`${TAGLINE}. A Spirit-filled church family in Acton, Massachusetts, making disciples and advancing God’s Kingdom.`}</p>
                    </div>
                </div>
            </section>

            {/* Mission & Vision Section */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16">
                        <div className="bg-white rounded-[3rem] p-12 md:p-16 border border-gray-200 relative overflow-hidden shadow-xl">
                            <div className="absolute top-0 right-0 w-1/2 h-full bg-church-gold/5 -skew-x-12 translate-x-1/4"></div>
                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-church-gold/10 rounded-2xl flex items-center justify-center text-church-gold text-2xl mb-8">
                                    <i className="fa-solid fa-eye"></i>
                                </div>
                                <h3 className="text-4xl font-bold text-church-burgundy mb-6 serif">Our Vision</h3>
                                <div className="space-y-6">
                                    <p className="serif text-2xl md:text-[1.7rem] font-bold text-church-burgundy leading-snug">
                                        &ldquo;To make Global impact by Advancing God&rsquo;s Kingdom through Empowered Disciples.&rdquo;
                                    </p>
                                    <div className="bg-church-burgundy/5 rounded-2xl p-6 border-l-4 border-church-gold">
                                        <p className="text-sm font-bold text-church-burgundy mb-2">Matthew 28:18-20 (NIV)</p>
                                        <p className="text-slate-600 text-sm leading-relaxed italic">
                                            <sup className="text-church-gold font-bold">18</sup> Then Jesus came to them and said, "All authority in heaven and on earth has been given to me. <sup className="text-church-gold font-bold">19</sup> Therefore go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit, <sup className="text-church-gold font-bold">20</sup> and teaching them to obey everything I have commanded you. And surely I am with you always, to the very end of the age."
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-church-burgundy rounded-[3rem] p-12 md:p-16 text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-1/2 h-full bg-church-gold/5 -skew-x-12 translate-x-1/4"></div>
                            <div className="relative z-10">
                                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-church-gold text-2xl mb-8">
                                    <i className="fa-solid fa-bullseye"></i>
                                </div>
                                <h3 className="text-4xl font-bold mb-6 serif">Our Mission Statement</h3>
                                <p className="text-gray-100 text-xl md:text-2xl leading-relaxed serif">
                                    Empowered by Christ&rsquo;s authority, we go to all people making disciples. Baptizing them into God&rsquo;s family to live in full obedience while advancing His Kingdom.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-20">
                        <span className="text-church-gold font-bold tracking-[0.4em] uppercase text-xs block mb-4">What Guides Us</span>
                        <h2 className="text-5xl md:text-6xl font-bold text-church-burgundy serif mb-6">Our Values</h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <div
                                key={index}
                                className="group relative bg-white rounded-[2rem] p-8 border-2 border-gray-100 hover:border-transparent transition-all duration-500 overflow-hidden"
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                                <div className="relative z-10">
                                    <h3 className="text-2xl font-bold text-church-burgundy mb-4 serif group-hover:text-white transition-colors duration-500">{value.title}</h3>
                                    <p className="text-slate-600 text-sm leading-relaxed group-hover:text-white/90 transition-colors duration-500">{value.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Explore */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <span className="text-church-gold font-bold tracking-[0.4em] uppercase text-xs block mb-4">Get To Know Us</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-church-burgundy serif">Explore AWC</h2>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {explore.map((item) => (
                            <Link
                                key={item.to}
                                to={item.to}
                                className="group bg-white rounded-[2rem] p-8 border border-gray-100 hover:border-church-gold/30 hover:shadow-xl transition-all"
                            >
                                <div className="w-14 h-14 bg-church-gold/10 rounded-2xl flex items-center justify-center text-church-gold text-xl mb-5 group-hover:bg-church-gold group-hover:text-white transition-colors">
                                    <i className={`fa-solid ${item.icon}`} aria-hidden="true"></i>
                                </div>
                                <h3 className="text-xl font-bold text-church-burgundy serif mb-2">{item.title}</h3>
                                <p className="text-slate-600 text-sm leading-relaxed">{item.text}</p>
                                <span className="mt-4 inline-flex items-center gap-2 text-church-gold font-bold uppercase tracking-[0.18em] text-[10px]">
                                    Learn more <i className="fa-solid fa-arrow-right text-[9px]" aria-hidden="true"></i>
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-church-burgundy text-white">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="text-5xl md:text-6xl font-bold mb-8 serif">Join Our Family</h2>
                    <p className="text-xl text-gray-200 mb-12 leading-relaxed font-light">
                        We'd love to meet you! Experience the warmth of our community and the power of God's presence.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/visit" className="bg-church-gold hover:bg-white text-white hover:text-church-burgundy px-12 py-5 rounded-full font-black uppercase tracking-[0.2em] text-xs transition-all duration-500 shadow-xl">
                            Plan Your Visit
                        </Link>
                        <Link to="/events" className="bg-white/10 backdrop-blur-md border border-white/30 text-white hover:bg-white hover:text-church-burgundy px-12 py-5 rounded-full font-black uppercase tracking-[0.2em] text-xs transition-all duration-500">
                            View Events
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
