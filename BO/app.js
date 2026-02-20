// --- CONFIGURATION: EDIT CONTENT HERE ---
const CONFIG = {
    brand: {
        name: "beard",
        accent: "O", // The colored part of the name
        tagline: "Human Trust. Visible Growth.",
        whatsapp: "254717005857",
        email: "hellobeardo.co.ke@gmail.com",
        footerText: "Customer Experience Participation & Market Sentiment Feedback Program"
    },
    hero: {
        badge: "Trusted by 500+ African Brands",
        titlePrefix: "Human Trust.",
        titleSuffix: "Visible Growth.",
        description: "We don't sell bots. We engineer authentic human feedback loops that stabilize reputation and drive organic engagement.",
        stats: [
            { value: "100%", label: "Real Humans" },
            { value: "0%", label: "Bots" },
            { value: "24/7", label: "Support" }
        ]
    },
    services: [
        { 
            icon: 'icon-shield-check', 
            title: 'Reputation Stabilization', 
            desc: 'Restore balance to your brand perception with strategic positive engagement.' 
        },
        { 
            icon: 'icon-trending-up', 
            title: 'Engagement Growth', 
            desc: 'Organic interaction boosts to increase visibility and algorithmic ranking.' 
        },
        { 
            icon: 'icon-scale', 
            title: 'Sentiment Balancing', 
            desc: 'Correct skewing negative narratives with authentic, neutral-to-positive participation.' 
        },
        { 
            icon: 'icon-rocket', 
            title: 'Launch Visibility', 
            desc: 'Kickstart new products or pages with immediate, genuine community interest.' 
        }
    ],
    pricing: [
        { 
            name: 'Weekly Boost', 
            price: '$199', 
            period: '/wk', 
            features: ['50 Genuine Comments', '200 Real Likes', '5 Detailed Reviews', 'Daily Activity Report'], 
            highlight: false,
            cta: 'Start Weekly'
        },
        { 
            name: 'Monthly Growth', 
            price: '$699', 
            period: '/mo', 
            features: ['250 Genuine Comments', '1,000 Real Likes', '25 Detailed Reviews', 'Sentiment Analysis', 'Priority Support'], 
            highlight: true,
            cta: 'Start Monthly'
        },
        { 
            name: 'Quarterly Scale', 
            price: '$1,899', 
            period: '/qtr', 
            features: ['800 Genuine Comments', '3,500 Real Likes', '80 Detailed Reviews', 'Full Reputation Audit', 'VIP Support'], 
            highlight: false,
            cta: 'Start Quarterly'
        }
    ],
    testimonials: [
        { 
            q: "Completely turned our launch around. The comments were so detailed and relevant.", 
            a: "Sarah Jenkins", 
            r: "Marketing Director" 
        },
        { 
            q: "I was skeptical about 'buying' engagement, but BO is different. It's real people.", 
            a: "Michael Chen", 
            r: "Founder, Urban Eatz" 
        },
        { 
            q: "Professional, discreet, and effective. Helped us recover from a smear campaign.", 
            a: "Elena Rodriguez", 
            r: "Brand Manager" 
        }
    ],
    industries: ["Restaurants", "Clinics", "E-commerce", "Real Estate", "Influencers", "Politicians", "Startups", "ISPs", "Forex", "Education"]
};

// --- SYSTEM COMPONENTS (DO NOT EDIT UNLESS YOU KNOW REACT) ---

