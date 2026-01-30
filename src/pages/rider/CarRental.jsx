import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { mockApi } from '../../services/mockApi';
import { Button } from '../../components/ui/Button';
import { ArrowLeft } from 'lucide-react';

export const CarRental = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ pickup: '', drop: '' });
    const [selectedCar, setSelectedCar] = useState(null);
    const [fare, setFare] = useState(null);
    const [loading, setLoading] = useState(false);

    // Coimbatore Locations
    const locations = [
        "Gandhipuram",
        "Ukkadam",
        "RS Puram",
        "Peelamedu",
        "Coimbatore Airport",
        "Railway Station",
        "Saravanampatti",
        "Singanallur",
        "Town Hall",
        "Podanur"
    ];

    // High quality realistic car images
    const cars = [
        {
            id: 'c1',
            name: 'Maruti Suzuki Swift',
            rate: 180,
            image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=600&q=80',
            features: 'Hatchback • 4 Seater'
        },
        {
            id: 'c2',
            name: 'Hyundai City',
            rate: 220,
            image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=600&q=80',
            features: 'Sedan • 4 Seater'
        },
        {
            id: 'c3',
            name: 'Toyota Innova Crysta',
            rate: 350,
            image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=600&q=80',
            features: 'SUV • 7 Seater'
        },
        {
            id: 'c4',
            name: 'Mahindra Thar',
            rate: 500,
            image: 'https://images.unsplash.com/photo-1626071591873-41bbd932313e?auto=format&fit=crop&w=600&q=80',
            features: 'Off-road • 4 Seater'
        },
    ];

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const calculateFare = () => {
        if (!formData.pickup || !formData.drop || !selectedCar) return;
        const distance = Math.floor(Math.random() * 10) + 2;
        setFare({ distance, amount: distance * (selectedCar.rate / 10) }); // Approximation logic
    };

    const handleBooking = async () => {
        setLoading(true);
        try {
            await mockApi.bookRide({
                ...formData,
                userId: user.id,
                userName: user.name,
                fare: fare.amount,
                distance: fare.distance,
                vehicleType: selectedCar.name,
                vehicleRate: selectedCar.rate
            });
            navigate('/rider');
        } catch (error) { alert('Booking failed'); }
        finally { setLoading(false); }
    };

    return (
        <div className="container" style={{ padding: '2rem 1.5rem' }}>
            <button onClick={() => navigate('/rider')} className="btn btn-ghost" style={{ marginBottom: '1.5rem', paddingLeft: 0 }}>
                <ArrowLeft size={20} style={{ marginRight: '0.5rem' }} /> Back to Dashboard
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '3rem', alignItems: 'start' }}>

                {/* Left: Journey Details */}
                <div>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem', fontFamily: 'Poppins', fontWeight: 700, color: 'var(--primary-color)' }}>Rent a Car</h1>
                    <p className="text-muted" style={{ marginBottom: '2rem' }}>Comfortable and self-driven cars for your trips.</p>

                    <div className="card" style={{ padding: '2rem' }}>
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem' }}>Trip Details</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                            <div className="form-group">
                                <label className="form-label text-sm font-semibold mb-1 block">Pickup Location</label>
                                <select
                                    name="pickup"
                                    value={formData.pickup}
                                    onChange={handleChange}
                                    className="form-select"
                                >
                                    <option value="">Select Pickup Location</option>
                                    {locations.map(loc => (
                                        <option key={loc} value={loc}>{loc}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label text-sm font-semibold mb-1 block">Drop Location</label>
                                <select
                                    name="drop"
                                    value={formData.drop}
                                    onChange={handleChange}
                                    className="form-select"
                                >
                                    <option value="">Select Drop Location</option>
                                    {locations.map(loc => (
                                        <option key={loc} value={loc}>{loc}</option>
                                    ))}
                                </select>
                            </div>

                        </div>
                    </div>

                    {selectedCar && (
                        <div className="card" style={{ marginTop: '2rem', border: '2px solid var(--accent-color)' }}>
                            <div className="flex-between">
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>{selectedCar.name}</h3>
                                <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--accent-color)' }}>₹{selectedCar.rate}/hr</span>
                            </div>
                            {fare ? (
                                <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
                                    <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
                                        <span className="text-muted">Distance (Est.)</span>
                                        <span style={{ fontWeight: 600 }}>{fare.distance} km</span>
                                    </div>
                                    <div className="flex-between">
                                        <span className="text-muted">Total Fare</span>
                                        <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary-color)' }}>₹{fare.amount}</span>
                                    </div>
                                    <Button onClick={handleBooking} disabled={loading} className="w-full btn-primary" style={{ marginTop: '1.5rem' }}>
                                        {loading ? 'Confirming...' : 'Confirm Booking'}
                                    </Button>
                                </div>
                            ) : (
                                <Button onClick={calculateFare} disabled={!formData.pickup || !formData.drop} className="w-full btn-primary" style={{ marginTop: '1.5rem' }}>
                                    Calculate Estimate
                                </Button>
                            )}
                        </div>
                    )}
                </div>

                {/* Right: Car Catalog */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                    {cars.map(car => (
                        <div
                            key={car.id}
                            onClick={() => { setSelectedCar(car); setFare(null); }}
                            className="card"
                            style={{
                                padding: '0',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                border: selectedCar?.id === car.id ? '2px solid var(--accent-color)' : '1px solid transparent',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            <div style={{ height: '180px', width: '100%', overflow: 'hidden', backgroundColor: '#f3f4f6' }}>
                                <img src={car.image} alt={car.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>

                            <div style={{ padding: '1.5rem' }}>
                                <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
                                    <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)' }}>{car.features}</span>
                                    <span style={{ fontWeight: 700, color: 'var(--accent-color)' }}>₹{car.rate}<span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-muted)' }}>/hr</span></span>
                                </div>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary-color)', marginBottom: '1rem' }}>{car.name}</h3>

                                <button className={`w-full btn ${selectedCar?.id === car.id ? 'btn-primary' : 'btn-outline'}`} style={{ height: '40px', fontSize: '0.9rem' }}>
                                    {selectedCar?.id === car.id ? 'Selected' : 'Rent Car'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};
