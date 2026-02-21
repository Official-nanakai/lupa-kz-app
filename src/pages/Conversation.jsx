import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Phone, Video } from 'lucide-react';
import { useLanguage } from '../App';

const MOCK_CHAT_HISTORY = [
    { id: 1, sender: 'them', text: 'Hey! Are you going to the Startup Night?', time: '10:30' },
    { id: 2, sender: 'me', text: 'Yes, definitely! I already registered.', time: '10:32' },
    { id: 3, sender: 'them', text: 'Awesome, see you there!', time: '10:33' },
];

export default function Conversation() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [messages, setMessages] = useState(MOCK_CHAT_HISTORY);
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef(null);
    const { t } = useLanguage();

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = () => {
        if (newMessage.trim() === '') return;
        const msg = {
            id: messages.length + 1,
            sender: 'me',
            text: newMessage,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages([...messages, msg]);
        setNewMessage('');

        // Simulate reply
        setTimeout(() => {
            setMessages(prev => [...prev, {
                id: prev.length + 1,
                sender: 'them',
                text: 'Sounds good!',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }]);
        }, 1500);
    };

    return (
        <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: 'var(--bg-deep)' }}>
            {/* Header */}
            <div className="glass" style={{
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                position: 'sticky',
                top: 0,
                zIndex: 100,
                borderRadius: 0,
                borderBottom: '1px solid var(--glass-border)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <button onClick={() => navigate(-1)} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', display: 'flex' }}>
                        <ArrowLeft size={24} />
                    </button>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img src={`https://ui-avatars.com/api/?name=User+${id}&background=random`} style={{ width: '40px', height: '40px', borderRadius: '50%' }} alt="User" />
                        <div>
                            <div style={{ fontWeight: '600', fontSize: '16px' }}>Shrey Singh</div>
                            <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>{t.activeNow}</div>
                        </div>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '16px', color: 'var(--accent-purple)' }}>
                    <Phone size={20} />
                    <Video size={20} />
                </div>
            </div>

            {/* Messages Area */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', paddingBottom: '100px' }}>
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        style={{
                            alignSelf: msg.sender === 'me' ? 'flex-end' : 'flex-start',
                            maxWidth: '75%',
                        }}
                    >
                        <div style={{
                            background: msg.sender === 'me' ? 'var(--accent-purple)' : 'rgba(255,255,255,0.1)',
                            color: 'white',
                            padding: '12px 16px',
                            borderRadius: '18px',
                            borderBottomRightRadius: msg.sender === 'me' ? '4px' : '18px',
                            borderBottomLeftRadius: msg.sender === 'them' ? '4px' : '18px',
                            fontSize: '15px',
                            lineHeight: '1.4'
                        }}>
                            {msg.text}
                        </div>
                        <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', marginTop: '4px', textAlign: msg.sender === 'me' ? 'right' : 'left' }}>
                            {msg.time}
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="glass" style={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '16px 20px',
                display: 'flex',
                gap: '12px',
                paddingBottom: '30px', /* Safe area for iOS home bar */
                borderRadius: '24px 24px 0 0',
                borderTop: '1px solid var(--glass-border)'
            }}>
                <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder={t.messagePlaceholder}
                    style={{
                        flex: 1,
                        background: 'rgba(255,255,255,0.05)',
                        border: 'none',
                        borderRadius: '20px',
                        padding: '12px 16px',
                        color: 'white',
                        fontSize: '16px'
                    }}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                />
                <button
                    onClick={handleSend}
                    style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '50%',
                        background: newMessage.trim() ? 'var(--accent-purple)' : 'rgba(255,255,255,0.1)',
                        border: 'none',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        transition: 'background 0.2s'
                    }}
                >
                    <Send size={20} />
                </button>
            </div>
        </div>
    );
}
