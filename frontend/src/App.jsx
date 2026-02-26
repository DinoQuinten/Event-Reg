import React from 'react';
import { Calendar, MapPin, Clock } from 'lucide-react';
import RegistrationForm from './components/RegistrationForm';

function App() {
  return (
    <div className="app-container">
      <div className="grid md:grid-cols-2 gap-8 items-center" style={{ width: '100%' }}>
        
        {/* Left Side: Event Details */}
        <div className="animate-fade-in" style={{ paddingRight: '2rem' }}>
          <div style={{ display: 'inline-block', background: 'rgba(99, 102, 241, 0.2)', color: 'var(--primary)', padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.875rem', fontWeight: 600, marginBottom: '1.5rem' }}>
            🎉 Upcoming Tech Event
          </div>
          
          <h1 style={{ fontSize: '3.5rem', lineHeight: 1.1, marginBottom: '1.5rem', backgroundImage: 'linear-gradient(to right, #fff, #a5b4fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Join the Future of Technology.
          </h1>
          
          <p className="text-muted" style={{ fontSize: '1.25rem', marginBottom: '2.5rem', lineHeight: 1.6 }}>
            Expand your network, master new skills, and experience hands-on workshops with industry leaders.
          </p>

          <div className="flex flex-col gap-4" style={{ marginBottom: '2rem' }}>
            <div className="flex items-center gap-4">
              <div style={{ background: 'var(--bg-card)', padding: '1rem', borderRadius: '16px', border: '1px solid var(--border-light)' }}>
                <Calendar className="text-primary" size={24} />
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.1rem' }}>October 15, 2026</h3>
                <p className="text-muted" style={{ margin: 0, fontSize: '0.9rem' }}>Two-day intensive program</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div style={{ background: 'var(--bg-card)', padding: '1rem', borderRadius: '16px', border: '1px solid var(--border-light)' }}>
                <Clock className="text-primary" size={24} />
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.1rem' }}>09:00 AM - 05:00 PM</h3>
                <p className="text-muted" style={{ margin: 0, fontSize: '0.9rem' }}>PST Timezone</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div style={{ background: 'var(--bg-card)', padding: '1rem', borderRadius: '16px', border: '1px solid var(--border-light)' }}>
                <MapPin className="text-primary" size={24} />
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Virtual Event Hub</h3>
                <p className="text-muted" style={{ margin: 0, fontSize: '0.9rem' }}>Join from anywhere</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="flex justify-center">
          <RegistrationForm />
        </div>

      </div>
    </div>
  );
}

export default App;
