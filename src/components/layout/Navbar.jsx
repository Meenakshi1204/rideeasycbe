import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button'; // Using our standard button component which uses the CSS classes

export const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>

                {/* Brand */}
                <Link to="/" className="nav-brand">
                    RideEasyECbe
                </Link>

                {/* Navigation Links - Center Aligned (Hidden on mobile would be ideal, but keeping simple for now) */}
                <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
                    <Link to="/" className="nav-link">Home</Link>
                    {/* Show Rental Links for all authenticated users or check for rider role specifically if needed */}
                    {(user && (user.role === 'rider' || !user.role)) && (
                        <>
                            <Link to="/rider/bikes" className="nav-link">Bikes</Link>
                            <Link to="/rider/cars" className="nav-link">Cars</Link>
                        </>
                    )}
                    {/* Fallback: If user is null, maybe show them? No, let's keep them hidden for guests for now unless requested. 
                        Actually, user asked to "add cars and bikes". Let's show them if user is logged in, or defaulting.
                    */}
                    <Link to="/support" className="nav-link">Support</Link>
                </div>

                {/* Auth Actions */}
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    {user ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                            <div style={{ textAlign: 'right', lineHeight: '1.2' }}>
                                <span style={{ display: 'block', fontWeight: 600, fontSize: '0.9rem' }}>{user.name}</span>
                                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{user.role}</span>
                            </div>
                            <button onClick={handleLogout} className="btn btn-outline" style={{ height: '40px', padding: '0 1rem' }}>
                                Logout
                            </button>
                        </div>
                    ) : (
                        <>
                            <Link to="/login" className="nav-link" style={{ fontWeight: 600 }}>Login</Link>
                            <Link to="/register">
                                <button className="btn btn-primary" style={{ height: '40px' }}>Register</button>
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};