// Error Boundary
class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }
    static getDerivedStateFromError(error) { return { hasError: true }; }
    componentDidCatch(error, errorInfo) { console.error('ErrorBoundary:', error, errorInfo); }
    render() {
        if (this.state.hasError) return <div className="p-8 text-white text-center">Something went wrong. Please reload.</div>;
        return this.props.children;
    }
}

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const [scrolled, setScrolled] = React.useState(false);

    React.useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Services', href: '#services' },
        { name: 'Methodology', href: '#how-it-works' },
        { name: 'Pricing', href: '#pricing' },
        { name: 'Reviews', href: '#testimonials' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 border-b ${scrolled ? 'glass-nav py-3 border-white/5' : 'bg-transparent py-6 border-transparent'}`}>
            <div className="container-custom flex justify-between items-center">
                <a href="#" className="flex items-center gap-3 group z-50">
                    <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center text-slate-950 font-display font-bold text-xl group-hover:scale-105 transition-transform shadow-[0_0_15px_rgba(245,158,11,0.3)]">
                        {CONFIG.brand.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-xl font-bold text-white font-display tracking-tight group-hover:text-amber-500 transition-colors">
                        {CONFIG.brand.name}<span className="text-amber-500">{CONFIG.brand.accent}</span>
                    </span>
                </a>

                <div className="hidden md:flex items-center space-x-1">
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} className="px-5 py-2 text-slate-300 hover:text-white font-medium transition-colors text-sm rounded-lg hover:bg-white/5">
                            {link.name}
                        </a>
                    ))}
                    <div className="pl-4 ml-2 border-l border-slate-800">
                        <a href={`https://wa.me/${CONFIG.brand.whatsapp}`} target="_blank" className="btn btn-whatsapp text-xs py-2.5 px-5 rounded-xl flex items-center gap-2">
                            <div className="icon-message-circle w-4 h-4"></div>
                            WhatsApp Us
                        </a>
                    </div>
                </div>

                <button className="md:hidden text-white p-2 bg-slate-800/50 rounded-lg z-50" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    <div className={isMenuOpen ? "icon-x text-xl" : "icon-menu text-xl"}></div>
                </button>
            </div>

            {/* Mobile Menu */}
            <div className={`fixed inset-0 bg-[#020617] z-40 flex flex-col items-center justify-center space-y-8 transition-transform duration-300 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                {navLinks.map((link) => (
                    <a key={link.name} href={link.href} className="text-2xl font-bold text-white hover:text-amber-500" onClick={() => setIsMenuOpen(false)}>
                        {link.name}
                    </a>
                ))}
                <a href={`https://wa.me/${CONFIG.brand.whatsapp}`} className="btn btn-whatsapp px-8 py-4 text-lg" onClick={() => setIsMenuOpen(false)}>
                    Chat on WhatsApp
                </a>
            </div>
        </nav>
    );
}

