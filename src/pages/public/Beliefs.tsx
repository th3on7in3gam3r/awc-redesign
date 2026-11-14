import React from 'react';
import { Link } from 'react-router-dom';

/** /beliefs — AWC's statement of faith (one list, no repeats). */
const Beliefs: React.FC = () => {
    // One list: "Core Beliefs" and the "Statement of Faith" used to repeat each other.
    // Every doctrine and Scripture reference from both is kept, each once.
    const beliefs: { icon: string; title: string; text: string; ref?: string }[] = [
        {
            icon: 'fa-book-bible',
            title: 'The Bible',
            text: 'We believe the Bible is the inspired, infallible and inerrant Word of God and our final authority for faith and practice.',
            ref: '2 Timothy 3:16-17',
        },
        {
            icon: 'fa-hands-praying',
            title: 'God: The Trinity',
            text: 'We believe in one God, eternally existing in three persons: Father, Son, and Holy Spirit.',
            ref: 'Matthew 28:19',
        },
        {
            icon: 'fa-cross',
            title: 'Jesus Christ',
            text: 'We believe Jesus Christ is fully God and fully man, born of a virgin, lived a sinless life, died for our sins, rose from the dead, and ascended to heaven.',
            ref: 'John 1:1, 14; 1 Corinthians 15:3-4',
        },
        {
            icon: 'fa-heart',
            title: 'Salvation',
            text: 'We believe salvation is by grace alone, through faith alone, in Christ alone. It is not by works, and it is available to all who believe.',
            ref: 'Ephesians 2:8-9',
        },
        {
            icon: 'fa-dove',
            title: 'The Holy Spirit',
            text: 'We believe the Holy Spirit indwells believers, empowers them for service, and manifests spiritual gifts for the edification of the church.',
            ref: 'Acts 1:8; 1 Corinthians 12',
        },
        {
            icon: 'fa-fire',
            title: 'Holy Spirit Baptism',
            text: 'We believe in the baptism of the Holy Spirit with the evidence of speaking in tongues and the manifestation of spiritual gifts.',
        },
        {
            icon: 'fa-water',
            title: 'Water Baptism',
            text: 'We practice baptism by immersion as an outward expression of an inward transformation in Christ.',
        },
        {
            icon: 'fa-hand-holding-heart',
            title: 'Healing & Miracles',
            text: 'We believe in divine healing and that God still performs miracles today through faith and prayer.',
        },
        {
            icon: 'fa-church',
            title: 'The Church',
            text: 'We believe the Church is the body of Christ, called to worship, fellowship, discipleship, and evangelism.',
            ref: 'Ephesians 4:11-16',
        },
        {
            icon: 'fa-cloud',
            title: 'The Second Coming',
            text: 'We believe in the personal, visible return of Jesus Christ to establish His eternal kingdom.',
        },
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
                        <span className="text-church-gold font-black tracking-[0.4em] uppercase text-xs mb-5 block">What We Believe</span>
                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 serif leading-tight">Our Beliefs</h1>
                        <p className="text-lg md:text-2xl text-gray-200 leading-relaxed font-light">Rooted in Scripture, empowered by the Spirit, and committed to transforming lives through the radical love of Jesus Christ.</p>
                    </div>
                </div>
            </section>

            <section className="py-20 md:py-24 bg-white">
                <div className="max-w-5xl mx-auto px-6">
                    <div className="text-center mb-14">
                        <span className="text-church-gold font-bold tracking-[0.4em] uppercase text-xs block mb-4">Statement of Faith</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-church-burgundy serif mb-5">Our Foundation</h2>
                        <p className="text-lg text-slate-500 max-w-3xl mx-auto font-light">
                            We affirm the historic Christian faith as expressed in the Apostles&rsquo; Creed and hold to the following core doctrines.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">
                        {beliefs.map((b) => (
                            <article key={b.title} className="flex gap-5 bg-gray-50 rounded-[1.75rem] p-6 md:p-7 border border-gray-100">
                                <div className="w-12 h-12 shrink-0 bg-church-gold/10 rounded-2xl flex items-center justify-center text-church-gold text-lg">
                                    <i className={`fa-solid ${b.icon}`} aria-hidden="true"></i>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-church-burgundy serif mb-2">{b.title}</h3>
                                    <p className="text-slate-600 text-[15px] leading-relaxed">{b.text}</p>
                                    {b.ref ? <p className="mt-2 text-xs font-bold uppercase tracking-widest text-church-gold">{b.ref}</p> : null}
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="mt-10 bg-white rounded-[2rem] p-8 md:p-10 border border-gray-200 shadow-lg">
                            {/* Marriage */}
                            <div className="border-t border-gray-200 pt-8">
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-church-gold/10 text-church-gold">
                                        <i className="fa-solid fa-ring" aria-hidden="true"></i>
                                    </span>
                                    <h3 className="text-3xl font-bold text-church-burgundy serif">Marriage</h3>
                                </div>
                                <p className="text-base md:text-lg">
                                    At Anointed Worship Center, we believe and acknowledge that Marriage is only between a man and a woman, according to Matthew 19:4&ndash;5:
                                </p>
                                <blockquote className="mt-5 bg-church-burgundy/5 rounded-2xl p-6 border-l-4 border-church-gold">
                                    <p className="text-slate-700 italic leading-relaxed">
                                        &ldquo;He answered, &lsquo;Have you not read that he who made them from the beginning made them male and female,&rsquo; and said, &lsquo;For this reason a man shall leave his father and mother and be joined to his wife, and the two shall become one?&rsquo;&rdquo;
                                    </p>
                                    <p className="mt-3 text-sm font-bold text-church-burgundy">Matthew 19:4&ndash;5</p>
                                </blockquote>
                            </div>
                    </div>
                </div>
            </section>

            <section className="py-16 bg-gray-50">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <p className="text-slate-600 text-lg mb-6">Want to know more about who we are and how we serve?</p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <Link to="/about" className="bg-church-burgundy hover:bg-church-gold text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs transition-colors">About AWC</Link>
                        <Link to="/leadership" className="bg-white border border-gray-200 text-church-burgundy hover:border-church-gold px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs transition-colors">Our Leadership</Link>
                        <Link to="/visit" className="bg-white border border-gray-200 text-church-burgundy hover:border-church-gold px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs transition-colors">Plan Your Visit</Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Beliefs;
