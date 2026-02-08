import React, { useState } from 'react';
import { 
  Users, Package, TrendingUp, MessageSquare, Plus, Search, Filter, Zap, Globe 
} from '../components/Icons';
import { Card, Button, Badge, StatCard } from '../components/UI';
import { MOCK_PRODUCTS, MOCK_RFQS, MOCK_DISTRIBUTORS } from '../constants';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { CHART_DATA_LEADS } from '../constants';

export const BrandDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'matching'>('overview');

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Total Views" value="24.5k" trend="12%" trendUp icon={<Globe className="w-5 h-5" />} />
        <StatCard title="Active RFQs" value="18" trend="4%" trendUp icon={<MessageSquare className="w-5 h-5" />} />
        <StatCard title="Partner Reach" value="12 Regions" trend="2" trendUp icon={<Users className="w-5 h-5" />} />
        <StatCard title="Conversion Rate" value="3.2%" trend="0.1%" trendUp={false} icon={<TrendingUp className="w-5 h-5" />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="col-span-2 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Lead Generation Velocity</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CHART_DATA_LEADS}>
                <XAxis dataKey="name" fontSize={12} stroke="#94a3b8" />
                <YAxis fontSize={12} stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                  cursor={{ fill: '#f1f5f9' }}
                />
                <Bar dataKey="value" fill="#0284c7" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Recent Inquiries (RFQs)</h3>
          <div className="space-y-4">
            {MOCK_RFQS.map(rfq => (
              <div key={rfq.id} className="flex items-start justify-between p-3 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-colors cursor-pointer">
                <div>
                  <p className="font-medium text-slate-900">{rfq.distributorName}</p>
                  <p className="text-xs text-slate-500">Interested in: {rfq.productName}</p>
                </div>
                <Badge color={rfq.status === 'negotiating' ? 'yellow' : 'blue'}>{rfq.status}</Badge>
              </div>
            ))}
            <Button variant="ghost" size="sm" className="w-full text-brand-600">View All Inquiries</Button>
          </div>
        </Card>
      </div>
    </div>
  );

  const renderProducts = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-slate-900">Product Portfolio</h2>
        <Button><Plus className="w-4 h-4 mr-2" /> Add Product</Button>
      </div>

      <Card className="overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-medium text-slate-600">Product Name</th>
              <th className="px-6 py-4 font-medium text-slate-600">Category</th>
              <th className="px-6 py-4 font-medium text-slate-600">Price (USD)</th>
              <th className="px-6 py-4 font-medium text-slate-600">Regions</th>
              <th className="px-6 py-4 font-medium text-slate-600">Status</th>
              <th className="px-6 py-4 font-medium text-slate-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {MOCK_PRODUCTS.map(product => (
              <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <img src={product.imageUrl} alt="" className="w-10 h-10 rounded bg-slate-200 object-cover mr-3" />
                    <div>
                      <p className="font-medium text-slate-900">{product.name}</p>
                      <p className="text-xs text-slate-500">MOQ: {product.moq}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-600">{product.category}</td>
                <td className="px-6 py-4 font-medium text-slate-900">${product.price.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <div className="flex gap-1 flex-wrap">
                    {product.regions.map(r => <span key={r} className="text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-600">{r}</span>)}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <Badge color={product.status === 'active' ? 'green' : 'gray'}>{product.status}</Badge>
                </td>
                <td className="px-6 py-4">
                  <Button variant="ghost" size="sm">Edit</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );

  const renderMatching = () => (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h2 className="text-xl font-bold text-slate-900 flex items-center">
             <Zap className="w-5 h-5 text-yellow-500 mr-2" fill="currentColor" /> 
             AI Distributor Matching
           </h2>
           <p className="text-slate-500 text-sm mt-1">Based on your product specs, we found these high-potential partners.</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input type="text" placeholder="Search by region..." className="pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-brand-500 outline-none" />
          </div>
          <Button variant="outline"><Filter className="w-4 h-4 mr-2" /> Filter</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_DISTRIBUTORS.map(dist => (
          <Card key={dist.id} className="p-6 flex flex-col h-full hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <img src={dist.logoUrl} alt={dist.name} className="w-12 h-12 rounded-full border border-slate-100" />
                <div>
                  <h4 className="font-bold text-slate-900 flex items-center">
                    {dist.name} 
                    {dist.verified && <Zap className="w-3 h-3 text-blue-500 ml-1 fill-current" />}
                  </h4>
                  <p className="text-xs text-slate-500">{dist.region}</p>
                </div>
              </div>
              <Badge color="green">95% Match</Badge>
            </div>
            
            <div className="space-y-3 mb-6 flex-grow">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Revenue</span>
                <span className="font-medium text-slate-900">{dist.annualRevenue}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Focus</span>
                <span className="font-medium text-slate-900 text-right">{dist.focusIndustries.join(', ')}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex gap-2">
              <Button className="flex-1" size="sm">Connect</Button>
              <Button variant="outline" size="sm">View Profile</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Brand Dashboard</h1>
        <p className="text-slate-500">Manage your products and find distribution partners.</p>
      </div>

      <div className="flex border-b border-slate-200 mb-6">
        <button 
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === 'overview' ? 'border-brand-600 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
        >
          Overview
        </button>
        <button 
          onClick={() => setActiveTab('products')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === 'products' ? 'border-brand-600 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
        >
          My Products
        </button>
        <button 
          onClick={() => setActiveTab('matching')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === 'matching' ? 'border-brand-600 text-brand-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
        >
          Partner Matching
        </button>
      </div>

      {activeTab === 'overview' && renderOverview()}
      {activeTab === 'products' && renderProducts()}
      {activeTab === 'matching' && renderMatching()}
    </div>
  );
};