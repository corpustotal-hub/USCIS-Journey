'use client';

import React from 'react';
import { Card } from '@uscis-journey/ui';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16 space-y-20">
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
          Our Mission & Security Blueprint
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          USCIS-Journey is built by engineers and legal technology advisors dedicated to transparency, speed, and privacy in immigration filings.
        </p>
      </div>

      {/* Corporate Mission/Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">Democratizing Immigration Tools</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Immigration pathways are often stressful, expensive, and opaque. We believe every family and applicant deserves access to enterprise-grade tools that demystify form checking, biometrics scheduling, and document checks.
          </p>
          <p className="text-slate-600 text-sm leading-relaxed">
            Our platform does not provide legal advice; instead, it aggregates official policy guidelines and automates routine scraping tasks so you can coordinate with legal counsel or file independently with complete clarity.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">Security & Privacy by Design</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Immigration records represent the highest level of PII. We hold ourselves to bank-level security criteria:
          </p>
          <ul className="space-y-3.5 text-xs text-slate-600">
            <li className="flex items-center space-x-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
              <span>**Isolated Storage**: Private S3 buckets secured with AWS KMS.</span>
            </li>
            <li className="flex items-center space-x-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
              <span>**Envelope Encryption**: Sensitive items are encrypted in-memory before database writing.</span>
            </li>
            <li className="flex items-center space-x-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
              <span>**Strict Audit Logging**: Immutable tracking of database mutations.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Core Values */}
      <div className="space-y-8">
        <h2 className="text-2xl font-bold text-slate-900 text-center">Our Operating Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="space-y-3">
            <h3 className="font-bold text-slate-900 text-base">Transparency</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              We list direct sources and citations. Our AI does not invent rules; it retrieves verified manuals.
            </p>
          </Card>
          
          <Card className="space-y-3">
            <h3 className="font-bold text-slate-900 text-base">Security First</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              We never sell or distribute client file inputs. Security is our license to operate.
            </p>
          </Card>

          <Card className="space-y-3">
            <h3 className="font-bold text-slate-900 text-base">Accessibility</h3>
            <p className="text-slate-600 text-xs leading-relaxed">
              Clean UI conforming to WAI-ARIA and Stitch layouts, serving clients across all devices.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