function Hero() {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            <div className="absolute top-0 right-0 w-2/3 h-2/3 bg-amber-500/5 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-2/3 h-2/3 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="container-custom relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="text-center lg:text-left pt-10 lg:pt-0">
                    <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-amber-500 text-xs font-bold mb-8 animate-in slide-in-from-bottom-5 fade-in duration-700">
                        <span className="w-2 h-2 rounded-full bg-amber-500 mr-2 animate-pulse"></span>
                        {CONFIG.hero.badge}
                    </div>
                    <h1 className="text-5xl lg:text-7xl font-bold text-white leading-[1.1] mb-6 tracking-tight">
                        {CONFIG.hero.titlePrefix} <br/>
                        <span className="text-gradient">{CONFIG.hero.titleSuffix}</span>
                    </h1>
                    <p className="text-lg text-slate-400 mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                        {CONFIG.hero.description}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                        <a href="#pricing" className="btn btn-primary">View Packages</a>
                        <a href="#how-it-works" className="btn btn-outline">How It Works</a>
                    </div>
                    
                    <div className="mt-16 grid grid-cols-3 gap-8 border-t border-slate-800 pt-8 opacity-80">
                        {CONFIG.hero.stats.map((stat, i) => (
                            <div key={i}>
                                <span className="text-2xl font-bold text-white block">{stat.value}</span>
                                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
                
                <div className="relative lg:h-[600px] w-full flex items-center justify-center animate-float">
                    <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-[2.5rem] p-6 shadow-2xl shadow-black">
                        {/* Fake Mobile UI */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-6 bg-slate-950 rounded-b-2xl"></div>
                        
                        <div className="mt-8 mb-6 flex justify-between items-center">
                            <div>
                                <h3 className="text-white font-bold text-lg">Campaign Active</h3>
                                <p className="text-slate-500 text-xs">Live Sentiment Tracking</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
                                <div className="icon-activity text-amber-500 animate-pulse"></div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="bg-slate-800/50 p-4 rounded-2xl flex items-center justify-between border border-slate-700/50">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                                        <div className="icon-thumbs-up text-blue-400 w-5 h-5"></div>
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-400">Engagement</p>
                                        <p className="text-white font-bold">High</p>
                                    </div>
                                </div>
                                <span className="text-green-400 font-bold text-sm">+145%</span>
                            </div>

                            <div className="bg-slate-800/50 p-4 rounded-2xl flex items-center justify-between border border-slate-700/50">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center">
                                        <div className="icon-message-circle text-amber-400 w-5 h-5"></div>
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-400">Comments</p>
                                        <p className="text-white font-bold">Genuine</p>
                                    </div>
                                </div>
                                <span className="text-white font-bold text-sm">842</span>
                            </div>

                            <div className="h-40 bg-slate-800/30 rounded-2xl mt-4 p-4 flex items-end justify-between gap-2">
                                {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                                    <div key={i} className={`w-full rounded-t-sm transition-all duration-1000 ${i === 5 ? 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]' : 'bg-slate-700'}`} style={{height: `${h}%`}}></div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="absolute -right-4 top-1/4 bg-white p-4 rounded-2xl shadow-xl animate-bounce" style={{animationDuration: '3s'}}>
                        <div className="flex items-center gap-2">
                            <div className="icon-shield-check text-green-600 text-xl"></div>
                            <div className="text-slate-900 font-bold text-sm">Brand Safe</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function Services() {
    return (
        <section id="services" className="section-padding bg-slate-900/50">
            <div className="container-custom">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold text-white mb-4">Comprehensive Intelligence</h2>
                    <p className="text-slate-400">Real growth programs for serious brands.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {CONFIG.services.map((s, i) => (
                        <div key={i} className="card hover:bg-slate-800 group cursor-default">
                            <div className="icon-box bg-slate-800 group-hover:bg-amber-500 mb-6">
                                <div className={`${s.icon} text-amber-500 group-hover:text-slate-900 text-xl transition-colors`}></div>
                            </div>
                            <h3 className="text-lg font-bold text-white mb-3">{s.title}</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
                        </div>
                    ))}
                </div>
                <div className="mt-20 pt-10 border-t border-slate-800">
                    <p className="text-center text-slate-500 text-sm font-bold uppercase tracking-widest mb-6">Industries We Empower</p>
                    <div className="flex flex-wrap justify-center gap-3">
                        {CONFIG.industries.map((tag, i) => (
                            <span key={i} className="px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-slate-400 text-sm hover:border-amber-500 hover:text-white transition-colors cursor-default">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function HowItWorks() {
    return (
        <section id="how-it-works" className="section-padding">
            <div className="container-custom">
                <div className="bg-[#0f172a] rounded-[3rem] p-8 md:p-16 border border-slate-800 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-16 opacity-[0.03] pointer-events-none">
                        <div className="icon-users text-white text-[15rem]"></div>
                    </div>
                    
                    <div className="grid lg:grid-cols-2 gap-16 relative z-10">
                        <div>
                            <span className="text-amber-500 font-bold uppercase text-xs mb-4 block">Our Methodology</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Real Humans. <br/> Ethical Engagement.</h2>
                            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                                beardO uses a distributed human contributor network. Our participants interact with brands as discovery users, providing natural opinions.
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center shrink-0 mt-1"><div className="icon-ban text-red-400 text-sm"></div></div>
                                    <div><h4 className="font-bold text-white text-sm">No Bots</h4><p className="text-xs text-slate-500">Zero automation scripts.</p></div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center shrink-0 mt-1"><div className="icon-check text-green-400 text-sm"></div></div>
                                    <div><h4 className="font-bold text-white text-sm">Human Intelligence</h4><p className="text-xs text-slate-500">Demographic matching.</p></div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-slate-950/50 rounded-3xl p-8 border border-slate-800">
                            <h3 className="text-white font-bold mb-6 flex items-center gap-2"><div className="icon-file-text text-amber-500"></div> Service Policy</h3>
                            <div className="space-y-6">
                                <div>
                                    <h4 className="text-xs font-bold text-slate-500 uppercase mb-3">Client Provides</h4>
                                    <ul className="space-y-2 text-sm text-slate-300">
                                        <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-600 mt-2"></div>Official links & descriptions</li>
                                        <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-600 mt-2"></div>Target audience & tone</li>
                                    </ul>
                                </div>
                                <div className="h-px bg-slate-800"></div>
                                <div>
                                    <h4 className="text-xs font-bold text-slate-500 uppercase mb-3">We Deliver</h4>
                                    <ul className="space-y-2 text-sm text-slate-300">
                                        <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2"></div>Interactions within timeline</li>
                                        <li className="flex gap-2"><div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2"></div>Weekly reports & analysis</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function Pricing() {
    return (
        <section id="pricing" className="section-padding relative">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-white mb-4">Investment Plans</h2>
                    <p className="text-slate-400">Simple, transparent pricing for every stage.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {CONFIG.pricing.map((p, i) => (
                        <div key={i} className={`relative rounded-3xl p-8 flex flex-col transition-all hover:-translate-y-2 ${p.highlight ? 'bg-slate-800 border-2 border-amber-500 shadow-2xl shadow-amber-900/20' : 'bg-slate-900 border border-slate-800'}`}>
                            {p.highlight && <div className="absolute top-0 right-0 bg-amber-500 text-slate-900 text-[10px] font-bold uppercase px-3 py-1 rounded-bl-xl rounded-tr-2xl">Popular</div>}
                            <div className="mb-6">
                                <h3 className="text-lg font-bold text-white mb-2">{p.name}</h3>
                                <div className="flex items-baseline"><span className="text-3xl font-bold text-white">{p.price}</span><span className="text-slate-500 text-sm ml-1">{p.period}</span></div>
                            </div>
                            <ul className="space-y-4 mb-8 flex-grow">
                                {p.features.map((f, j) => (
                                    <li key={j} className="flex items-center text-sm text-slate-300">
                                        <div className="icon-check text-amber-500 w-4 h-4 mr-3"></div>{f}
                                    </li>
                                ))}
                            </ul>
                            <button className={`w-full btn ${p.highlight ? 'btn-primary' : 'btn-outline'}`}>{p.cta}</button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Testimonials() {
    return (
        <section id="testimonials" className="section-padding bg-slate-900/30">
            <div className="container-custom">
                <h2 className="text-3xl font-bold text-white mb-12 text-center">Client Stories</h2>
                <div className="grid md:grid-cols-3 gap-6">
                    {CONFIG.testimonials.map((t, i) => (
                        <div key={i} className="bg-slate-900 border border-slate-800 p-8 rounded-3xl relative">
                            <div className="icon-quote text-4xl text-slate-800 absolute top-6 right-6"></div>
                            <p className="text-slate-300 mb-6 relative z-10 text-sm italic">"{t.q}"</p>
                            <div>
                                <h4 className="font-bold text-white text-sm">{t.a}</h4>
                                <p className="text-xs text-slate-500 uppercase">{t.r}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Footer() {
    return (
        <footer className="bg-[#020617] text-white py-12 border-t border-slate-900 text-center">
            <div className="container-custom">
                <div className="flex items-center justify-center gap-2 mb-8">
                    <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center text-amber-500 font-bold">{CONFIG.brand.name.charAt(0).toUpperCase()}</div>
                    <span className="text-lg font-bold">{CONFIG.brand.name}<span className="text-amber-500">{CONFIG.brand.accent}</span></span>
                </div>
                <div className="flex justify-center gap-6 text-sm text-slate-500 mb-8">
                    <a href="#services" className="hover:text-white">Services</a>
                    <a href="#how-it-works" className="hover:text-white">Methodology</a>
                    <a href="#pricing" className="hover:text-white">Pricing</a>
                </div>
                <div className="flex justify-center gap-4 mb-8">
                    <a href={`mailto:${CONFIG.brand.email}`} className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-slate-800 hover:text-white text-slate-500 transition-all"><span className="icon-mail"></span></a>
                    <a href={`https://wa.me/${CONFIG.brand.whatsapp}`} className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-slate-800 hover:text-white text-slate-500 transition-all"><span className="icon-phone"></span></a>
                </div>
                <p className="text-slate-700 text-[10px]">© {new Date().getFullYear()} {CONFIG.brand.name}{CONFIG.brand.accent} Company. "{CONFIG.brand.footerText}".</p>
            </div>
        </footer>
    );
}

function WhatsAppFloat() {
    const text = encodeURIComponent(`Hello ${CONFIG.brand.name}${CONFIG.brand.accent}, I'm interested in your services.`);
    return (
        <a href={`https://wa.me/${CONFIG.brand.whatsapp}?text=${text}`} target="_blank" className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] rounded-full shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform duration-300 group">
            <div className="icon-message-circle text-white text-2xl"></div>
        </a>
    );
}

function App() {
    try {
        return (
            <div className="min-h-screen flex flex-col" data-name="app">
                <Navbar />
                <main className="flex-grow">
                    <Hero />
                    <Services />
                    <HowItWorks />
                    <Pricing />
                    <Testimonials />
                </main>
                <Footer />
                <WhatsAppFloat />
            </div>
        );
    } catch (error) {
        console.error('App component error:', error);
        return null;
    }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><App /></ErrorBoundary>);