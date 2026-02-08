import React from 'react';
import { Search, Filter, ArrowRight } from '../components/Icons';
import { Card, Button, Badge } from '../components/UI';
import { MOCK_PRODUCTS } from '../constants';

export const DistributorDashboard: React.FC = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Distributor Hub</h1>
          <p className="text-slate-500">Discover zero-inventory opportunities and high-margin hardware.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">My RFQs</Button>
          <Button variant="primary">Marketplace</Button>
        </div>
      </div>

      <div className="bg-gradient-to-r from-brand-900 to-brand-700 rounded-2xl p-8 text-white mb-10 shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">Find Next-Gen AI Hardware</h2>
          <p className="text-brand-100 mb-6 text-lg">Connect directly with manufacturers. No middleman. Full transparency.</p>
          <div className="flex gap-2 bg-white/10 p-2 rounded-lg backdrop-blur-sm border border-white/20">
             <Search className="w-5 h-5 text-white/70 ml-2 mt-2.5" />
             <input type="text" placeholder="Search for GPUs, Servers, IoT..." className="bg-transparent border-none text-white placeholder-brand-200 focus:ring-0 flex-grow py-2 px-2 outline-none" />
             <Button className="bg-white text-brand-900 hover:bg-brand-50">Search</Button>
          </div>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-white/5 skew-x-12 transform translate-x-12"></div>
      </div>

      <div className="mb-6 flex justify-between items-center">
        <h3 className="text-xl font-bold text-slate-900">Recommended for your Region (APAC)</h3>
        <Button variant="ghost" size="sm" className="text-brand-600">View All <ArrowRight className="w-4 h-4 ml-1" /></Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_PRODUCTS.map(product => (
          <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-all group">
            <div className="relative h-48 overflow-hidden">
              <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-3 right-3">
                 <Badge color="blue">{product.category}</Badge>
              </div>
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-lg text-slate-900">{product.name}</h4>
                <span className="font-mono text-slate-600 font-medium">${product.price.toLocaleString()}</span>
              </div>
              <p className="text-slate-500 text-sm mb-4 line-clamp-2">{product.description}</p>
              
              <div className="bg-slate-50 p-3 rounded-lg text-xs space-y-1 mb-4">
                 {Object.entries(product.specs).map(([key, val]) => (
                   <div key={key} className="flex justify-between">
                     <span className="text-slate-500">{key}</span>
                     <span className="font-medium text-slate-900">{val}</span>
                   </div>
                 ))}
                 <div className="flex justify-between border-t border-slate-200 pt-1 mt-1">
                   <span className="text-slate-500">MOQ</span>
                   <span className="font-medium text-brand-600">{product.moq} Units</span>
                 </div>
              </div>

              <Button className="w-full">Request Quote</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};