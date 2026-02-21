import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Clock, Share2, ArrowLeft, MoreHorizontal, User } from 'lucide-react';
import { useLanguage } from '../App';

const MOCK_EVENT_DETAILS = {
    id: 1,
    title: "Bing Sutt Side Night (Consensus Side Event)",
    category: "Crypto",
    hosts: [
        { name: "Monsterblockhk", avatar: "https://ui-avatars.com/api/?name=Monster&background=random" },
        { name: "SNS", avatar: "https://ui-avatars.com/api/?name=SNS&background=random" },
        { name: "BTCC Ventures", avatar: "https://ui-avatars.com/api/?name=BTCC&background=random" },
    ],
    date: "Tuesday, Feb 19",
    time: "18:00 - 22:00",
    location: "Swiss Cafe, Hong Kong Island",
    mapImage: "https://maps.googleapis.com/maps/api/staticmap?center=Hong+Kong&zoom=13&size=600x300&maptype=roadmap&sensor=false", // Mock map
    description: `Get ready for the chillest Consensus side event in town! 
  
Bing Sutt Side Night is a no-panel, pure-vibes gathering co-hosted by Monsterblockhk and SNS — bringing authentic Hong Kong cha chaan teng culture to the Solana ecosystem.

Connect with projects, exchanges, VCs, builders, and the vibrant HK Web3 community in a nostalgic 90s setting.`,
    agenda: [
        { time: "18:00", text: "Arrival & Welcome" },
        { time: "18:30", text: "Food Service Begins + Party Starts" },
        { time: "20:00", text: "Lucky Draw Finale" }
    ],
    image: "https://images.unsplash.com/photo-1550966871-3ed3c47e2ce2?w=1200&q=80",
    price: "Free",
    capacity: 200,
    registered: 142,
    guests: [
        { id: 1, name: "Aliya", avatar: "https://ui-avatars.com/api/?name=Aliya" },
        { id: 2, name: "Bakhyt", avatar: "https://ui-avatars.com/api/?name=Bakhyt" },
        { id: 3, name: "Dmitry", avatar: "https://ui-avatars.com/api/?name=Dmitry" },
        { id: 4, name: "Sasha", avatar: "https://ui-avatars.com/api/?name=Sasha" }
    ]
};

