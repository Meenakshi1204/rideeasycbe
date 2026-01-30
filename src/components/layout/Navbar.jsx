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
                    {user?.role === 'rider' && (
                        <>
                            <Link to="/rider/bikes" className="nav-link">Bikes</Link>
                            <Link to="/rider/cars" className="nav-link">Cars</Link>
                        </>
                    )}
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
