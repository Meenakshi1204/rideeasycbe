import { useState, useEffect } from 'react';
import { mockApi } from '../../services/mockApi';

export const AdminDashboard = () => {
    const [rides, setRides] = useState([]);
    const [stats, setStats] = useState({ total: 0, revenue: 0 });

    useEffect(() => {
        const fetch = async () => {
            const all = await mockApi.getMyRides(null, 'admin');
            setRides(all);
            const completed = all.filter(r => r.status === 'Completed');
            setStats({
                total: all.length,
                revenue: completed.reduce((acc, c) => acc + c.fare, 0)
            });
        };
        fetch();
    }, []);

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <h1 className="heading-xl">Admin Dashboard</h1>

                <div className="grid-cols-2">
                    <div className="card">
                        <p className="text-sm" style={{ fontWeight: 500 }}>Total Rides</p>
                        <p className="heading-xl" style={{ marginTop: '5px' }}>{stats.total}</p>
                    </div>
                    <div className="card">
                        <p className="text-sm" style={{ fontWeight: 500 }}>Total Revenue</p>
                        <p className="heading-xl" style={{ marginTop: '5px' }}>₹{stats.revenue}</p>
                    </div>
                </div>

                <div className="table-container bg-surface">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>User</th>
                                <th>Status</th>
                                <th className="text-right">Fare</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rides.map(ride => (
                                <tr key={ride.id}>
                                    <td>{new Date(ride.createdAt).toLocaleDateString()}</td>
                                    <td>{ride.userName}</td>
                                    <td>
                                        <span className={`badge ${ride.status === 'Completed' ? 'badge-green' : 'badge-default'}`}>
                                            {ride.status}
                                        </span>
                                    </td>
                                    <td className="text-right" style={{ fontWeight: 500 }}>₹{ride.fare}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
