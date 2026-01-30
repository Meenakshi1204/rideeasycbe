import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { mockApi } from '../../services/mockApi';
import { Button } from '../../components/ui/Button';

export const DriverDashboard = () => {
    const { user } = useAuth();
    const [activeRide, setActiveRide] = useState(null);
    const [requestedRides, setRequestedRides] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let interval;
        const fetchRides = async () => {
            try {
                const rides = await mockApi.getMyRides(user.id, 'driver');
                const myActive = rides.find(r => (r.status === 'Assigned' || r.status === 'Started') && r.driverId === user.id);
                const available = !myActive ? rides.filter(r => r.status === 'Requested') : [];
                setActiveRide(myActive);
                setRequestedRides(available);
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

    const handleAction = async (rideId, statusType) => {
        let status = statusType === 'accept' ? 'Assigned' : statusType === 'start' ? 'Started' : 'Completed';
        try {
            await mockApi.updateRideStatus(rideId, status, user.id);
        } catch (err) {
            alert('Action failed');
        }
    };

    if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>;

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <h1 className="heading-xl">Driver Portal</h1>

                {activeRide && (
                    <div className="card">
                        <div className="flex-between" style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)', marginBottom: '1rem' }}>
                            <span className="text-sm" style={{ fontWeight: 500, textTransform: 'uppercase' }}>Current Ride</span>
                            <span className="badge badge-blue">{activeRide.status}</span>
                        </div>
                        <div className="grid-cols-2">
                            <div>
                                <label className="text-sm">Pickup</label>
                                <p style={{ fontWeight: 500 }}>{activeRide.pickup}</p>
                            </div>
                            <div>
                                <label className="text-sm">Drop</label>
                                <p style={{ fontWeight: 500 }}>{activeRide.drop}</p>
                            </div>
                        </div>
                        <div style={{ marginTop: '1rem' }}>
                            {activeRide.status === 'Assigned' && <Button onClick={() => handleAction(activeRide.id, 'start')}>Start Ride</Button>}
                            {activeRide.status === 'Started' && <Button onClick={() => handleAction(activeRide.id, 'complete')} style={{ backgroundColor: 'var(--success-color)' }}>Complete Ride</Button>}
                        </div>
                    </div>
                )}

                {!activeRide && (
                    <div>
                        <h2 className="heading-lg mb-4">Available Requests</h2>
                        {requestedRides.length === 0 ? (
                            <div className="card text-center" style={{ color: 'var(--text-muted)' }}>
                                No new ride requests.
                            </div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {requestedRides.map(ride => (
                                    <div key={ride.id} className="card-sm flex-between" style={{ border: '1px solid var(--border-color)', background: 'white', borderRadius: 'var(--radius)' }}>
                                        <div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                <span style={{ fontWeight: 600 }}>₹{ride.fare}</span>
                                                <span className="text-sm">• {ride.distance} km</span>
                                            </div>
                                            <p className="text-sm" style={{ marginTop: '4px' }}>{ride.pickup} → {ride.drop}</p>
                                        </div>
                                        <div>
                                            <Button variant="outline" onClick={() => handleAction(ride.id, 'accept')}>Accept</Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};
