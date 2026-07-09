'use client';

import React from 'react';
import { Card, Button } from '@uscis-journey/ui';

export default function Resources() {
  const articles = [
    { title: 'Navigating Marriage Green Cards (I-130)', category: 'Guides', description: 'Step-by-step documentation checklist to demonstrate a bona fide relationship.', duration: '10 min read' },
    { title: 'Filing Fee Updates for FY 2026', category: 'News', description: 'What you need to know about recent changes to application and biometrics fees.', duration: '5 min read' },
    { title: 'Preparing for the Naturalization Interview', category: 'Prep', description: 'A breakdown of historical civics test questions and english vocabulary rules.', duration: '12 min read' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 space-y-20">
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
          Immigration Resources & Guides
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          Stay informed with our curated library of form instructions, filing updates, and compliance tutorials.
        </p>
      </div>

      {/* Featured Articles Section */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-slate-900 border-b pb-3">Latest Articles & Tutorials</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((art, idx) => (
            <Card key={idx} hoverEffect className="flex flex-col justify-between h-72">
              <div className="space-y-3">
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">{art.category}</span>
                <h3 className="text-lg font-bold text-slate-900 leading-snug">{art.title}</h3>
                <p className="text-slate-600 text-xs leading-relaxed">{art.description}</p>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>{art.duration}</span>
                <span className="text-indigo-600 font-semibold group-hover:underline cursor-pointer">Read Guide →</span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Checklist Downloader Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-slate-900 text-white rounded-3xl p-12 shadow-lg">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold tracking-tight">Interactive Document Checklists</h2>
          <p className="text-slate-350 text-sm leading-relaxed">
            Ensure you submit a complete package. Download or fill our free USCIS check sheets specifying exact evidence types needed for green card adjustments.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={() => window.location.href = '/contact'} variant="primary" className="bg-indigo-600 hover:bg-indigo-700">
              Access Document Portal
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 flex items-center justify-between">
            <div>
              <span className="font-bold text-sm block">Adjustment of Status Checklist</span>
              <span className="text-xs text-slate-400">Updated for 2026 filings</span>
            </div>
            <span className="text-indigo-400 font-bold text-xs cursor-pointer hover:underline">Get Checklist</span>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 flex items-center justify-between">
            <div>
              <span className="font-bold text-sm block">Employment Authorization Guide</span>
              <span className="text-xs text-slate-400">For I-765 OPT/STEM and Work cases</span>
            </div>
            <span className="text-indigo-400 font-bold text-xs cursor-pointer hover:underline">Get Checklist</span>
          </div>
        </div>
      </div>
    </div>
  );
}
