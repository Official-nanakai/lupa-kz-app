import React from 'react';
import { Settings, Instagram, Linkedin, Link as LinkIcon, Edit2 } from 'lucide-react';
import { useLanguage } from '../App';

export default function Profile() {
    const { t } = useLanguage();

    return (
        <div className="container fade-in">
            <header style={{ display: 'flex', justifyContent: 'flex-end', padding: '10px 0' }}>
                <Settings size={24} style={{ opacity: 0.7 }} />
            </header>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '32px' }}>
                <div style={{ position: 'relative' }}>
                    <img
                        src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=800&q=80"
                        alt="Profile"
                        style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', border: '2px solid rgba(255,255,255,0.1)' }}
                    />
                    <button style={{
                        position: 'absolute',
                        bottom: '0',
                        right: '0',
                        background: 'var(--accent-blue)',
                        border: 'none',
                        borderRadius: '50%',
                        width: '32px',
                        height: '32px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer'
                    }}>
                        <Edit2 size={16} color="white" />
                    </button>
                </div>
                <h2 style={{ marginTop: '16px', fontSize: '20px' }}>Alex Johnson</h2>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px' }}>Product Designer @ Acme Corp</p>
            </div>

            <div className="glass-card" style={{ padding: '20px', marginBottom: '24px' }}>
                <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>{t.bio}</h3>
                <p style={{ fontSize: '14px', lineHeight: '1.5', color: 'rgba(255,255,255,0.8)' }}>
                    Passionate about building digital products that solve real problems. Love hiking, photography, and good coffee. Organizing tech meetups in Almaty.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
                <a href="#" className="glass-card" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', color: 'white' }}>
                    <Instagram size={20} color="#E1306C" />
                    <span style={{ fontSize: '14px' }}>Instagram</span>
                </a>
                <a href="#" className="glass-card" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', color: 'white' }}>
                    <Linkedin size={20} color="#0077b5" />
                    <span style={{ fontSize: '14px' }}>LinkedIn</span>
                </a>
                <a href="#" className="glass-card" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', color: 'white' }}>
                    <LinkIcon size={20} />
                    <span style={{ fontSize: '14px' }}>Website</span>
                </a>
            </div>

            <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>{t.myEvents}</h3>
            <div className="glass-card" style={{ padding: '20px', textAlign: 'center', color: 'rgba(255,255,255,0.5)' }}>
                {t.noEvents}
            </div>
        </div>
    );
}
