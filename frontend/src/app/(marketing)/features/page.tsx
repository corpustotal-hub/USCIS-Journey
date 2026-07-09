'use client';

import React from 'react';
import { Card, Timeline, AIChat, ProgressChart } from '@uscis-journey/ui';

export default function Features() {
  const steps = [
    { title: 'I-130 Application Received', description: 'Initial filing package parsed and uploaded.', status: 'completed' as const, date: 'May 02, 2026' },
    { title: 'Biometrics Scheduled', description: 'Government notification sent for scheduling fingerprint collection.', status: 'completed' as const, date: 'May 18, 2026' },
    { title: 'RFE (Request for Evidence)', description: 'Additional proof requested for birth registry validation.', status: 'current' as const, date: 'Due July 20, 2026' },
    { title: 'Interview Scheduled', description: 'Pending officer evaluation post-RFE check.', status: 'upcoming' as const },
  ];

  const initialMessages = [
    { sender: 'user' as const, content: 'What documents are required to show birth registration for adjustment of status?', timestamp: '10:04 AM' },
    { sender: 'assistant' as const, content: 'Under the USCIS Policy Manual, Volume 7, Part A, you must submit a primary birth certificate issued by your home country. If unavailable, secondary evidence (e.g., school transcripts, religious registry certs) must be accompanied by an official non-availability statement.', timestamp: '10:05 AM' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 space-y-20">
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
          Supercharge Your Filing Workflow
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          USCIS-Journey bundles secure encryption, real-time background scrapers, and generative policy search engines into a unified case console.
        </p>
      </div>

      {/* Feature 1: Real-Time Tracker & Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="w-12 h-12 bg-indigo-50 border border-indigo-100 rounded-xl flex items-center justify-center text-indigo-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Government Sync & Progress Timeline</h2>
          <p className="text-slate-600 leading-relaxed">
            Our background scraping worker interfaces directly with the USCIS Case Status system. When status changes are verified:
          </p>
          <ul className="space-y-3 text-sm text-slate-600">
            <li className="flex items-center space-x-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
              <span>Timelines auto-adjust future milestones based on dynamic office averages.</span>
            </li>
            <li className="flex items-center space-x-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
              <span>Actual vs. Estimated schedules notify you of delayed milestones.</span>
            </li>
            <li className="flex items-center space-x-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
              <span>Multi-user views share status timelines instantly with attorneys or relatives.</span>
            </li>
          </ul>
        </div>
        
        {/* Render Preview Component */}
        <Card className="bg-slate-50 border border-slate-200 shadow-sm p-8">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-6">Visual Timeline Component</h3>
          <Timeline steps={steps} />
        </Card>
      </div>

      {/* Feature 2: Document Vault with OCR Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center lg:flex-row-reverse">
        <div className="lg:order-2 space-y-6">
          <div className="w-12 h-12 bg-teal-50 border border-teal-100 rounded-xl flex items-center justify-center text-teal-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Secure Document Vault with OCR Pre-fill</h2>
          <p className="text-slate-600 leading-relaxed">
            Eliminate tedious form filling. Simply upload birth registry forms, tax transcripts, or passports:
          </p>
          <ul className="space-y-3 text-sm text-slate-600">
            <li className="flex items-center space-x-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-600" />
              <span>**Direct Uploads**: Pre-signed URLs avoid exposing local servers to files.</span>
            </li>
            <li className="flex items-center space-x-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-600" />
              <span>**Malware Scanning**: Integration with ClamAV deletes infected files before indexing.</span>
            </li>
            <li className="flex items-center space-x-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-600" />
              <span>**OCR Data Extraction**: Extract names and dates to auto-fill official PDF forms.</span>
            </li>
          </ul>
        </div>

        {/* Visual Preview */}
        <Card className="lg:order-1 bg-white border border-slate-200/80 shadow-sm p-8 space-y-6">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Dynamic OCR Extraction Ring</h3>
          <div className="flex flex-col sm:flex-row items-center justify-around gap-6">
            <ProgressChart percent={94} label="OCR Accuracy Ratio" />
            <div className="space-y-4 text-xs">
              <div className="border border-slate-100 rounded-lg p-3 bg-slate-50">
                <span className="font-semibold block text-slate-400">PASSPORT NO:</span>
                <span className="font-mono text-brand-primary">US-1234567A</span>
              </div>
              <div className="border border-slate-100 rounded-lg p-3 bg-slate-50">
                <span className="font-semibold block text-slate-400">BIRTH DATE:</span>
                <span className="font-mono text-brand-primary">OCT 14, 1996</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Feature 3: RAG AI Assistant Chatbot */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="w-12 h-12 bg-rose-50 border border-rose-100 rounded-xl flex items-center justify-center text-rose-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Immigration RAG Assistant</h2>
          <p className="text-slate-600 leading-relaxed">
            Get accurate answers referencing verified USCIS Guidelines. The assistant processes queries and matches exact sections of the policy manuals.
          </p>
          <ul className="space-y-3 text-sm text-slate-600">
            <li className="flex items-center space-x-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
              <span>Streamed responses based on LlamaIndex retrieval frameworks.</span>
            </li>
            <li className="flex items-center space-x-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
              <span>Cite official instructions and direct page link mappings.</span>
            </li>
            <li className="flex items-center space-x-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
              <span>Provides a history panel to retrieve previous guidelines discussions.</span>
            </li>
          </ul>
        </div>

        {/* AIChat Component Integration */}
        <div className="border border-slate-200 rounded-xl shadow-md overflow-hidden bg-white">
          <AIChat 
            messages={initialMessages} 
            onSubmitMessage={(msg) => console.log('Mock Chat Send:', msg)}
            isLoading={false}
          />
        </div>
      </div>
    </div>
  );
}
