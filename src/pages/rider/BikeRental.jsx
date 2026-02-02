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
    const [bookingStatus, setBookingStatus] = useState('idle'); // idle, booking, success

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
        "Podanur",
        "Tidel Park",
        "Brookefields Mall",
        "Prozone Mall",
        "Vadavalli"
    ];

    const mockDriver = {
        name: "Arun Kumar",
        phone: "+91 98450 12345",
        rating: "4.8 ⭐",
        vehicleNo: "TN 37 BW 4567"
    };

    // High quality realistic images
    const bikes = [
        {
            id: 'b1',
            name: 'Honda Activa 6G',
            rate: 40,
            image: '/images/honda activa.jpeg',
            type: 'Scooter'
        },
        {
            id: 'b2',
            name: 'Bajaj Pulsar 150',
            rate: 60,
            image: '/images/bajaj.jpeg',
            type: 'Motorcycle'
        },
        {
            id: 'b3',
            name: 'Royal Enfield Classic',
            rate: 85,
            image: '/images/royal enfield.jpg',
            type: 'Cruiser'
        },
        {
            id: 'b4',
            name: 'Ather 450X',
            rate: 50,
            image: '/images/ather450x.jpeg',
            type: 'Electric'
        },
        {
            id: 'b5',
            name: 'Yamaha R15 V4',
            rate: 100,
            image: '/images/r15v42.jpg',
            type: 'Sports'
        },
        {
            id: 'b6',
            name: 'TVS Jupiter 125',
            rate: 45,
            image: '/images/tvs jupiter.jpeg',
            type: 'Scooter'
        },
        {
            id: 'b7',
            name: 'RE Himalayan',
            rate: 120,
            image: '/images/re himalayan.jpeg',
            type: 'Adventure'
        },
        {
            id: 'b8',
            name: 'KTM Duke 200',
            rate: 110,
            image: 'https://commons.wikimedia.org/wiki/Special:FilePath/KTM_DUKE_200.jpg',
            type: 'Sports'
        }
    ];

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const calculateFare = () => {
        if (!formData.pickup || !formData.drop || !selectedBike) return;
        const distance = Math.floor(Math.random() * 10) + 2;
        setFare({ distance, amount: distance * selectedBike.rate });
    };

    const handleBooking = async () => {
        setLoading(true);
        setBookingStatus('booking');

        // Simulated 2-second completion delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        try {
            await mockApi.bookRide({
                ...formData,
                userId: user.uid,
                userName: user.name,
                fare: fare.amount,
                distance: fare.distance,
                vehicleType: selectedBike.name,
                vehicleRate: selectedBike.rate,
                driver: mockDriver
            });
            setBookingStatus('success');
        } catch (error) {
            alert('Booking failed');
            setBookingStatus('idle');
        } finally {
            setLoading(false);
        }
    };

    if (bookingStatus === 'success') {
        return (
            <div className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
                <div className="card" style={{ maxWidth: '600px', margin: '0 auto', padding: '3rem' }}>
                    <div style={{ color: '#16a34a', marginBottom: '1.5rem' }}>
                        <div style={{ background: '#f0fdf4', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}>
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        </div>
                    </div>

                    <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary-color)', marginBottom: '1rem' }}>Booking Confirmed!</h1>
                    <p className="text-muted" style={{ fontSize: '1.1rem', marginBottom: '2.5rem' }}>Thanks for booking with <span style={{ color: 'var(--accent-color)', fontWeight: 600 }}>RideEasyECbe</span>. Your ride is on its way!</p>

                    <div style={{ textAlign: 'left', background: '#f9fafb', padding: '2rem', borderRadius: '1rem', marginBottom: '2rem' }}>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', borderBottom: '1px solid #e5e7eb', paddingBottom: '0.5rem' }}>Driver Details</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div>
                                <p className="text-muted" style={{ fontSize: '0.85rem', marginBottom: '0.25rem' }}>Driver Name</p>
                                <p style={{ fontWeight: 600 }}>{mockDriver.name}</p>
                            </div>
                            <div>
                                <p className="text-muted" style={{ fontSize: '0.85rem', marginBottom: '0.25rem' }}>Rating</p>
                                <p style={{ fontWeight: 600 }}>{mockDriver.rating}</p>
                            </div>
                            <div>
                                <p className="text-muted" style={{ fontSize: '0.85rem', marginBottom: '0.25rem' }}>Vehicle Number</p>
                                <p style={{ fontWeight: 600 }}>{mockDriver.vehicleNo}</p>
                            </div>
                            <div>
                                <p className="text-muted" style={{ fontSize: '0.85rem', marginBottom: '0.25rem' }}>Phone</p>
                                <p style={{ fontWeight: 600 }}>{mockDriver.phone}</p>
                            </div>
                        </div>
                    </div>

                    <div style={{ textAlign: 'left', background: '#fff7ed', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #ffedd5', marginBottom: '2.5rem' }}>
                        <div className="flex-between">
                            <span style={{ fontWeight: 600, color: '#9a3412' }}>Payment Method</span>
                            <span style={{ fontWeight: 700, color: 'var(--accent-color)' }}>Pay on Trip (Cash/UPI)</span>
                        </div>
                    </div>

                    <Button onClick={() => navigate('/rider')} className="btn-primary w-full" style={{ padding: '1.25rem' }}>
                        Go to Dashboard
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '2rem 1.5rem' }}>
            {bookingStatus === 'booking' && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(255,255,255,0.9)', zIndex: 1000, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ width: '50px', height: '50px', border: '4px solid #f3f3f3', borderTop: '4px solid var(--accent-color)', borderRadius: '50%', marginBottom: '1.5rem', animation: 'spin 1s linear infinite' }}></div>
                    <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary-color)' }}>Processing Your Booking...</h2>
                    <p className="text-muted">Just a moment while we assign your ride.</p>
                </div>
            )}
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
