import { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare, CheckCircle } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { mockApi } from '../services/mockApi';

export const Support = () => {
    const [formData, setFormData] = useState({ subject: '', message: '' });
    const [status, setStatus] = useState('idle'); // idle, sending, sent

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.subject || !formData.message) return;

        setStatus('sending');
        try {
            await mockApi.submitSupportForm(formData);
            setStatus('sent');
            setFormData({ subject: '', message: '' });
            setTimeout(() => setStatus('idle'), 5000);
        } catch (error) {
            alert('Failed to send message. Please try again.');
            setStatus('idle');
        }
    };

    return (
        <div className="container" style={{ padding: '4rem 1.5rem' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>

                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h1 className="heading-xl" style={{ marginBottom: '1rem' }}>Contact Support</h1>
                    <p className="text-muted" style={{ fontSize: '1.1rem' }}>
                        We're here to help! Reach out to us for any queries or assistance.
                    </p>
                </div>

                <div className="grid-cols-2" style={{ gap: '3rem', alignItems: 'start' }}>

                    {/* Contact Information Cards */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                            <div style={{ background: '#fff7ed', padding: '1rem', borderRadius: '50%', color: 'var(--accent-color)' }}>
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Email Us</h3>
                                <p className="text-muted">support@rideeasyecbe.com</p>
                            </div>
                        </div>

                        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                            <div style={{ background: '#eff6ff', padding: '1rem', borderRadius: '50%', color: 'var(--primary-color)' }}>
                                <Phone size={24} />
                            </div>
                            <div>
                                <h3 style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Call Us</h3>
                                <p className="text-muted">+91 98765 43210</p>
                            </div>
                        </div>

                        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                            <div style={{ background: '#f0fdf4', padding: '1rem', borderRadius: '50%', color: '#16a34a' }}>
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Visit Office</h3>
                                <p className="text-muted">123, Tech Park, Coimbatore, TN</p>
                            </div>
                        </div>
                    </div>

                    {/* Quick Message Form */}
                    <div className="card" style={{ padding: '2rem' }}>
                        {status === 'sent' ? (
                            <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                                <div style={{ color: '#16a34a', marginBottom: '1rem' }}>
                                    <CheckCircle size={48} style={{ margin: '0 auto' }} />
                                </div>
                                <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>Message Sent!</h2>
                                <p className="text-muted">We'll get back to you shortly.</p>
                                <Button onClick={() => setStatus('idle')} className="btn-outline" style={{ marginTop: '1.5rem' }}>Send Another</Button>
                            </div>
                        ) : (
                            <>
                                <h2 className="heading-lg" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <MessageSquare size={20} /> Send a Message
                                </h2>
                                <form onSubmit={handleSubmit}>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                        <Input
                                            label="Subject"
                                            placeholder="How can we help?"
                                            value={formData.subject}
                                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                            required
                                        />
                                        <div className="form-group">
                                            <label className="form-label">Message</label>
                                            <textarea
                                                className="form-input"
                                                style={{ height: '120px', paddingTop: '1rem', resize: 'none' }}
                                                placeholder="Describe your issue..."
                                                value={formData.message}
                                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                                required
                                            ></textarea>
                                        </div>
                                        <Button
                                            type="submit"
                                            className="w-full btn-primary"
                                            disabled={status === 'sending'}
                                        >
                                            {status === 'sending' ? 'Sending...' : 'Send Message'}
                                        </Button>
                                    </div>
                                </form>
                            </>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
};
