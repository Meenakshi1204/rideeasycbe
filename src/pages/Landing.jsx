import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Shield, Clock, IndianRupee, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Landing = () => {
    const { user } = useAuth();
    const featuresRef = useRef(null);

    const scrollToFeatures = () => {
        featuresRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div style={{ backgroundColor: '#111827' }}>
            <div className="hero-section" style={{ minHeight: 'calc(100vh - 80px)', color: 'white', position: 'relative' }}>
                {/* Background Glow */}
                <div
                    className="hero-glow"
                    style={{
                        background: 'radial-gradient(circle at 50% 50%, rgba(234, 88, 12, 0.15) 0%, rgba(17, 24, 39, 0.5) 50%, transparent 70%)',
                        position: 'absolute', width: '100%', height: '100%', top: 0, left: 0, pointerEvents: 'none'
                    }}
                ></div>

                <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                    <div className="grid-cols-2" style={{ alignItems: 'center' }}>

                        {/* Left Content */}
                        <div className="hero-content">
                            <div className="hero-badge" style={{ background: 'rgba(234, 88, 12, 0.1)', color: '#fdba74', border: '1px solid rgba(234, 88, 12, 0.2)' }}>
                                <Sparkles size={16} fill="#ea580c" /> Smart Commuting for Everyone
                            </div>

                            <h1 className="hero-title" style={{ color: 'white' }}>
                                Your Ride,<br />
                                <span className="text-accent" style={{ color: '#fb923c' }}>Fixed Price.</span><br />
                                <span className="text-primary" style={{ color: '#e5e7eb' }}>Zero Hassle.</span>
                            </h1>

                            <p className="hero-text" style={{ color: '#9ca3af', fontSize: '1.2rem' }}>
                                Reliable rides for students and professionals in Coimbatore.
                                Transparent pricing, no surge charges, and safe travel.
                            </p>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <Link to={user ? "/rider" : "/login"} className="btn btn-primary" style={{ paddingLeft: '2rem', paddingRight: '2rem' }}>
                                    Get Started <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
                                </Link>
                                <button
                                    onClick={scrollToFeatures}
                                    className="btn btn-outline"
                                    style={{ background: 'transparent', borderColor: '#4b5563', color: 'white' }}
                                >
                                    Learn More
                                </button>
                            </div>
                        </div>

                        {/* Right Image */}
                        <div className="hero-image-wrapper" style={{ boxShadow: '0 20px 50px rgba(0,0,0,0.5)', border: '1px solid #374151' }}>
                            <img
                                src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=1000"
                                alt="Driving"
                                className="hero-img"
                                style={{ opacity: 0.9 }}
                            />
                        </div>

                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div ref={featuresRef} style={{ backgroundColor: 'white', padding: '6rem 0' }}>
                <div className="container">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <h2 className="heading-xl" style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>Why Choose RideEasy?</h2>
                        <p className="text-muted" style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
                            Experience the most reliable and transparent transportation service in Coimbatore.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2.5rem' }}>
                        {/* Feature 1 */}
                        <div className="card" style={{ padding: '2.5rem', textAlign: 'center' }}>
                            <div style={{ color: 'var(--accent-color)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                                <IndianRupee size={40} />
                            </div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem' }}>Fixed Pricing</h3>
                            <p className="text-muted">No surge pricing or hidden costs. Know exactly what you'll pay before you book.</p>
                        </div>

                        {/* Feature 2 */}
                        <div className="card" style={{ padding: '2.5rem', textAlign: 'center' }}>
                            <div style={{ color: 'var(--accent-color)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                                <Shield size={40} />
                            </div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem' }}>Safe & Secure</h3>
                            <p className="text-muted">Verified drivers and real-time tracking to ensure your safety throughout the journey.</p>
                        </div>

                        {/* Feature 3 */}
                        <div className="card" style={{ padding: '2.5rem', textAlign: 'center' }}>
                            <div style={{ color: 'var(--accent-color)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                                <Clock size={40} />
                            </div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem' }}>Always On Time</h3>
                            <p className="text-muted">Punctuality is our priority. Get a ride when you need it, where you need it.</p>
                        </div>

                        {/* Feature 4 */}
                        <div className="card" style={{ padding: '2.5rem', textAlign: 'center' }}>
                            <div style={{ color: 'var(--accent-color)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                                <MapPin size={40} />
                            </div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem' }}>Coimbatore Specific</h3>
                            <p className="text-muted">Tailored routes and services specifically for the Coimbatore commuting landscape.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
