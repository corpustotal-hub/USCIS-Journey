'use client';

import React from 'react';
import { Button, Card, Table } from '@uscis-journey/ui';

export default function Pricing() {
  const tableHeaders = ['Core Feature', 'Free Tracker', 'Pro Applicant', 'Attorney Team'];
  const tableRows = [
    ['Daily Scrapers Sync', 'Yes (1 Case)', 'Yes (Unlimited)', 'Yes (Unlimited)'],
    ['Security Standard', 'SSL/AES-256', 'KMS Envelope Encryption', 'KMS Envelope + Audit Logs'],
    ['AI Assistant (RAG)', 'No', 'Yes (Unlimited)', 'Yes (Unlimited)'],
    ['OCR Document Parsing', 'No', 'Yes', 'Yes'],
    ['Notifications Channels', 'Email Only', 'Email, SMS & Push', 'Email, SMS, Push & Custom Webhooks'],
    ['Attorney Dashboard Link', 'No', 'Yes', 'Yes (Multi-tenant Portal)'],
    ['Support Response', 'Community', '24h Help Desk', 'Priority Slack SLA'],
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 space-y-20">
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
          Flexible Plans for Every Journey
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          From basic tracking to full attorney firm collaborations, select a plan that fits your visa or citizenship goals.
        </p>
      </div>

      {/* Pricing Grids */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Basic Plan */}
        <Card className="flex flex-col justify-between border-slate-200">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Free Tracker</h3>
              <p className="text-xs text-slate-400">Essential status updates for single applicants</p>
            </div>
            <div className="flex items-baseline">
              <span className="text-4xl font-extrabold text-slate-900">$0</span>
              <span className="text-sm font-semibold text-slate-400">/ forever</span>
            </div>
            <ul className="space-y-3.5 text-xs text-slate-600">
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <span>Track 1 Active Receipt Number</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <span>Daily Status Sync Notifications</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <span>Basic visual progression timeline</span>
              </li>
              <li className="flex items-center space-x-2 text-slate-350 line-through">
                <span>No AI Assistant / OCR scanning</span>
              </li>
            </ul>
          </div>
          <div className="pt-8">
            <Button onClick={() => window.location.href = '/contact'} variant="outline" className="w-full">
              Get Started
            </Button>
          </div>
        </Card>

        {/* Pro Plan */}
        <Card className="flex flex-col justify-between border-2 border-indigo-600 relative">
          <div className="absolute top-0 right-6 transform -translate-y-1/2">
            <span className="bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Most Popular
            </span>
          </div>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Pro Applicant</h3>
              <p className="text-xs text-slate-450">Everything needed for comprehensive filings</p>
            </div>
            <div className="flex items-baseline">
              <span className="text-4xl font-extrabold text-slate-900">$29</span>
              <span className="text-sm font-semibold text-slate-400">/ case pack</span>
            </div>
            <ul className="space-y-3.5 text-xs text-slate-600">
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                <span>Unlimited Receipt Tracker Syncs</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                <span>Email, SMS & Push Alert channels</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                <span>Unlimited RAG AI Assistant Chat</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                <span>Secure Document Vault (5GB Storage)</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                <span>OCR Passport & Birth record pre-fill</span>
              </li>
            </ul>
          </div>
          <div className="pt-8">
            <Button onClick={() => window.location.href = '/contact'} variant="primary" className="w-full bg-indigo-600 hover:bg-indigo-700">
              Start Pro Journey
            </Button>
          </div>
        </Card>

        {/* Attorney Plan */}
        <Card className="flex flex-col justify-between border-slate-200">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Attorney Team</h3>
              <p className="text-xs text-slate-400">For law firms managing client portfolios</p>
            </div>
            <div className="flex items-baseline">
              <span className="text-4xl font-extrabold text-slate-900">$149</span>
              <span className="text-sm font-semibold text-slate-400">/ month</span>
            </div>
            <ul className="space-y-3.5 text-xs text-slate-600">
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                <span>Custom Portal to review client vaults</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                <span>Secure case-sharing and message threads</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                <span>Export data payloads directly to forms</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                <span>Audit logging panels for compliance</span>
              </li>
            </ul>
          </div>
          <div className="pt-8">
            <Button onClick={() => window.location.href = '/contact'} variant="outline" className="w-full">
              Contact Sales
            </Button>
          </div>
        </Card>
      </div>

      {/* Feature Matrix Table */}
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900">Feature Matrix</h2>
          <p className="text-slate-500 text-xs">Complete feature catalog comparisons across pricing brackets</p>
        </div>
        <Table headers={tableHeaders} rows={tableRows} />
      </div>
    </div>
  );
}
