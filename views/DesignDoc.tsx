import React from 'react';
import { Card, Badge } from '../components/UI';
import { FileText, ArrowRight } from '../components/Icons';

export const DesignDoc: React.FC = () => {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Platform Design Documentation</h1>
      <p className="text-slate-500 mb-8">Specification, Logic Flow, and Style Guide.</p>

      <div className="space-y-12">
        {/* Section 1: Platform Identity */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-6 h-6 rounded bg-brand-600 text-white text-xs flex items-center justify-center">1</span>
            Mission & Positioning
          </h2>
          <Card className="p-6">
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wide mb-2">Core Mission</h3>
                <p className="text-sm text-slate-600">To democratize cross-border hardware distribution by removing inventory risks and digitizing the Business Development process.</p>
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wide mb-2">Value Prop</h3>
                <ul className="text-sm text-slate-600 space-y-1 list-disc pl-4">
                  <li>Zero Inventory Agency</li>
                  <li>Digital BD (Business Development)</li>
                  <li>Risk-free Market Entry</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wide mb-2">Target Users</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge color="blue">Brands (Suppliers)</Badge>
                  <Badge color="green">Distributors / SIs</Badge>
                  <Badge color="gray">Admins</Badge>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Section 2: Flow Chart */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-6 h-6 rounded bg-brand-600 text-white text-xs flex items-center justify-center">2</span>
            Platform Logic Flow
          </h2>
          <Card className="p-8 bg-slate-50">
            <div className="flex flex-col gap-6 items-center">
              {/* Step 1 */}
              <div className="w-full max-w-2xl flex items-center">
                <div className="w-1/3 text-right pr-4">
                  <h4 className="font-bold text-brand-700">Brand Onboarding</h4>
                  <p className="text-xs text-slate-500">Upload Product Specs, Region Targets, MOQ</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-brand-200 border-4 border-white shadow flex-shrink-0"></div>
                <div className="w-1/3 pl-4 border-l-2 border-dashed border-slate-300 h-16 ml-[15px] -mt-[30px] -mb-[30px]"></div>
              </div>
              
              {/* Step 2 */}
              <div className="w-full max-w-2xl flex items-center">
                 <div className="w-1/3 hidden md:block"></div>
                 <div className="w-8 h-8 rounded-full bg-indigo-500 border-4 border-white shadow flex-shrink-0 z-10 flex items-center justify-center">
                    <span className="text-[10px] text-white">AI</span>
                 </div>
                 <div className="w-1/3 pl-4">
                   <h4 className="font-bold text-indigo-700">Matching Engine</h4>
                   <p className="text-xs text-slate-500">Matches Product Attributes ↔ Distributor Database</p>
                 </div>
              </div>

              {/* Step 3 */}
              <div className="w-full max-w-2xl flex items-center">
                <div className="w-1/3 text-right pr-4">
                  <h4 className="font-bold text-slate-700">Connection & RFQ</h4>
                  <p className="text-xs text-slate-500">Distributor views listing → Sends RFQ → Brand Approves</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-slate-200 border-4 border-white shadow flex-shrink-0"></div>
                 <div className="w-1/3 pl-4 border-l-2 border-dashed border-slate-300 h-16 ml-[15px] -mt-[30px] -mb-[30px] hidden md:block"></div>
              </div>

               {/* Step 4 */}
               <div className="w-full max-w-2xl flex items-center">
                 <div className="w-1/3 hidden md:block"></div>
                 <div className="w-8 h-8 rounded-full bg-green-500 border-4 border-white shadow flex-shrink-0 z-10"></div>
                 <div className="w-1/3 pl-4">
                   <h4 className="font-bold text-green-700">Deal Tracking</h4>
                   <p className="text-xs text-slate-500">Lead Status Updates → Commission Calculation</p>
                 </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Section 3: Visual Styles */}
        <section>
           <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-6 h-6 rounded bg-brand-600 text-white text-xs flex items-center justify-center">3</span>
            Visual Style Directions
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
             <div className="p-4 border border-slate-200 rounded-lg">
               <h4 className="font-bold text-slate-900 mb-2">1. Enterprise Clean (Current)</h4>
               <p className="text-xs text-slate-500">White background, slate text, high contrast borders. Focus on data readability. Used in this prototype.</p>
             </div>
             <div className="p-4 bg-slate-900 rounded-lg border border-slate-800">
               <h4 className="font-bold text-white mb-2">2. Deep Tech / Dark Mode</h4>
               <p className="text-xs text-slate-400">Dark blue/black backgrounds, neon accents (cyan/purple). Implies high-performance hardware/gaming.</p>
             </div>
             <div className="p-4 bg-slate-100 rounded-lg shadow-[inset_0_2px_4px_rgba(0,0,0,0.06)]">
               <h4 className="font-bold text-slate-900 mb-2">3. Neumorphism</h4>
               <p className="text-xs text-slate-500">Soft shadows, extruded elements. Feels tactile but can be lower contrast. Good for simple dashboards.</p>
             </div>
             <div className="p-4 border border-slate-200 rounded-lg bg-white/50 backdrop-blur-sm">
               <h4 className="font-bold text-slate-900 mb-2">4. Glassmorphism / Web3</h4>
               <p className="text-xs text-slate-500">Translucent cards, background blurs, gradients. Very modern, "future of distribution" feel.</p>
             </div>
          </div>
        </section>
      </div>
    </div>
  );
};