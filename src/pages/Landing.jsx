import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export const Landing = () => {
    return (
        <div className="hero-section">
            {/* Background Glow - Updated to warm tones */}
            <div
                className="hero-glow"
                style={{
                    background: 'radial-gradient(circle at 50% 50%, rgba(234, 88, 12, 0.08) 0%, rgba(17, 24, 39, 0.03) 50%, transparent 70%)'
                }}
            ></div>

            <div className="container">
                <div className="grid-cols-2" style={{ alignItems: 'center' }}>

                    {/* Left Content */}
                    <div className="hero-content">
                        <div className="hero-badge">
                            <Sparkles size={16} fill="var(--accent-color)" /> Smart Commuting for Everyone
                        </div>

                        <h1 className="hero-title">
                            Your Ride,<br />
                            <span className="text-accent">Fixed Price.</span><br />
                            <span className="text-primary">Zero Hassle.</span>
                        </h1>

                        <p className="hero-text">
                            Reliable rides for students and professionals in Coimbatore.
                            Transparent pricing, no surge charges, and safe travel.
                        </p>

                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <Link to="/login" className="btn btn-primary" style={{ paddingLeft: '2rem', paddingRight: '2rem' }}>
                                Get Started <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
                            </Link>
                            <button className="btn btn-outline">
                                Learn More
                            </button>
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="hero-image-wrapper">
                        <img
                            src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=1000"
                            alt="Driving"
                            className="hero-img"
                        />
                    </div>

                </div>
            </div>
        </div>
    );
};
