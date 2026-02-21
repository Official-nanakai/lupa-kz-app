import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin } from 'lucide-react';
import { useLanguage } from '../App';

export default function EventCard({ event }) {
    const { t } = useLanguage();

    const formattedPrice = isNaN(event.price) ? t.filters.free : `${event.price} ₸`;

    return (
        <Link to={`/event/${event.id}`} className="glass-card event-card">
            <img src={event.image} alt={event.title} className="event-image" />
            <div className="event-info">
                <h3>{event.title}</h3>
                <div className="event-meta" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Calendar size={14} />
                        <span>{event.date} • {event.time}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <MapPin size={14} />
                        <span>{event.location}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                        <span style={{
                            backgroundColor: 'rgba(255,255,255,0.1)',
                            padding: '2px 8px',
                            borderRadius: '4px',
                            fontSize: '12px'
                        }}>
                            {formattedPrice}
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
}
