import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, LayoutDashboard } from 'lucide-react';
import './Auth.css';

// Reusing Slider Component (Ideally should be a separate file, but keeping here for simplicity as per current structure)
const AuthSlider = () => {
    const slides = [
        {
            title: "Join our growing community.",
            desc: "Connect with thousands of businesses scaling their operations with us."
        },
        {
            title: "Start your 14-day free trial.",
            desc: "Experience the full power of our CRM with no commitment required."
        },
        {
            title: "Seamless Integration.",
            desc: "Works with all your favorite tools out of the box."
        }
    ];

    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="auth-right">
            <div className="slider-bg-image slider-bg-default"></div>
            <div className="slider-overlay"></div>

            <div className="slider-content">
                <div className="slider-text-wrapper">
                    <h2 className="slider-title">{slides[currentSlide].title}</h2>
                    <p className="slider-desc">{slides[currentSlide].desc}</p>
                </div>

                <div className="slider-showcase">
                    <img src="/login_Dashboardimg.png" alt="Dashboard Preview" className="slider-main-img" />
                </div>

                {/* <div className="slider-dots">
                    {slides.map((_, idx) => (
                        <div
                            key={idx}
                            className={`dot ${currentSlide === idx ? 'active' : ''}`}
                            onClick={() => setCurrentSlide(idx)}
                        />
                    ))}
                </div> */}
            </div>
        </div>
    );
};

export default function Signup() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Signup attempt:', formData);
        navigate('/dashboard');
    };

    return (
        <div className="auth-container">
            <div className="auth-wrapper">
                {/* Left Side */}
                <div className="auth-left">
                    <div className="auth-logo-row">
                        <LayoutDashboard size={28} />
                        <span>CRM DKI</span>
                    </div>

                    <div className="auth-header text-left mb-8">
                        <h1 className="auth-title">Create Account</h1>
                        <p className="auth-subtitle">Join us and streamline your workflow.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group">
                            <label className="form-label">Full Name</label>
                            <div className="form-input-wrapper">
                                <User size={18} className="form-input-icon" />
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="form-input"
                                    placeholder="John Doe"
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <div className="form-input-wrapper">
                                <Mail size={18} className="form-input-icon" />
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="form-input"
                                    placeholder="name@company.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <div className="form-input-wrapper">
                                <Lock size={18} className="form-input-icon" />
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="form-input"
                                    placeholder="Create a password"
                                    required
                                />
                            </div>
                        </div>

                        <button type="submit" className="auth-submit-btn">
                            Create Account
                        </button>
                    </form>

                    {/* <div className="social-login">
                        <div className="social-divider">Or Register With</div>
                        <div className="social-btn-row">
                            <button className="social-btn">
                                <span className="social-icon-google">G</span> Google
                            </button>
                            <button className="social-btn">
                                <span className="social-icon-apple"></span> Apple
                            </button>
                        </div>
                    </div> */}

                    <div className="auth-footer mt-auto pt-4">
                        Already have an account?
                        <Link to="/login" className="auth-link">Sign In</Link>
                    </div>
                </div>

                {/* Right Side */}
                <AuthSlider />
            </div>
        </div>
    );
}
