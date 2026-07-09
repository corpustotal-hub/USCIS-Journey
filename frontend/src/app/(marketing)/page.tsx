'use client';

import React from 'react';
import { Button, Card, DashboardWidget, ProgressChart, Timeline } from '@uscis-journey/ui';

export default function Home() {
  const steps = [
    { title: 'Case Received by USCIS', description: 'USCIS receipt number has been registered and verified.', status: 'completed' as const, date: 'June 10, 2026' },
    { title: 'Biometrics Appointment', description: 'Fingerprints and photographs taken at ASC center.', status: 'completed' as const, date: 'June 25, 2026' },
    { title: 'Case Under Active Review', description: 'USCIS officer actively analyzing documentation package.', status: 'current' as const, date: 'Ongoing' },
    { title: 'Interview Invitation', description: 'Scheduling field office interview node.', status: 'upcoming' as const },
  ];

  return (
    <div className="space-y-20 py-16">
      {/* 1. HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center space-x-2 bg-indigo-50 border border-indigo-100 rounded-full px-3 py-1 text-xs font-semibold text-indigo-700">
            <span>✨ AI-Powered Immigration System</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Navigate Your USCIS Journey with Confidence.
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
            Simplify your immigration process with real-time case tracking, visual timelines, secure document organization, and AI guidance matching official policy manuals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={() => window.location.href = '/contact'} variant="primary" className="text-base py-3 px-8">
              Start Free Case Track
            </Button>
            <Button onClick={() => window.location.href = '/features'} variant="outline" className="text-base py-3 px-8">
              Explore Platform
            </Button>
          </div>
        </div>

        {/* Hero Interactive UI Preview */}
        <div className="relative bg-slate-100 p-8 rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-200/40 rounded-full filter blur-xl" />
          <div className="relative space-y-6">
            <div className="flex justify-between items-center border-b border-slate-200/80 pb-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Interactive Live Preview</span>
              <span className="text-xs font-semibold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">Active Sync</span>
            </div>
            
            {/* Dashboard Widgets */}
            <div className="grid grid-cols-2 gap-4">
              <DashboardWidget 
                title="Active Case" 
                value="I-485" 
                description="Adjustment of Status" 
                status="info" 
              />
              <DashboardWidget 
                title="Days Registered" 
                value="28 Days" 
                description="Scraping every 6 hours" 
                status="success" 
              />
            </div>

            {/* Visual SVG Progress Ring Chart & Visual Timeline Layout */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center bg-white p-5 rounded-xl border border-slate-200/60 shadow-sm">
              <div className="md:col-span-2">
                <ProgressChart percent={72} label="Case Completion" />
              </div>
              <div className="md:col-span-3">
                <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Live Progress Track</h5>
                <Timeline steps={steps.slice(0, 3)} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS / SOCIAL PROOF */}
      <section className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="space-y-2">
            <p className="text-4xl font-extrabold text-indigo-400">10,000+</p>
            <h4 className="font-semibold text-base text-white">Active Cases Synced</h4>
            <p className="text-xs text-slate-400">Automated query alerts matching current status changes</p>
          </div>
          <div className="space-y-2">
            <p className="text-4xl font-extrabold text-indigo-400">250,000+</p>
            <h4 className="font-semibold text-base text-white">Documents Processed</h4>
            <p className="text-xs text-slate-400">Fully scanned, OCR-validated passports and certifications</p>
          </div>
          <div className="space-y-2">
            <p className="text-4xl font-extrabold text-indigo-400">99.9%</p>
            <h4 className="font-semibold text-base text-white">Data Protection Standard</h4>
            <p className="text-xs text-slate-400">Application-level encryption utilizing AWS KMS wrappers</p>
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICE CARD GRIDS */}
      <section className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Everything You Need to Streamline Your Case</h2>
          <p className="text-slate-600 text-sm">
            We isolate sensitive PII data and leverage secure background queues to bring you the highest quality tracking resources.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card hoverEffect className="space-y-4">
            <div className="w-10 h-10 bg-indigo-50 border border-indigo-100 rounded-lg flex items-center justify-center text-indigo-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-900">USCIS Automated Sync</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Register your receipt numbers once. Our background worker queries government servers daily and alerts you instantly of changes.
            </p>
          </Card>

          <Card hoverEffect className="space-y-4">
            <div className="w-10 h-10 bg-teal-50 border border-teal-100 rounded-lg flex items-center justify-center text-teal-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-900">Secure Document Vault</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Upload birth certificates, visas, and proof files securely. Includes automated ClamAV scanning and in-memory AES-256 field encryption.
            </p>
          </Card>

          <Card hoverEffect className="space-y-4">
            <div className="w-10 h-10 bg-rose-50 border border-rose-100 rounded-lg flex items-center justify-center text-rose-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-900">AI Assistant Guidance</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Have questions about form terminology? Ask our RAG Assistant, which retrieves answers directly from verified USCIS policy manual vectors.
            </p>
          </Card>
        </div>
      </section>

      {/* 4. CALL TO ACTION */}
      <section className="max-w-6xl mx-auto px-6">
        <div className="bg-indigo-600 rounded-3xl p-12 text-center text-white space-y-6 relative overflow-hidden shadow-lg">
          <div className="absolute -top-12 -left-12 w-48 h-48 bg-indigo-500 rounded-full filter blur-2xl" />
          <h2 className="text-4xl font-extrabold tracking-tight relative">Ready to start tracking?</h2>
          <p className="text-indigo-100 text-base max-w-lg mx-auto relative leading-relaxed">
            Create your account today, import your receipt numbers, and set up your multi-channel alerts (SMS, Email, Push) in minutes.
          </p>
          <div className="relative pt-4">
            <Button onClick={() => window.location.href = '/contact'} className="bg-white hover:bg-slate-100 text-indigo-700 text-base py-3.5 px-10 shadow-md">
              Create Free Account
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
