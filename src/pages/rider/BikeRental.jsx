import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { mockApi } from '../../services/mockApi';
import { Button } from '../../components/ui/Button';
import { ArrowLeft } from 'lucide-react';

export const BikeRental = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ pickup: '', drop: '' });
    const [selectedBike, setSelectedBike] = useState(null);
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

    // High quality realistic images
    const bikes = [
        {
            id: 'b1',
            name: 'Honda Activa 6G',
            rate: 40,
            image: 'https://images.unsplash.com/photo-1623079400394-18402eePdb1b?q=80&w=600&auto=format&fit=crop',
            type: 'Scooter'
        },
        {
            id: 'b2',
            name: 'Bajaj Pulsar 150',
            rate: 60,
            image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=600&auto=format&fit=crop',
            type: 'Motorcycle'
        },
        {
            id: 'b3',
            name: 'Royal Enfield Classic',
            rate: 85,
            image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=600&auto=format&fit=crop',
            type: 'Cruiser'
        },
        {
            id: 'b4',
            name: 'Ather 450X',
            rate: 50,
            image: 'https://images.unsplash.com/photo-1626543454782-b7dca6805175?q=80&w=600&auto=format&fit=crop',
            type: 'Electric'
        },
    ];

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const calculateFare = () => {
        if (!formData.pickup || !formData.drop || !selectedBike) return;
        const distance = Math.floor(Math.random() * 10) + 2;
        setFare({ distance, amount: distance * selectedBike.rate });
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
                vehicleType: selectedBike.name,
                vehicleRate: selectedBike.rate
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

                {/* Left: Journey Details Form */}
                <div>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem', fontFamily: 'Poppins', fontWeight: 700, color: 'var(--primary-color)' }}>Rent a Bike</h1>
                    <p className="text-muted" style={{ marginBottom: '2rem' }}>Quality bikes for your daily commute.</p>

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

                    {selectedBike && (
                        <div className="card" style={{ marginTop: '2rem', border: '2px solid var(--accent-color)' }}>
                            <div className="flex-between">
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>{selectedBike.name}</h3>
                                <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--accent-color)' }}>₹{selectedBike.rate}/hr</span>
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

                {/* Right: Bike Catalog Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                    {bikes.map(bike => (
                        <div
                            key={bike.id}
                            onClick={() => { setSelectedBike(bike); setFare(null); }}
                            className="card"
                            style={{
                                padding: '0',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                border: selectedBike?.id === bike.id ? '2px solid var(--accent-color)' : '1px solid transparent',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            <div style={{ height: '180px', width: '100%', overflow: 'hidden', backgroundColor: '#f3f4f6' }}>
                                <img src={bike.image} alt={bike.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>

                            <div style={{ padding: '1.5rem' }}>
                                <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
                                    <span style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--text-muted)' }}>{bike.type}</span>
                                    <span style={{ fontWeight: 700, color: 'var(--accent-color)' }}>₹{bike.rate}<span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-muted)' }}>/hr</span></span>
                                </div>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--primary-color)', marginBottom: '1rem' }}>{bike.name}</h3>

                                <button className={`w-full btn ${selectedBike?.id === bike.id ? 'btn-primary' : 'btn-outline'}`} style={{ height: '40px', fontSize: '0.9rem' }}>
                                    {selectedBike?.id === bike.id ? 'Selected' : 'Rent Bike'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};
