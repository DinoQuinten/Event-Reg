import React, { useState } from 'react';
import { Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    eventName: '',
    notes: ''
  });
  
  const [status, setStatus] = useState('idle'); // idle, loading, success, duplicate, error
  const [message, setMessage] = useState('');

  const events = [
    "AI Workshop 2026",
    "Web Development Bootcamp",
    "Data Science Summit",
    "Cloud Computing Conference"
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL || 'http://localhost:5678/webhook-test/event-registration';
      
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      // Handle raw webhook response depending on n8n return format
      let data = {};
      try {
        data = await response.json();
      } catch (jsonErr) {
        if (!response.ok) {
          throw new Error('Failed to parse error response');
        }
        data = { status: 'success', message: 'Registration received successfully.' };
      }

      if (response.ok && data.status === 'success') {
        setStatus('success');
        setMessage(data.message || 'Registration completed successfully.');
        setFormData({ fullName: '', email: '', phone: '', eventName: '', notes: '' });
      } else {
         setStatus('error');
         setMessage(data.message || 'Registration failed. Please check your inputs.');
      }
    } catch (error) {
      console.error('Error:', error);
      setStatus('error');
      setMessage('Failed to connect to the registration server. Please try again later.');
    }
  };

  return (
    <div className="glass-panel animate-fade-in" style={{ animationDelay: '0.2s', width: '100%', maxWidth: '500px' }}>
      <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Secure Your Spot!</h2>
      
      {status === 'success' && (
        <div style={{ padding: '1rem', backgroundColor: 'rgba(34, 197, 94, 0.1)', border: '1px solid var(--success)', borderRadius: '12px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--success)' }}>
          <CheckCircle2 size={24} />
          <div>
            <strong>Success!</strong>
            <p style={{ margin: 0, fontSize: '0.9rem' }}>{message}</p>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div style={{ padding: '1rem', backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--error)', borderRadius: '12px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--error)' }}>
          <AlertCircle size={24} />
          <div>
            <strong>Hold On</strong>
            <p style={{ margin: 0, fontSize: '0.9rem' }}>{message}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col">
        <div className="form-group">
          <label className="form-label">Full Name *</label>
          <input 
            type="text" 
            name="fullName" 
            value={formData.fullName} 
            onChange={handleChange} 
            className="input-field" 
            placeholder="John Doe" 
            required 
          />
        </div>

        <div className="form-group">
          <label className="form-label">Email Address *</label>
          <input 
            type="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            className="input-field" 
            placeholder="john@example.com" 
            required 
          />
        </div>

        <div className="form-group">
          <label className="form-label">Phone Number (Optional)</label>
          <input 
            type="tel" 
            name="phone" 
            value={formData.phone} 
            onChange={handleChange} 
            className="input-field" 
            placeholder="9876543210" 
          />
        </div>

        <div className="form-group">
          <label className="form-label">Event Selection *</label>
          <select 
            name="eventName" 
            value={formData.eventName} 
            onChange={handleChange} 
            className="input-field" 
            required
            style={{ appearance: 'none' }}
          >
            <option value="" disabled>Select an event...</option>
            {events.map((event, index) => (
              <option key={index} value={event} style={{ color: '#000' }}>{event}</option>
            ))}
          </select>
        </div>

        <div className="form-group mb-6">
          <label className="form-label">Special Notes (Optional)</label>
          <textarea 
            name="notes" 
            value={formData.notes} 
            onChange={handleChange} 
            className="input-field" 
            placeholder="Any special requirements..." 
            rows="3"
            style={{ resize: 'vertical' }}
          ></textarea>
        </div>

        <button 
          type="submit" 
          className="btn-primary" 
          disabled={status === 'loading'}
        >
          {status === 'loading' ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              Processing...
            </>
          ) : (
            <>
              Register Now
              <Send size={18} />
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;
