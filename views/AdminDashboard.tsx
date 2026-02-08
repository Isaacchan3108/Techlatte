
import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, Plus, Edit3, Trash2, Eye, Save, X, Image as ImageIcon, ArrowLeft, Upload, Languages, GripVertical, Globe, Info, LogOut, ShieldAlert, ShieldCheck, User as UserIcon, Tag, Target, SearchCode, Megaphone, Loader2, Inbox, CheckCircle2, Clock, MessageSquare
} from 'lucide-react';
import { Button, Badge, Card } from '../components/UI';
import { CaseStudy, User, RFQ } from '../types';
import { db } from '../lib/db';
import { auth } from '../lib/auth';

interface AdminDashboardProps {
  onBack: () => void;
  onLogout: () => void;
  user: User;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBack, onLogout, user }) => {
  const [activeTab, setActiveTab] = useState<'products' | 'inquiries'>('products');
  const [products, setProducts] = useState<CaseStudy[]>([]);
  const [rfqs, setRfqs] = useState<RFQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Partial<CaseStudy>>({});
  const [previewLang, setPreviewLang] = useState<'zh' | 'en'>('zh'); 
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [draggedItemIndex, setDraggedItemIndex] = useState<number | null>(null);

  const canCreate = auth.hasPermission(user, 'create');
  const canEdit = auth.hasPermission(user, 'edit');
  const canDelete = auth.hasPermission(user, 'delete');
  const canReorder = auth.hasPermission(user, 'reorder');

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    setLoading(true);
    if (activeTab === 'products') {
      const data = await db.products.list();
      setProducts(data);
    } else {
      const data = await db.rfqs.list();
      setRfqs(data);
    }
    setLoading(false);
  };

  const handleEdit = (product: CaseStudy) => {
    if (!canEdit) return;
    setCurrentProduct({ ...product });
    setIsEditing(true);
  };

  const handleCreate = () => {
    if (!canCreate) return;
    setCurrentProduct({
      id: `new-${Date.now()}`,
      partnerName: '',
      productName: '',
      productNameEn: '',
      category: '',
      categoryEn: '',
      description: '',
      descriptionEn: '',
      imageUrl: '',
      result: '',
      resultEn: '',
      region: 'Global',
      tags: [],
      status: 'active'
    });
    setIsEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canEdit) return;
    await db.products.upsert(currentProduct as CaseStudy);
    setIsEditing(false);
    loadData();
  };

  const handleDelete = async (id: string) => {
    if (!canDelete) return;
    if (confirm('確定要刪除此產品嗎？')) {
      await db.products.delete(id);
      loadData();
    }
  };

  const handleStatusUpdate = async (id: string, status: RFQ['status']) => {
    await db.rfqs.updateStatus(id, status);
    loadData();
  };

  if (isEditing) {
    const pName = previewLang === 'zh' ? currentProduct.productName : (currentProduct.productNameEn || currentProduct.productName);
    const pDesc = previewLang === 'zh' ? currentProduct.description : (currentProduct.descriptionEn || currentProduct.description);

    return (
      <div className="fixed inset-0 z-50 bg-stone-50 overflow-hidden flex flex-col">
        <div className="px-6 py-4 border-b border-stone-200 flex justify-between items-center bg-stone-900 text-white shadow-md">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsEditing(false)} className="p-2 hover:bg-stone-800 rounded-full transition-colors text-stone-400">
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-lg font-bold font-serif">編輯分銷商機: {currentProduct.productName || '新產品'}</h2>
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => setIsEditing(false)} className="text-stone-300">取消</Button>
            <Button onClick={handleSave} className="bg-brand-600 hover:bg-brand-500 shadow-gold border-none">
              <Save className="w-4 h-4 mr-2" /> 儲存變更
            </Button>
          </div>
        </div>
        <div className="flex-1 flex overflow-hidden">
          <div className="w-full lg:w-1/2 overflow-y-auto p-10 bg-white">
            <form className="space-y-10 max-w-3xl mx-auto pb-20">
              {/* Image Section */}
              <div className="space-y-4">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">產品主圖</label>
                <div 
                  onClick={() => canEdit && fileInputRef.current?.click()}
                  className="relative h-64 w-full bg-stone-50 rounded-2xl border-2 border-dashed border-stone-200 flex flex-col items-center justify-center overflow-hidden hover:border-brand-500 transition-all cursor-pointer"
                >
                  {currentProduct.imageUrl ? <img src={currentProduct.imageUrl} className="w-full h-full object-cover" /> : <ImageIcon className="w-12 h-12 text-stone-300" />}
                  <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={e => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => setCurrentProduct(prev => ({ ...prev, imageUrl: reader.result as string }));
                      reader.readAsDataURL(file);
                    }
                  }} />
                </div>
              </div>

              {/* Info Section */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">供應商 Partner</label>
                  <input type="text" value={currentProduct.partnerName || ''} onChange={e => setCurrentProduct({...currentProduct, partnerName: e.target.value})} className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">分銷地區 Region</label>
                  <input type="text" value={currentProduct.region || ''} onChange={e => setCurrentProduct({...currentProduct, region: e.target.value})} className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl outline-none" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">產品名稱 (中)</label>
                  <input type="text" value={currentProduct.productName || ''} onChange={e => setCurrentProduct({...currentProduct, productName: e.target.value})} className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">Product Name (EN)</label>
                  <input type="text" value={currentProduct.productNameEn || ''} onChange={e => setCurrentProduct({...currentProduct, productNameEn: e.target.value})} className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl outline-none" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">詳細介紹 (中)</label>
                <textarea rows={4} value={currentProduct.description || ''} onChange={e => setCurrentProduct({...currentProduct, description: e.target.value})} className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl outline-none resize-none" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-wider">Full Description (EN)</label>
                <textarea rows={4} value={currentProduct.descriptionEn || ''} onChange={e => setCurrentProduct({...currentProduct, descriptionEn: e.target.value})} className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl outline-none resize-none" />
              </div>
            </form>
          </div>
          <div className="hidden lg:flex lg:w-1/2 bg-stone-100 border-l border-stone-200 p-12 justify-center items-start overflow-y-auto">
             <div className="w-full max-w-sm bg-white rounded-3xl shadow-xl overflow-hidden border border-stone-200">
                <div className="h-48 bg-stone-200">
                  {currentProduct.imageUrl && <img src={currentProduct.imageUrl} className="w-full h-full object-cover" />}
                </div>
                <div className="p-6 space-y-3">
                  <Badge color="blue" className="text-[10px] uppercase font-bold">{currentProduct.partnerName || 'Supplier'}</Badge>
                  <h3 className="text-xl font-bold font-serif">{pName || 'Preview Name'}</h3>
                  <p className="text-sm text-stone-500 leading-relaxed line-clamp-4">{pDesc || 'Description preview...'}</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="bg-white border-b border-stone-200 px-8 py-4 flex justify-between items-center sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-6">
          <button onClick={onBack} className="p-2 hover:bg-stone-100 rounded-full text-stone-500 transition-colors"><ArrowLeft className="w-6 h-6" /></button>
          <div className="flex bg-stone-100 p-1 rounded-xl">
             <button onClick={() => setActiveTab('products')} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'products' ? 'bg-white shadow text-brand-600' : 'text-stone-400'}`}>產品管理</button>
             <button onClick={() => setActiveTab('inquiries')} className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'inquiries' ? 'bg-white shadow text-brand-600' : 'text-stone-400'}`}>分銷詢盤</button>
          </div>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center gap-3 mr-4">
             <div className="text-right">
               <p className="text-xs font-bold text-stone-900">{user.name}</p>
               <p className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">{user.role}</p>
             </div>
             <div className="w-9 h-9 rounded-full bg-brand-50 border border-brand-200 flex items-center justify-center text-brand-600"><UserIcon className="w-4 h-4" /></div>
          </div>
          <Button onClick={onLogout} variant="outline" className="text-stone-400 border-stone-200 hover:text-red-600"><LogOut className="w-4 h-4" /></Button>
          {activeTab === 'products' && (
            <Button onClick={handleCreate} disabled={!canCreate} className="bg-brand-600 text-white shadow-gold border-none"><Plus className="w-4 h-4 mr-2" /> 新增商機</Button>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-8">
        {loading ? (
          <div className="p-32 text-center">
            <Loader2 className="w-12 h-12 animate-spin mx-auto text-brand-500 mb-4" />
            <p className="text-xs font-bold text-stone-400 uppercase tracking-widest">正在載入後台數據...</p>
          </div>
        ) : activeTab === 'products' ? (
          <Card className="overflow-hidden border-stone-200 shadow-sm bg-white rounded-2xl">
            <table className="w-full text-left">
              <thead className="bg-stone-50 text-stone-400 font-bold text-[10px] uppercase tracking-widest border-b">
                <tr>
                  <th className="px-8 py-5">分銷產品</th>
                  <th className="px-8 py-5">供應商/地區</th>
                  <th className="px-8 py-5 text-right">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {products.map(p => (
                  <tr key={p.id} className="hover:bg-stone-50/50">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <img src={p.imageUrl} className="w-12 h-12 rounded-xl object-cover border" />
                        <div>
                          <p className="font-bold text-stone-900">{p.productName}</p>
                          <p className="text-[10px] text-stone-400 uppercase font-bold">{p.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2">
                        <Badge color="blue" className="text-[10px]">{p.partnerName}</Badge>
                        <span className="text-xs text-stone-400">/</span>
                        <span className="text-xs font-bold text-stone-600">{p.region}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => handleEdit(p)} className="p-2 hover:bg-brand-50 text-stone-400 hover:text-brand-600 rounded-lg"><Edit3 className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(p.id)} className="p-2 hover:bg-red-50 text-stone-400 hover:text-red-500 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        ) : (
          <div className="grid gap-4">
            {rfqs.length === 0 ? (
              <div className="p-20 text-center bg-white rounded-3xl border-2 border-dashed border-stone-200">
                 <Inbox className="w-12 h-12 text-stone-200 mx-auto mb-4" />
                 <p className="text-stone-400 font-bold">目前尚無分銷詢盤</p>
              </div>
            ) : rfqs.map(rfq => (
              <Card key={rfq.id} className="p-6 flex items-center justify-between hover:border-brand-200 transition-all">
                <div className="flex items-center gap-6">
                   <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${rfq.status === 'pending' ? 'bg-orange-50 text-orange-500' : rfq.status === 'negotiating' ? 'bg-blue-50 text-blue-500' : 'bg-green-50 text-green-500'}`}>
                      {rfq.status === 'pending' ? <Clock className="w-6 h-6" /> : rfq.status === 'negotiating' ? <MessageSquare className="w-6 h-6" /> : <CheckCircle2 className="w-6 h-6" />}
                   </div>
                   <div>
                     <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-bold text-stone-900">{rfq.distributorName}</h4>
                        <Badge color={rfq.status === 'pending' ? 'yellow' : rfq.status === 'negotiating' ? 'blue' : 'green'} className="text-[10px] uppercase">{rfq.status}</Badge>
                     </div>
                     <p className="text-sm text-stone-500">對產品 <span className="text-brand-600 font-bold">"{rfq.productName}"</span> 表達了代理興趣</p>
                   </div>
                </div>
                <div className="flex gap-2">
                   <Button size="sm" variant="outline" onClick={() => handleStatusUpdate(rfq.id, 'negotiating')}>開始洽談</Button>
                   <Button size="sm" className="bg-stone-900" onClick={() => handleStatusUpdate(rfq.id, 'closed')}>結案</Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
