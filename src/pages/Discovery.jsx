import React, { useState } from 'react';
import { Search } from 'lucide-react';
import EventCard from '../components/EventCard';
import { useLanguage } from '../App';

const MOCK_EVENTS = [
    {
        id: 1,
        title: "Startup Networking Night",
        organizer: "Tech Hub Almaty",
        date: "Tue, Feb 14",
        time: "19:00",
        location: "Almaty, Dostyk Plaza",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
        price: "Free",
        category: "Tech",
        attendees: 42
    },
    {
        id: 2,
        title: "Design Thinking Workshop",
        organizer: "Creative Space",
        date: "Sat, Feb 18",
        time: "14:00",
        location: "Astana, Expo Block C",
        image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&q=80",
        price: "5000",
        category: "Design",
        attendees: 15
    },
    {
        id: 3,
        title: "Morning Yoga & Mindfulness",
        organizer: "Zen Studio",
        date: "Sun, Feb 19",
        time: "08:00",
        location: "Almaty, Hyde Park",
        image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=800&q=80",
        price: "3000",
        category: "Health",
        attendees: 20
    }
];

export default function Discovery() {
    const { t } = useLanguage();
    const [activeCategory, setActiveCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");

    const CATEGORIES = ["all", "tech", "design", "health", "business", "art", "music"];

    const filteredEvents = MOCK_EVENTS.filter(event =>
        (activeCategory === "all" || event.category.toLowerCase() === activeCategory) &&
        (event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            event.location.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <div className="container fade-in">
            <header style={{ marginTop: '20px', marginBottom: '20px' }}>
                <h1 style={{ fontSize: '32px', marginBottom: '16px' }}>{t.discover}</h1>

                <div className="search-wrapper" style={{ position: 'relative' }}>
                    <Search className="search-icon" size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.5)' }} />
                    <input
                        type="text"
                        placeholder={t.searchPlaceholder}
                        className="search-bar"
                        style={{ paddingLeft: '48px' }}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </header>

            <div className="categories">
                {CATEGORIES.map(cat => (
                    <button
                        key={cat}
                        className={`category-chip ${activeCategory === cat ? 'active' : ''}`}
                        onClick={() => setActiveCategory(cat)}
                    >
                        {t.categories[cat]}
                    </button>
                ))}
            </div>

            <section>
                <h2 className="section-title">{t.pickedForYou}</h2>
                <div className="event-list">
                    {filteredEvents.map(event => (
                        <EventCard key={event.id} event={event} />
                    ))}
                </div>
            </section>
        </div>
    );
}
