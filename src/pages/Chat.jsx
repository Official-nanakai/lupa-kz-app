import React, { useState } from 'react';
import { X, Search, Users, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../App';

export default function Chat() {
    const navigate = useNavigate();
    const { t } = useLanguage();

    const SUGGESTED_PEOPLE = [
        { id: 1, name: "Shrey Singh", status: t.lastSeen + " a while ago", avatar: "https://ui-avatars.com/api/?name=Shrey+Singh&background=random" },
        { id: 2, name: "Valeris Bushuev", status: t.lastSeen + " a while ago", avatar: "https://ui-avatars.com/api/?name=Valeris+Bushuev&background=FF5733&color=fff" },
        { id: 3, name: "Chinto Parikh", status: t.lastSeen + " a while ago", avatar: "https://ui-avatars.com/api/?name=Chinto+Parikh&background=FFC300&color=fff" },
        { id: 4, name: "Armaan Butt", status: t.lastSeen + " a while ago", avatar: "https://ui-avatars.com/api/?name=Armaan+Butt&background=DAF7A6" },
        { id: 5, name: "Almira Ali", status: t.lastSeen + " a while ago", avatar: "https://ui-avatars.com/api/?name=Almira+Ali&background=C70039&color=fff" },
    ];

    const RECENT_CHATS = [
        { id: 101, name: "Tech Hub Event", status: "2 new messages", avatar: "https://ui-avatars.com/api/?name=Tech+Hub", isGroup: true },
        { id: 102, name: "Moustafa Awad", status: t.lastSeen + " yesterday", avatar: "https://ui-avatars.com/api/?name=Moustafa+Awad" },
    ];

    return (
        <div className="fade-in" style={{ paddingBottom: '100px', minHeight: '100vh', background: 'var(--bg-deep)' }}>
            {/* Header */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '20px',
                position: 'sticky',
                top: 0,
                zIndex: 100,
                background: 'var(--bg-deep)',
                borderBottom: '1px solid var(--glass-border)'
            }}>
                <button
                    onClick={() => navigate('/')}
                    className="glass"
                    style={{ width: '40px', height: '40px', borderRadius: '50%', border: 'none', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                >
                    <X size={24} />
                </button>
                <h1 style={{ fontSize: '18px', fontWeight: '600' }}>{t.startChat}</h1>
                <button
                    className="glass"
                    style={{ width: '40px', height: '40px', borderRadius: '50%', border: 'none', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                >
                    <Search size={24} />
                </button>
            </div>

            <div className="container" style={{ padding: '0' }}>
                {/* Create Group Chat */}
                <div style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer' }}>
                    <div style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <Users size={24} color="rgba(255,255,255,0.8)" />
                    </div>
                    <div style={{ flex: 1, fontSize: '16px', fontWeight: '500' }}>{t.createGroup}</div>
                    <ChevronRight size={20} color="rgba(255,255,255,0.3)" />
                </div>

                {/* Recently Active */}
                {RECENT_CHATS.length > 0 && (
                    <>
                        <div style={{ padding: '24px 20px 8px', fontSize: '14px', fontWeight: '600', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>
                            {t.recent}
                        </div>
                        {RECENT_CHATS.map(chat => (
                            <UserRow key={chat.id} user={chat} />
                        ))}
                    </>
                )}

                {/* Suggested */}
                <div style={{ padding: '24px 20px 8px', fontSize: '14px', fontWeight: '600', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>
                    {t.suggested}
                </div>
                {SUGGESTED_PEOPLE.map(user => (
                    <UserRow key={user.id} user={user} />
                ))}

            </div>
        </div>
    );
}

function UserRow({ user }) {
    const navigate = useNavigate();
    return (
        <div
            onClick={() => navigate(`/messages/${user.id}`)}
            style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer' }}
        >
            <img
                src={user.avatar}
                alt={user.name}
                style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }}
            />
            <div style={{ flex: 1 }}>
                <div style={{ fontSize: '16px', marginBottom: '4px' }}>{user.name}</div>
                <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>{user.status}</div>
            </div>
        </div>
    );
}
