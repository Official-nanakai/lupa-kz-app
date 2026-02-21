import React from 'react';
import { Users, Calendar } from 'lucide-react';
import { useLanguage } from '../App';

export default function OrganizerDashboard() {
    const { t } = useLanguage();

    return (
        <div className="container fade-in">
            <h1 style={{ marginBottom: '24px' }}>{t.organizerDashboard}</h1>

            <div style={{ overflowX: 'auto', display: 'flex', gap: '16px', paddingBottom: '16px', marginBottom: '24px' }}>
                <div className="glass-card" style={{ minWidth: '140px', padding: '16px' }}>
                    <div style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '4px' }}>12</div>
                    <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>{t.totalEvents}</div>
                </div>
                <div className="glass-card" style={{ minWidth: '140px', padding: '16px' }}>
                    <div style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '4px' }}>486</div>
                    <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>{t.totalAttendees}</div>
                </div>
                <div className="glass-card" style={{ minWidth: '140px', padding: '16px' }}>
                    <div style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '4px' }}>4.8</div>
                    <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>{t.avgRating}</div>
                </div>
            </div>

            <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>{t.activeEvents}</h2>

            <div className="glass-card" style={{ padding: '20px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <h3 style={{ fontSize: '16px' }}>Startup Networking Night</h3>
                    <span style={{ fontSize: '12px', color: '#4ade80', background: 'rgba(74, 222, 128, 0.1)', padding: '2px 8px', borderRadius: '4px' }}>{t.live}</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '24px', fontSize: '14px', color: 'rgba(255,255,255,0.7)', marginBottom: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Users size={16} /> 42 / 50
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Calendar size={16} /> Feb 14
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                    <button className="glass" style={{ flex: 1, padding: '8px', fontSize: '14px', borderRadius: '8px', border: 'none', color: 'white', cursor: 'pointer' }}>Edit</button>
                    <button className="glass" style={{ flex: 1, padding: '8px', fontSize: '14px', borderRadius: '8px', border: '1px solid var(--accent-purple)', color: 'var(--accent-purple)', background: 'rgba(168, 85, 247, 0.1)', cursor: 'pointer' }}>{t.approvals} (3)</button>
                </div>
            </div>
        </div>
    );
}