export default function EventDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const event = MOCK_EVENT_DETAILS;
    const [isGoing, setIsGoing] = useState(false);
    const { t } = useLanguage();

    const formattedPrice = isNaN(event.price) ? t.filters.free : `${event.price} ₸`;

    return (
        <div className="fade-in" style={{ paddingBottom: '120px', background: 'var(--bg-deep)', minHeight: '100vh' }}>

            {/* 1. Hero Image Area - Immersive */}
            <div style={{ position: 'relative', height: '35vh', minHeight: '300px' }}>
                <img src={event.image} alt={event.title} style={{ width: '100%', height: '100%', objectFit: 'cover', maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' }} />

                {/* Navigation Overlays */}
                <div style={{ position: 'absolute', top: '0', left: '0', right: '0', padding: '20px', display: 'flex', justifyContent: 'space-between', zIndex: 10 }}>
                    <button
                        onClick={() => navigate(-1)}
                        className="glass"
                        style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', color: 'white', cursor: 'pointer' }}
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <button
                        className="glass"
                        style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', color: 'white', cursor: 'pointer' }}
                    >
                        <Share2 size={20} />
                    </button>
                </div>
            </div>

            <div className="container" style={{ marginTop: '-60px', position: 'relative', zIndex: 10 }}>

                {/* 2. Main Title & Key Info Card */}
                <div style={{ marginBottom: '24px' }}>
                    <span style={{
                        background: 'rgba(255,255,255,0.1)',
                        color: 'var(--accent-purple)',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        backdropFilter: 'blur(10px)',
                        letterSpacing: '1px'
                    }}>
                        {event.category}
                    </span>
                    <h1 style={{ fontSize: '32px', marginTop: '16px', lineHeight: '1.2', fontWeight: 700 }}>{event.title}</h1>
                </div>

                {/* 3. Date & Location Grid */}
                <div className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '32px' }}>
                    <div style={{ display: 'flex', gap: '16px' }}>
                        <div style={{ width: '48px', height: '48px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <Calendar size={24} color="var(--accent-pink)" />
                        </div>
                        <div>
                            <div style={{ fontSize: '16px', fontWeight: '600' }}>{event.date}</div>
                            <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{event.time}</div>
                            <div style={{ fontSize: '12px', color: 'var(--accent-blue)', marginTop: '4px' }}>{t.addToCalendar}</div>
                        </div>
                    </div>

                    <div style={{ width: '100%', height: '1px', background: 'var(--glass-border)' }}></div>

                    <div style={{ display: 'flex', gap: '16px' }}>
                        <div style={{ width: '48px', height: '48px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <MapPin size={24} color="var(--accent-blue)" />
                        </div>
                        <div style={{ flex: 1 }}>
                            <div style={{ fontSize: '16px', fontWeight: '600' }}>{event.location}</div>
                            <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Hong Kong</div>

                            {/* Mini Map Preview */}
                            <div style={{ marginTop: '12px', borderRadius: '12px', overflow: 'hidden', height: '100px', width: '100%', position: 'relative' }}>
                                <div style={{ background: '#333', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.3)' }}>{t.mapView}</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 4. Hosts Section */}
                <div style={{ marginBottom: '32px' }}>
                    <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>{t.hostedBy}</h3>
                    <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '8px' }}>
                        {event.hosts.map((host, idx) => (
                            <div key={idx} className="glass-card" style={{ padding: '8px 16px 8px 8px', display: 'flex', alignItems: 'center', gap: '12px', borderRadius: '30px', whiteSpace: 'nowrap' }}>
                                <img src={host.avatar} alt={host.name} style={{ width: '32px', height: '32px', borderRadius: '50%' }} />
                                <span style={{ fontSize: '14px', fontWeight: '500' }}>{host.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 5. Description & Agenda */}
                <div style={{ marginBottom: '40px' }}>
                    <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>{t.aboutEvent}</h3>
                    <div style={{ fontSize: '16px', lineHeight: '1.6', color: 'rgba(255,255,255,0.85)', whiteSpace: 'pre-line' }}>
                        {event.description}
                    </div>

                    {event.agenda && (
                        <div style={{ marginTop: '24px' }}>
                            <h4 style={{ fontSize: '16px', marginBottom: '12px', color: 'var(--text-secondary)' }}>{t.agenda}</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {event.agenda.map((item, idx) => (
                                    <div key={idx} style={{ display: 'flex', gap: '16px' }}>
                                        <div style={{ fontWeight: '600', minWidth: '60px' }}>{item.time}</div>
                                        <div style={{ color: 'rgba(255,255,255,0.7)' }}>{item.text}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* 6. Guest List Preview */}
                <div style={{ marginBottom: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <h3 style={{ fontSize: '18px' }}>{t.going} ({event.registered})</h3>
                        <button style={{ background: 'transparent', border: 'none', color: 'var(--accent-purple)', fontSize: '14px' }}>{t.seeAll}</button>
                    </div>
                    <div style={{ display: 'flex', gap: '16px', overflowX: 'auto' }}>
                        {event.guests.map(g => (
                            <div key={g.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', minWidth: '60px' }}>
                                <img src={g.avatar} style={{ width: '56px', height: '56px', borderRadius: '24px', border: '2px solid rgba(255,255,255,0.1)' }} />
                                <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>{g.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            {/* 7. Sticky Registration Bar */}
            <div
                className="glass"
                style={{
                    position: 'fixed',
                    bottom: '0',
                    left: '0',
                    right: '0',
                    padding: '24px 24px 34px', /* Extra padding for iOS home bar */
                    borderTopRightRadius: '24px',
                    borderTopLeftRadius: '24px',
                    borderBottom: 'none',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    zIndex: 100
                }}>
                <div>
                    <div style={{ fontSize: '12px', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '4px' }}>{t.price}</div>
                    <div style={{ fontSize: '24px', fontWeight: '700' }}>{formattedPrice}</div>
                </div>
                <button
                    className="btn-primary"
                    style={{
                        padding: '16px 48px',
                        fontSize: '16px',
                        borderRadius: '16px',
                        boxShadow: '0 4px 20px rgba(168, 85, 247, 0.4)'
                    }}
                    onClick={() => setIsGoing(true)}
                >
                    {isGoing ? t.registered : t.register}
                </button>
            </div>

        </div>
    );
}
