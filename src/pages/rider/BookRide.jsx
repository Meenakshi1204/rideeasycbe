import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { mockApi } from '../../services/mockApi';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export const BookRide = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        pickup: '',
        drop: '',
    });
    const [selectedVehicle, setSelectedVehicle] = useState(null);
    const [activeCategory, setActiveCategory] = useState('bikes'); // 'bikes' or 'cars'
    const [fare, setFare] = useState(null);
    const [loading, setLoading] = useState(false);

    const vehicles = {
        bikes: [
            { id: 'b1', name: 'Honda Activa', rate: 10, image: '🛵' },
            { id: 'b2', name: 'Bajaj Pulsar', rate: 12, image: '🏍️' },
            { id: 'b3', name: 'Royal Enfield', rate: 15, image: '🏍️' },
            { id: 'b4', name: 'Ather 450X', rate: 11, image: '⚡' },
        ],
        cars: [
            { id: 'c1', name: 'Suzuki Swift', rate: 18, image: '🚗' },
            { id: 'c2', name: 'Honda City', rate: 22, image: '🚙' },
            { id: 'c3', name: 'Toyota Innova', rate: 25, image: '🚐' },
            { id: 'c4', name: 'Mahindra Thar', rate: 30, image: '🚙' },
        ]
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setFare(null);
    };

    const handleVehicleSelect = (vehicle) => {
        setSelectedVehicle(vehicle);
        setFare(null);
    };

    const calculateFare = () => {
        if (!formData.pickup || !formData.drop || !selectedVehicle) return;
        const distance = Math.floor(Math.random() * 13) + 2;
        setFare({ distance, amount: distance * selectedVehicle.rate });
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
                vehicleType: selectedVehicle.name, // Display name instead of generic type
                vehicleRate: selectedVehicle.rate
            });
            navigate('/rider');
        } catch (error) {
            alert('Booking failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="centered-layout" style={{ alignItems: 'flex-start', paddingTop: '2rem' }}>
            <div className="card" style={{ width: '100%', maxWidth: '800px' }}>
                <h1 className="heading-lg mb-4">Book a Ride</h1>

                <div className="grid-cols-2" style={{ alignItems: 'start', gap: '2rem' }}>
                    {/* Left Column: Form */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <Input
                            label="Pickup Location"
                            name="pickup"
                            placeholder="Current location"
                            value={formData.pickup}
                            onChange={handleChange}
                        />
                        <Input
                            label="Drop Location"
                            name="drop"
                            placeholder="Destination"
                            value={formData.drop}
                            onChange={handleChange}
                        />

                        {fare ? (
                            <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }}>
                                <div className="flex-between">
                                    <span className="text-sm">Distance</span>
                                    <span style={{ fontWeight: 600 }}>{fare.distance} km</span>
                                </div>
                                <div className="flex-between" style={{ marginTop: '0.5rem' }}>
                                    <span className="text-sm">Rate</span>
                                    <span style={{ fontWeight: 600 }}>₹{selectedVehicle.rate}/km</span>
                                </div>
                                <div className="flex-between" style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
                                    <span style={{ fontWeight: 600 }}>Total Fare</span>
                                    <span className="heading-lg" style={{ color: 'var(--primary-color)' }}>₹{fare.amount}</span>
                                </div>
                            </div>
                        ) : (
                            <Button variant="secondary" onClick={calculateFare} disabled={!formData.pickup || !formData.drop || !selectedVehicle} className="w-full">
                                Calculate Details
                            </Button>
                        )}

                        {fare && (
                            <Button onClick={handleBooking} disabled={loading} className="w-full">
                                {loading ? 'Confirming...' : 'Confirm Booking'}
                            </Button>
                        )}
                    </div>

                    {/* Right Column: Vehicle Selection */}
                    <div>
                        <label className="form-label" style={{ display: 'block', marginBottom: '1rem' }}>Select Vehicle</label>

                        {/* Category Toggles */}
                        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                            <button
                                onClick={() => setActiveCategory('bikes')}
                                className={`btn ${activeCategory === 'bikes' ? 'btn-primary' : 'btn-outline'}`}
                                style={{ flex: 1 }}
                            >
                                Bikes
                            </button>
                            <button
                                onClick={() => setActiveCategory('cars')}
                                className={`btn ${activeCategory === 'cars' ? 'btn-primary' : 'btn-outline'}`}
                                style={{ flex: 1 }}
                            >
                                Cars
                            </button>
                        </div>

                        {/* Vehicle Options Grid */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            {vehicles[activeCategory].map(vehicle => (
                                <button
                                    key={vehicle.id}
                                    onClick={() => handleVehicleSelect(vehicle)}
                                    style={{
                                        padding: '1rem',
                                        borderRadius: '0.75rem',
                                        border: selectedVehicle?.id === vehicle.id ? '2px solid var(--primary-color)' : '1px solid var(--border-color)',
                                        backgroundColor: selectedVehicle?.id === vehicle.id ? '#eff6ff' : 'white',
                                        cursor: 'pointer',
                                        textAlign: 'center',
                                        transition: 'all 0.2s',
                                        boxShadow: 'var(--shadow-sm)'
                                    }}
                                >
                                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{vehicle.image}</div>
                                    <div style={{ fontWeight: 600, fontSize: '0.9rem', color: selectedVehicle?.id === vehicle.id ? 'var(--primary-color)' : 'inherit' }}>
                                        {vehicle.name}
                                    </div>
                                    <div className="text-sm" style={{ marginTop: '2px' }}>₹{vehicle.rate}/km</div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
