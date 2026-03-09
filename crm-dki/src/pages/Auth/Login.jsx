import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, LayoutDashboard, Github, Chrome, Apple } from 'lucide-react';
import './Auth.css';

// Slider Component
const AuthSlider = () => {
    const slides = [
        {
            title: "Manage your team effortlessly.",
            desc: "Streamline operations, track performance, and boost productivity with our comprehensive dashboard."
        },
        {
            title: "Track real-time analytics.",
            desc: "Get insights that matter. Visualize your data and make informed decisions instantly."
        },
        {
            title: "Secure and Scalable.",
            desc: "Enterprise-grade security for your data, built to grow with your business."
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

export default function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Login attempt:', formData);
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
                        <h1 className="auth-title">Welcome Back</h1>
                        <p className="auth-subtitle">Please enter your details to sign in.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="auth-form">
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
                                    placeholder="Enter your password"
                                    required
                                />
                            </div>
                        </div>

                        <div className="auth-options">
                            <label className="remember-me">
                                <div className="switch-wrapper">
                                    <input type="checkbox" className="switch-input" />
                                    <span className="switch-slider"></span>
                                </div>
                                <span>Remember me</span>
                            </label>
                            <a href="#" className="forgot-password-link">Forgot Password?</a>
                        </div>

                        <button type="submit" className="auth-submit-btn">
                            Log In
                        </button>
                    </form>

                    {/* Social Login Commented Out */}
                    {/* <div className="social-login">
                        <div className="social-divider">Or Login With</div>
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
                        Don't have an account?
                        <Link to="/signup" className="auth-link">Register Now</Link>
                    </div>

                    <div className="copyright-text">
                        © {new Date().getFullYear()} CRM DKI Enterprises.
                    </div>
                </div>

                {/* Right Side */}
                <AuthSlider />
            </div>
        </div>
    );
}
