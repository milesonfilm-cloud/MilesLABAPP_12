import React, { useState, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { filmStocks } from '../data/mockData';
import type { User } from '../types';

const Profile: React.FC = () => {
    const { currentUser, logout, updateUser } = useAuth();
    const navigate = useNavigate();
    
    const [user, setUser] = useState<User | null>(currentUser);
    const [isEditing, setIsEditing] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    if (!user) {
        // This should not happen due to ProtectedRoute, but as a fallback:
        navigate('/login');
        return null;
    }
    
    const handleLogout = () => {
        logout();
        navigate('/welcome');
    };
    
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = (event) => {
                if (event.target?.result) {
                    setUser(prev => prev ? {...prev, profilePhoto: event.target!.result as string} : null);
                }
            };
            reader.readAsDataURL(e.target.files[0]);
        }
    };
    
    const handleSave = () => {
        if(user) {
            updateUser(user);
        }
        setIsEditing(false);
    };

    const inputClass = "w-full bg-white/40 dark:bg-dark-card backdrop-blur-xl border border-white/20 dark:border-dark-border rounded-2xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-accent dark:focus:ring-dark-accent text-light-text dark:text-dark-text placeholder:text-muted-text/80 dark:placeholder:text-dark-muted-text/80 transition-shadow";
    const selectClass = `${inputClass} appearance-none`;
    const labelClass = "block text-sm font-medium text-muted-text dark:text-dark-muted-text mb-2 uppercase tracking-wider pl-4";
    
    return (
        <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
                <h1 className="text-4xl font-display tracking-wider text-light-text dark:text-dark-text">Profile</h1>
            </div>
            
            <div className="bg-white/40 dark:bg-dark-card/50 backdrop-blur-xl border border-white/20 dark:border-dark-border p-6 rounded-3xl text-center">
                <div className="relative w-32 h-32 mx-auto">
                    {user.profilePhoto ? (
                        <img src={user.profilePhoto} alt="Profile" className="w-32 h-32 rounded-full object-cover ring-4 ring-white/20 dark:ring-dark-border" />
                    ) : (
                        <div className="w-32 h-32 rounded-full bg-light-bg dark:bg-dark-border flex items-center justify-center ring-4 ring-white/20 dark:ring-dark-border">
                            <Icon name="user" className="w-16 h-16 text-muted-text dark:text-dark-muted-text" />
                        </div>
                    )}
                    {isEditing && (
                        <button onClick={() => fileInputRef.current?.click()} className="absolute bottom-0 right-0 bg-accent dark:bg-dark-accent text-white p-2 rounded-full hover:scale-110 transition-transform">
                            <Icon name="edit" className="w-5 h-5" />
                        </button>
                    )}
                </div>
                <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />

                <h2 className="text-2xl font-semibold mt-4">{user.name}</h2>
                <p className="text-muted-text dark:text-dark-muted-text">{user.email}</p>
                
                <div className="text-left mt-8 space-y-4">
                    <div>
                        <label htmlFor="favFilmStock" className={labelClass}>Favorite Film Stock</label>
                        {isEditing ? (
                            <select id="favFilmStock" value={user.favFilmStock || ''} onChange={e => setUser({...user, favFilmStock: e.target.value})} className={selectClass}>
                                <option value="">None</option>
                                {filmStocks.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                            </select>
                        ) : (
                            <p className="p-3 text-light-text dark:text-dark-text">{user.favFilmStock || 'Not set'}</p>
                        )}
                    </div>
                     <div>
                        <label htmlFor="bio" className={labelClass}>Bio</label>
                        {isEditing ? (
                            <textarea id="bio" value={user.bio || ''} onChange={e => setUser({...user, bio: e.target.value})} className={inputClass} rows={3} />
                        ) : (
                            <p className="p-3 text-light-text dark:text-dark-text">{user.bio || 'Not set'}</p>
                        )}
                    </div>
                </div>

                <div className="mt-8 flex gap-4">
                    {isEditing ? (
                        <button onClick={handleSave} className="flex-1 bg-accent text-accent-text dark:bg-dark-accent dark:text-dark-bg font-bold py-3 rounded-2xl active:scale-95 transition-transform">Save Changes</button>
                    ) : (
                         <button onClick={() => setIsEditing(true)} className="flex-1 bg-white/60 dark:bg-dark-border font-bold py-3 rounded-2xl active:scale-95 transition-transform">Edit Profile</button>
                    )}
                    <button onClick={handleLogout} className="flex items-center justify-center gap-2 bg-danger/10 text-danger font-bold py-3 px-4 rounded-2xl active:scale-95 transition-transform">
                        <Icon name="logout" className="w-5 h-5"/>
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Profile;
