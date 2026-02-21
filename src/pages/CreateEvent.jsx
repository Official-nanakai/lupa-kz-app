import React, { useState } from 'react';
import { Upload, DollarSign, Calendar, MapPin, CheckCircle } from 'lucide-react';
import { useLanguage } from '../App';

export default function CreateEvent() {
    const { t } = useLanguage();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        location: '',
        date: '',
        time: '',
        isFree: true,
        price: '',
        capacity: '',
        approvalRequired: false
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const nextStep = () => setStep(prev => prev + 1);
    const prevStep = () => setStep(prev => prev - 1);

    return (
        <div className="container fade-in">
            <header style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1 style={{ fontSize: '24px' }}>{t.createEventTitle}</h1>
                <div style={{ color: 'rgba(255,255,255,0.5)' }}>{step === 1 ? t.step1 : t.step2}</div>
            </header>

            {step === 1 && (
                <div className="form-step">
                    <div
                        className="glass-card"
                        style={{
                            height: '200px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '24px',
                            cursor: 'pointer',
                            border: '2px dashed rgba(255,255,255,0.2)'
                        }}
                    >
                        <Upload size={32} style={{ marginBottom: '12px', opacity: 0.7 }} />
                        <span style={{ fontSize: '14px', opacity: 0.7 }}>{t.uploadCover}</span>
                    </div>

                    <div className="form-group" style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', opacity: 0.8 }}>{t.eventName}</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            className="search-bar"
                            placeholder="e.g. Saturday Morning Hike"
                        />
                    </div>

                    <div className="form-group" style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', opacity: 0.8 }}>{t.startDate}</label>
                        <div style={{ display: 'flex', gap: '12px' }}>
                            <input
                                type="date"
                                name="date"
                                className="search-bar"
                                style={{ flex: 1 }}
                            />
                            <input
                                type="time"
                                name="time"
                                className="search-bar"
                                style={{ flex: 1 }}
                            />
                        </div>
                    </div>

                    <div className="form-group" style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', opacity: 0.8 }}>{t.location}</label>
                        <div style={{ position: 'relative' }}>
                            <MapPin size={18} style={{ position: 'absolute', left: '16px', top: '16px', opacity: 0.5 }} />
                            <input
                                type="text"
                                name="location"
                                className="search-bar"
                                placeholder={t.location}
                                style={{ paddingLeft: '44px' }}
                            />
                        </div>
                    </div>

                    <div className="form-group" style={{ marginBottom: '32px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', opacity: 0.8 }}>{t.description}</label>
                        <textarea
                            className="search-bar"
                            rows={4}
                            placeholder={t.whatIsThisAbout}
                            style={{ resize: 'none' }}
                        ></textarea>
                    </div>

                    <button className="btn-primary" style={{ width: '100%' }} onClick={nextStep}>{t.nextDetails}</button>
                </div>
            )}

            {step === 2 && (
                <div className="form-step">
                    <div className="glass-card" style={{ padding: '20px', marginBottom: '24px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <DollarSign size={20} />
                                <span>{t.paidEventQ}</span>
                            </div>
                            <label className="switch-container">
                                <input
                                    type="checkbox"
                                    checked={!formData.isFree}
                                    onChange={(e) => setFormData(prev => ({ ...prev, isFree: !e.target.checked }))}
                                />
                                <span className="slider"></span>
                            </label>
                        </div>
                        <div style={{ textAlign: 'right', marginBottom: '12px', fontSize: '14px', color: formData.isFree ? 'grey' : 'var(--accent-purple)' }}>
                            {formData.isFree ? t.freeEvent : t.paidEvent}
                        </div>

                        {!formData.isFree && (
                            <div className="fade-in" style={{ marginBottom: '12px' }}>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', opacity: 0.8 }}>{t.ticketPrice}</label>
                                <input type="number" className="search-bar" placeholder="5000" />
                                <p style={{ fontSize: '12px', opacity: 0.5, marginTop: '4px' }}>{t.platformFee}: 5%</p>
                            </div>
                        )}
                    </div>

                    <div className="glass-card" style={{ padding: '20px', marginBottom: '32px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <CheckCircle size={20} />
                                <span>{t.requireApprovalQ}</span>
                            </div>
                            <label className="switch-container">
                                <input
                                    type="checkbox"
                                    checked={formData.approvalRequired}
                                    onChange={(e) => setFormData(prev => ({ ...prev, approvalRequired: e.target.checked }))}
                                />
                                <span className="slider"></span>
                            </label>
                        </div>
                        <p style={{ fontSize: '12px', opacity: 0.6 }}>
                            {t.approvalHint}
                        </p>
                    </div>

                    <div className="form-group" style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', opacity: 0.8 }}>{t.capacity}</label>
                        <input type="number" className="search-bar" placeholder={t.unlimited} />
                    </div>

                    <div style={{ display: 'flex', gap: '12px' }}>
                        <button className="glass" style={{ flex: 1, padding: '12px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} onClick={prevStep}>{t.back}</button>
                        <button className="btn-primary" style={{ flex: 2 }} onClick={() => alert("Event Created!")}>{t.createEventBtn}</button>
                    </div>
                </div>
            )}
        </div>
    );
}
