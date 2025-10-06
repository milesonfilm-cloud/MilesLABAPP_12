import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { MilesLogo } from '../components/Header';
import { Icon } from '../components/Icon';

const Register: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await register(name, email, password);
            navigate('/home');
        } catch (err: any) {
            setError(err.message || 'Failed to create an account.');
        }
        setLoading(false);
    };

    const inputClass = "w-full bg-white/40 dark:bg-dark-card backdrop-blur-xl border border-white/20 dark:border-dark-border rounded-2xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-accent dark:focus:ring-dark-accent text-light-text dark:text-dark-text placeholder:text-muted-text/80 dark:placeholder:text-dark-muted-text/80 transition-shadow";
    const labelClass = "block text-sm font-medium text-muted-text dark:text-dark-muted-text mb-2 uppercase tracking-wider pl-4";

    return (
        <div className="w-screen h-screen flex flex-col items-center justify-center p-4 bg-light-bg dark:bg-dark-bg">
            <Link to="/welcome" className="absolute top-8 left-8 p-3 rounded-full hover:bg-white/60 dark:hover:bg-dark-card transition-colors">
                <Icon name="arrow-left" className="w-6 h-6 text-light-text dark:text-dark-text" />
            </Link>
            <div className="max-w-sm w-full">
                <div className="text-center mb-8">
                    <MilesLogo className="text-6xl" />
                    <h1 className="text-2xl font-display tracking-wider text-light-text dark:text-dark-text mt-4">Create Account</h1>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="name" className={labelClass}>Name</label>
                        <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} required autoComplete="name" />
                    </div>
                    <div>
                        <label htmlFor="email" className={labelClass}>Email</label>
                        <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} required autoComplete="email" />
                    </div>
                    <div>
                        <label htmlFor="password" className={labelClass}>Password</label>
                        <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} required autoComplete="new-password" placeholder="Any password will do"/>
                    </div>
                    {error && <p className="text-center text-danger text-sm">{error}</p>}
                    <button type="submit" disabled={loading} className="w-full bg-accent text-accent-text dark:bg-dark-accent dark:text-dark-bg font-display tracking-wider py-4 px-5 rounded-3xl active:scale-95 transition-all duration-300 text-lg hover:shadow-lg disabled:opacity-50">
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                </form>
                <p className="text-center mt-6 text-muted-text dark:text-dark-muted-text">
                    Already have an account? <Link to="/login" className="font-semibold text-accent dark:text-dark-accent hover:underline">Log in</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
