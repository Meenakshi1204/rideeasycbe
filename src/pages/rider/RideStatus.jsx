export const RideStatus = ({ ride }) => {
    const steps = ['Requested', 'Assigned', 'Started', 'Completed'];
    const currentStep = steps.indexOf(ride.status);

    return (
        <div className="card">
            <div className="flex-between mb-4">
                <div>
                    <span className="text-sm" style={{ fontWeight: 600, textTransform: 'uppercase' }}>Ride ID: #{ride.id.slice(-4)}</span>
                    <div className="heading-lg" style={{ marginTop: '0.25rem' }}>₹{ride.fare}</div>
                </div>
                <span className="badge badge-default">
                    {ride.vehicleType}
                </span>
            </div>

            <div style={{ marginBottom: '2rem', display: 'flex', gap: '1rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '5px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#9ca3af' }}></div>
                    <div style={{ width: '2px', height: '24px', background: '#e5e7eb', margin: '4px 0' }}></div>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary-color)' }}></div>
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                        <p className="text-sm" style={{ fontWeight: 500 }}>PICKUP</p>
                        <p style={{ fontWeight: 500 }}>{ride.pickup}</p>
                    </div>
                    <div>
                        <p className="text-sm" style={{ fontWeight: 500 }}>DROP</p>
                        <p style={{ fontWeight: 500 }}>{ride.drop}</p>
                    </div>
                </div>
            </div>

            {/* Progress Bar */}
            <div>
                <div style={{ height: '8px', background: '#f3f4f6', borderRadius: '4px', overflow: 'hidden', marginBottom: '8px' }}>
                    <div style={{ width: `${((currentStep + 1) / 4) * 100}%`, height: '100%', background: 'var(--primary-color)', transition: 'width 0.5s' }}></div>
                </div>
                <div className="flex-between text-sm">
                    <span>Requested</span>
                    <span style={{ color: currentStep >= 1 ? 'var(--primary-color)' : '' }}>Assigned</span>
                    <span style={{ color: currentStep >= 2 ? 'var(--primary-color)' : '' }}>In Progress</span>
                    <span style={{ color: currentStep >= 3 ? 'var(--success-color)' : '' }}>Completed</span>
                </div>
            </div>
        </div>
    );
};
