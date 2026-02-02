import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { mockApi } from '../../services/mockApi';
import { RideStatus } from './RideStatus';
import { ArrowRight, Clock } from 'lucide-react';

export const RiderDashboard = () => {
    const { user } = useAuth();
    const [activeRide, setActiveRide] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let interval;
        const fetchRides = async () => {
            try {
                const rides = await mockApi.getMyRides(user.uid, 'rider');
                const active = rides.find(r => r.status !== 'Completed' && r.status !== 'Cancelled');
                setActiveRide(active);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchRides();
        interval = setInterval(fetchRides, 3000);
        return () => clearInterval(interval);
    }, [user.id]);

    if (loading) return <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>Loading dashboard...</div>;

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>

            {/* Welcome Banner */}
            <div className="dashboard-banner">
                <div className="banner-pattern"></div>
                <div style={{ position: 'relative', zIndex: 2 }}>
                    <h1 className="heading-xl" style={{ color: 'white', marginBottom: '0.5rem' }}>Hello, {user.name} 👋</h1>
                    <p style={{ opacity: 0.9, fontSize: '1.1rem' }}>Ready for your next journey? Choose your ride below.</p>
                </div>
            </div>

            {activeRide ? (
                <div className="card" style={{ borderLeft: '4px solid var(--accent-color)' }}>
                    <div className="flex-between" style={{ marginBottom: '1rem' }}>
                        <h2 className="heading-lg">Active Ride</h2>
                        <span className="badge badge-blue">On Trip</span>
                    </div>
                    <RideStatus ride={activeRide} />
                </div>
            ) : (
                <>
                    <h2 className="heading-lg" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        Choose a Category
                    </h2>

                    <div className="grid-cols-2">
                        {/* Bike Card */}
                        <Link to="/rider/bikes" className="category-card">
                            <div className="category-content">
                                <h3 className="category-title">Rent a Bike</h3>
                                <span className="category-price">Starts ₹10/km</span>
                                <div className="action-btn">
                                    Book Now <ArrowRight size={16} />
                                </div>
                            </div>
                            {/* Visual Image */}
                            <img
                                src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=300&q=80"
                                alt="Bike"
                                className="category-img"
                                style={{ right: '-30px', bottom: '-40px', width: '220px' }}
                            />
                        </Link>

                        {/* Car Card */}
                        <Link to="/rider/cars" className="category-card">
                            <div className="category-content">
                                <h3 className="category-title">Rent a Car</h3>
                                <span className="category-price">Starts ₹18/km</span>
                                <div className="action-btn">
                                    Book Now <ArrowRight size={16} />
                                </div>
                            </div>
                            {/* Visual Image */}
                            <img
                                src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=300&q=80"
                                alt="Car"
                                className="category-img"
                                style={{ right: '-20px', bottom: '-20px', width: '240px' }}
                            />
                        </Link>
                    </div>

                    {/* Recent Activity Placeholder */}
                    <div style={{ marginTop: '4rem' }}>
                        <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
                            <h2 className="heading-lg">Recent Activity</h2>
                            <button className="btn btn-ghost" style={{ fontSize: '0.9rem' }}>View All</button>
                        </div>

                        <div className="card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                            <div style={{ background: '#f3f4f6', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto' }}>
                                <Clock size={24} />
                            </div>
                            <p>No recent rides found. Start your first trip today!</p>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};
