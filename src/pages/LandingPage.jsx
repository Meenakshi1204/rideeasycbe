import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { ArrowRight, Sparkles } from 'lucide-react';

export const LandingPage = () => {
    return (
        <div className="min-h-[90vh] bg-surface flex items-center overflow-hidden relative">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    {/* Left Content */}
                    <div className="max-w-2xl">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-50 rounded-full border border-yellow-100 mb-8">
                            <span className="text-lg">🚀</span>
                            <span className="text-sm font-bold text-yellow-700 tracking-wide">Smart Commuting for Everyone</span>
                        </div>

                        {/* Heading */}
                        <h1 className="text-5xl lg:text-7xl font-extrabold text-dark leading-[1.1] mb-6 tracking-tight">
                            Your Ride,<br />
                            <span className="text-primary">Fixed Price.</span><br />
                            <span className="text-secondary">Zero Hassle.</span>
                        </h1>

                        {/* Description */}
                        <p className="text-lg text-gray mb-10 leading-relaxed max-w-lg">
                            Reliable rides for students and professionals in Coimbatore.
                            Transparent pricing, no surge charges, and safe travel.
                        </p>

                        {/* Buttons */}
                        <div className="flex flex-wrap gap-4">
                            <Link to="/login">
                                <Button className="px-8 py-4 bg-primary text-white text-lg font-bold rounded-xl shadow-xl shadow-blue-200 hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center gap-2">
                                    Get Started <ArrowRight size={20} />
                                </Button>
                            </Link>
                            <Link to="/register">
                                <Button className="px-8 py-4 bg-white text-dark border-2 border-slate-100 text-lg font-bold rounded-xl hover:bg-slate-50 hover:border-slate-200 transition-all">
                                    Learn More
                                </Button>
                            </Link>
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="relative hidden lg:block">
                        {/* Glow Effect */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-teal-100/50 to-blue-100/50 blur-3xl rounded-full -z-10"></div>

                        {/* Image Card */}
                        <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white rotate-2 hover:rotate-0 transition-transform duration-500 ease-out">
                            <img
                                src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                                alt="Driving"
                                className="w-full h-auto object-cover"
                            />
                        </div>

                        {/* Floating Element (Optional - sticking to image fidelity mostly) */}
                        <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl border border-slate-50 animate-bounce delay-700">
                            <div className="flex items-center gap-3">
                                <div className="bg-green-100 p-2 rounded-full text-green-600">
                                    <Sparkles size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 font-bold uppercase">Savings</p>
                                    <p className="text-lg font-bold text-dark">₹450 Saved</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};
