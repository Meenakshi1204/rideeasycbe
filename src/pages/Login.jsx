import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login, googleSignIn } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSuccess = (user) => {
        if (user.role === 'rider') navigate('/rider');
        else if (user.role === 'driver') navigate('/driver');
        else if (user.role === 'admin') navigate('/admin');
        else navigate('/rider'); // Default fallback
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const res = await login(formData.email, formData.password);
            handleSuccess({ role: 'rider', ...res.user }); // Ideally role comes from context/firestore
        } catch (err) {
            console.error(err);
            setError('Invalid email or password.');
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignIn = async () => {
        try {
            const user = await googleSignIn();
            handleSuccess(user); // Role will be fetched in context
        } catch (err) {
            console.error(err);
            setError('Google Sign-In failed.');
        }
    };

    return (
        <div className="centered-layout">
            <div className="card auth-card">
                <div className="text-center mb-4">
                    <h1 className="heading-xl">Welcome Back</h1>
                    <p className="text-sm">Sign in to your RideEasy account</p>
                </div>

                {error && <div style={{ color: 'red', marginBottom: '1rem', fontSize: '0.9rem', textAlign: 'center' }}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <Input
                        label="Email Address"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <div className="form-group">
                        <Input
                            label="Password"
                            name="password"
                            type="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                        <div className="text-right">
                            <a href="#" className="link-primary text-sm">Forgot password?</a>
                        </div>
                    </div>

                    <Button type="submit" className="w-full mt-4" disabled={loading}>
                        {loading ? 'Signing In...' : 'Sign In'}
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
                        Don't have an account? <Link to="/register" className="link-primary">Create one</Link>
                    </p>
                </form>
            </div>
        </div>
    );
};
