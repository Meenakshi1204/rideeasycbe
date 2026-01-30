import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

export const Support = () => {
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
                        <h2 className="heading-lg" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <MessageSquare size={20} /> Send a Message
                        </h2>
                        <form onSubmit={(e) => e.preventDefault()}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <Input label="Subject" placeholder="How can we help?" />
                                <div className="form-group">
                                    <label className="form-label">Message</label>
                                    <textarea
                                        className="form-input"
                                        style={{ height: '120px', paddingTop: '1rem', resize: 'none' }}
                                        placeholder="Describe your issue..."
                                    ></textarea>
                                </div>
                                <Button className="w-full btn-primary">Send Message</Button>
                            </div>
                        </form>
                    </div>

                </div>
            </div>
        </div>
    );
};
