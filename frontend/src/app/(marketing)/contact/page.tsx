'use client';

import React from 'react';
import { Button, Card, Input, Select, Dialog } from '@uscis-journey/ui';

export default function Contact() {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [category, setCategory] = React.useState('tracker');
  const [message, setMessage] = React.useState('');
  
  const [isSuccessOpen, setIsSuccessOpen] = React.useState(false);
  const [errorName, setErrorName] = React.useState('');
  const [errorEmail, setErrorEmail] = React.useState('');

  const contactCategories = [
    { label: 'General Case Tracking Inquiry', value: 'tracker' },
    { label: 'Pro Tier Features & Vault Questions', value: 'pro' },
    { label: 'Attorney Portal & Firm Multi-tenancy', value: 'attorney' },
    { label: 'Security & Compliance Audits', value: 'security' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let hasError = false;

    if (!name.trim()) {
      setErrorName('Name is required.');
      hasError = true;
    } else {
      setErrorName('');
    }

    if (!email.trim() || !email.includes('@')) {
      setErrorEmail('A valid email address is required.');
      hasError = true;
    } else {
      setErrorEmail('');
    }

    if (hasError) return;

    // Simulate submission success and trigger Stitch Dialog modal
    setIsSuccessOpen(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
      {/* Contact Metadata Column */}
      <div className="space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Connect with our Operations Team
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-md">
            Whether you are an individual applicant looking for support, or a law firm coordinating multi-client timelines, we are ready to assist.
          </p>
        </div>

        <div className="space-y-4 text-sm text-slate-600">
          <div className="flex items-center space-x-3.5">
            <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>support@uscisjourney.com</span>
          </div>
          <div className="flex items-center space-x-3.5">
            <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span>SOC2 Compliant Storage Audit Certified</span>
          </div>
        </div>
      </div>

      {/* Form Submission Card */}
      <Card className="border-slate-200">
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input 
            label="Your Name" 
            placeholder="John Doe" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={errorName}
          />

          <Input 
            label="Email Address" 
            type="email" 
            placeholder="john@example.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errorEmail}
          />

          <Select 
            label="Inquiry Category" 
            options={contactCategories} 
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <div className="flex flex-col space-y-1.5 w-full">
            <label className="text-xs font-semibold text-brand-secondary uppercase tracking-wider">Your Message</label>
            <textarea
              rows={4}
              placeholder="How can we assist with your immigration case management?"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="px-3.5 py-2.5 bg-white border border-slate-200 rounded-lg text-sm transition-all focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent"
            />
          </div>

          <Button type="submit" variant="primary" className="w-full py-3">
            Submit Ticket
          </Button>
        </form>
      </Card>

      {/* Stitch Dialog Modal */}
      <Dialog 
        isOpen={isSuccessOpen} 
        onClose={() => setIsSuccessOpen(false)} 
        title="Form Submitted Successfully"
      >
        <div className="space-y-4">
          <p className="text-slate-600 leading-relaxed text-sm">
            Thank you for reaching out to USCIS-Journey. We have received your inquiry regarding our packages. A secure ticket reference has been logged.
          </p>
          <p className="text-slate-650 text-xs">
            Our team typically reviews all operations logs and inquiries within 1 business day.
          </p>
          <div className="pt-2 flex justify-end">
            <Button onClick={() => setIsSuccessOpen(false)} variant="primary">
              Close Modal
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
