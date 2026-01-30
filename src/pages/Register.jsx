import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export const Register = () => {
    const navigate = useNavigate();
    const { register, googleSignIn } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobile: '',
        password: '',
        role: 'rider',
        companyId: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await register(formData);
            navigate('/rider'); // Direct to dashboard after successful reg
        } catch (err) {
            console.error(err);
            setError(err.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignIn = async () => {
        try {
            const user = await googleSignIn();
            navigate('/rider');
        } catch (err) {
            console.error(err);
            setError('Google Sign-In failed.');
        }
    };

    return (
        <div className="centered-layout" style={{ margin: '2rem 0' }}>
            <div className="card auth-card">
                <div className="text-center mb-4">
                    <h1 className="heading-xl">Create Account</h1>
                    <p className="text-sm">Join RideEasyECbe today</p>
                </div>

                {error && <div style={{ color: 'red', marginBottom: '1rem', fontSize: '0.9rem', textAlign: 'center' }}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <Input
                        label="Full Name"
                        name="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <Input
                        label="Email Address"
                        name="email"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <Input
                        label="Mobile Number"
                        name="mobile"
                        placeholder="+91 98765 43210"
                        value={formData.mobile}
                        onChange={handleChange}
                        required
                    />

                    <div className="form-group">
                        <label className="form-label">Account Type</label>
                        <select
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            className="form-select"
                        >
                            <option value="rider">Rider / Student</option>
                            <option value="driver">Driver</option>
                            <option value="admin">Corporate Admin</option>
                        </select>
                    </div>

                    {formData.role === 'admin' && (
                        <Input
                            label="Company ID"
                            name="companyId"
                            value={formData.companyId}
                            onChange={handleChange}
                            placeholder="Enter Company ID"
                        />
                    )}

                    <Input
                        label="Password"
                        name="password"
                        type="password"
                        placeholder="Create a strong password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                    <Button type="submit" className="w-full mt-4" disabled={loading}>
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </Button>

                    <div style={{ margin: '1.5rem 0', textAlign: 'center', position: 'relative' }}>
                        <span style={{ background: 'white', padding: '0 0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem', position: 'relative', zIndex: 1 }}>Or continue with</span>
                        <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', background: 'var(--border-color)', zIndex: 0 }}></div>
                    </div>

                    <button type="button" onClick={handleGoogleSignIn} className="btn-google w-full" style={{ height: '48px', borderRadius: '0.5rem', fontWeight: 500 }}>
                        <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" style={{ width: '20px' }} />
                        Sign in with Google
                    </button>

                    <p className="text-center text-sm mt-4">
                        Already have an account? <Link to="/login" className="link-primary">Log in</Link>
                    </p>
                </form>
            </div>
        </div>
    );
};
