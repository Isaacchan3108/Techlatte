
import React, { useState, useMemo, useEffect } from 'react';
import { 
  Zap, Coffee, Globe, ArrowRight, Loader2, CheckCircle, ShieldCheck, BarChart3, Globe2, Target, Layers, X
} from 'lucide-react';
import { Button } from '../components/UI';
import { PLATFORM_STATS, PARTNERS } from '../constants';
import { CaseStudy } from '../types';
import { db } from '../lib/db';

// -------------------------------------------------------------------------
// 在這裡更換您的 Google 表單連結
// -------------------------------------------------------------------------
const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSe-XoXfX_xxxx_PLACEHOLDER_xxxx/viewform?embedded=true";

const TRANSLATIONS = {
  zh: {
    nav: { featured: "精選商機", contact: "聯繫我們" },
    hero: { tag: "需求導向 • 跨境分銷整合商", title1: "定義跨境分銷", title2: "整合全球創新需求", desc: "我們不僅是媒合，更是您在跨境貿易中的戰略整合夥伴。透過市場大數據洞察，我們連結全球頂尖硬體與當地最強渠道。", cta: "瀏覽當前商機" },
    showcase: { title: "全球精選分銷商機", subtitle: "基於市場需求導向嚴選，助您精準鎖定具備高轉化潛力的硬體商機。", tabs: { ces: "CES 全球首發", my: "東南亞趨勢", tw: "台灣研發" } },
    about: {
      title: "需求導向的整合體系",
      subtitle: "Tech Latte 致力於建構透明、高效且具備深度洞察的跨境分銷生態",
      cards: [
        { title: "市場需求洞察", desc: "深入分析各地區消費者偏好與市場缺口，確保引進的產品具備天然的銷售動能。", icon: <Target className="w-6 h-6" /> },
        { title: "全球資源整合", desc: "橫跨多國的供應鏈網絡，協助品牌方與分銷商達成深度的戰略協作與技術對接。", icon: <Layers className="w-6 h-6" /> },
        { title: "精準渠道落地", desc: "完善的物流與法規合規整合，縮短產品從工廠到終端消費者的最後一公里。", icon: <Globe2 className="w-6 h-6" /> }
      ]
    },
    partners: { title: "全球戰略合作夥伴" },
    product: { inquiry: "申請分銷", loading: "載入中...", success: "已開啟", modalTitle: "提交分銷意向" }
  },
  en: {
    nav: { featured: "Hot Leads", contact: "Contact" },
    hero: { tag: "Demand-Driven • Cross-Border Integrator", title1: "Redefining Global", title2: "Distribution Integration", desc: "Beyond matchmaking, we are your strategic partner. Integrating global hardware innovations with local market demands through data-driven insights.", cta: "Explore Leads" },
    showcase: { title: "Featured Distribution Leads", subtitle: "Curated based on market demand to ensure high-potential conversion.", tabs: { ces: "CES Global", my: "SEA Trends", tw: "Taiwan Tech" } },
    about: {
      title: "The Integration Framework",
      subtitle: "Building a transparent and efficient ecosystem driven by real-world demand.",
      cards: [
        { title: "Demand Insights", desc: "Analyze regional preferences and market gaps to ensure products have natural sales momentum.", icon: <Target className="w-6 h-6" /> },
        { title: "Global Integration", desc: "Strategic collaboration network connecting brands and distributors with technical precision.", icon: <Layers className="w-6 h-6" /> },
        { title: "Precision Execution", desc: "Seamless logistics and compliance integration to accelerate the go-to-market process.", icon: <Globe2 className="w-6 h-6" /> }
      ]
    },
    partners: { title: "Global Strategic Partners" },
    product: { inquiry: "Inquiry", loading: "Loading...", success: "Opened", modalTitle: "Submit Inquiry" }
  }
};

export const Landing: React.FC = () => {
  const [products, setProducts] = useState<CaseStudy[]>([]);
  const [activeTab, setActiveTab] = useState<string>('CES 2026');
  const [lang, setLang] = useState<'zh' | 'en'>('zh');
  const [showInquiryModal, setShowInquiryModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<CaseStudy | null>(null);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    db.products.active().then(setProducts);
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter(product => product.tags && product.tags.includes(activeTab));
  }, [products, activeTab]);

  const handleInquiry = (product: CaseStudy) => {
    setSelectedProduct(product);
    setShowInquiryModal(true);
    // 鎖定背景捲動
    document.body.style.overflow = 'hidden';
  };

  const closeInquiryModal = () => {
    setShowInquiryModal(false);
    setSelectedProduct(null);
    // 恢復背景捲動
    document.body.style.overflow = 'auto';
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-stone-900 font-sans selection:bg-brand-100 selection:text-brand-900">
      
      {/* 1. Google Form Modal - The Key Update */}
      {showInquiryModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
          <div 
            className="absolute inset-0 bg-stone-950/40 backdrop-blur-md animate-fade-in"
            onClick={closeInquiryModal}
          ></div>
          <div className="relative w-full max-w-4xl bg-white rounded-[2.5rem] shadow-2xl h-[90vh] flex flex-col overflow-hidden animate-fade-in-up">
            <div className="flex justify-between items-center px-8 py-6 border-b border-stone-100">
              <div>
                <h3 className="text-xl font-bold font-serif text-stone-900">{t.product.modalTitle}</h3>
                {selectedProduct && (
                  <p className="text-xs text-brand-600 font-bold uppercase tracking-wider mt-1">
                    Target: {lang === 'zh' ? selectedProduct.productName : selectedProduct.productNameEn}
                  </p>
                )}
              </div>
              <button 
                onClick={closeInquiryModal}
                className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-500 hover:bg-stone-200 hover:text-stone-900 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 bg-stone-50 relative">
              <div className="absolute inset-0 flex items-center justify-center -z-10">
                <Loader2 className="w-8 h-8 animate-spin text-brand-500" />
              </div>
              <iframe 
                src={GOOGLE_FORM_URL}
                className="w-full h-full border-none"
                title="Google Form"
              >
                載入中…
              </iframe>
            </div>
          </div>
        </div>
      )}

      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-stone-100 h-20">
        <div className="max-w-7xl mx-auto px-6 h-full flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-600 rounded-lg flex items-center justify-center text-white shadow-lg"><Coffee className="w-5 h-5" /></div>
            <span className="text-2xl font-bold tracking-tighter font-serif">TECH <span className="text-brand-600">LATTE</span></span>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-8 text-[11px] font-bold uppercase tracking-widest text-stone-400">
               <button onClick={() => scrollToSection('showcase')} className="hover:text-brand-600 transition-colors">{t.nav.featured}</button>
               <button onClick={() => scrollToSection('about')} className="hover:text-brand-600 transition-colors">Framework</button>
            </div>
            <button 
              onClick={() => setLang(l => l === 'zh' ? 'en' : 'zh')} 
              className="p-2 text-stone-500 font-black text-[10px] border border-stone-200 rounded-full px-3.5 transition-all hover:bg-stone-50 hover:border-brand-300"
            >
              {lang === 'zh' ? 'ENGLISH' : '繁體中文'}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 bg-gold-subtle overflow-hidden border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-200 bg-white shadow-sm text-brand-700 text-[10px] font-bold mb-10 uppercase tracking-[0.2em] animate-fade-in-up">
            <Globe className="w-3 h-3 text-brand-500" /> {t.hero.tag}
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-stone-900 mb-8 font-serif tracking-tight leading-tight animate-fade-in-up">
            {t.hero.title1} <br />
            <span className="text-gold-gradient">{t.hero.title2}</span>
          </h1>
          <p className="text-xl text-stone-500 max-w-2xl mx-auto mb-12 font-light leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>{t.hero.desc}</p>
          <div className="flex justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
             <Button onClick={() => scrollToSection('showcase')} className="bg-brand-600 text-white shadow-gold px-10 h-14 rounded-full text-base font-bold group">
               {t.hero.cta} <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
             </Button>
          </div>
        </div>
      </section>

      {/* Showcase Section */}
      <section id="showcase" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-serif mb-4 text-stone-900">{t.showcase.title}</h2>
          <p className="text-stone-500 text-lg font-light">{t.showcase.subtitle}</p>
        </div>
        
        <div className="flex justify-center gap-2 mb-12 overflow-x-auto pb-4 scrollbar-hide">
          {['CES 2026', 'Malaysia', 'Taiwan'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`px-8 py-3 rounded-full text-xs font-bold transition-all whitespace-nowrap ${activeTab === tab ? 'bg-brand-600 text-white shadow-gold' : 'bg-stone-100 text-stone-500 hover:bg-stone-200'}`}>
              {tab === 'CES 2026' ? t.showcase.tabs.ces : tab === 'Malaysia' ? t.showcase.tabs.my : tab === 'Taiwan' ? t.showcase.tabs.tw : tab}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {filteredProducts.map(p => (
            <div key={p.id} className="group bg-white rounded-[2rem] border border-stone-100 shadow-sm overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
              <div className="relative h-72 overflow-hidden">
                <img src={p.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute top-6 left-6">
                  <div className="text-[10px] font-bold bg-white/90 text-brand-600 backdrop-blur px-3 py-1.5 rounded-full uppercase tracking-widest shadow-sm">{p.region}</div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-transparent to-transparent opacity-60"></div>
                <div className="absolute bottom-8 left-8 text-white">
                  <div className="text-[10px] font-bold opacity-70 mb-2 uppercase tracking-widest">{p.partnerName}</div>
                  <h3 className="font-bold text-2xl font-serif leading-tight">{lang === 'zh' ? p.productName : (p.productNameEn || p.productName)}</h3>
                </div>
              </div>
              <div className="p-10">
                <p className="text-stone-500 text-sm line-clamp-3 leading-relaxed mb-8 min-h-[60px]">{lang === 'zh' ? p.description : (p.descriptionEn || p.description)}</p>
                <div className="flex items-center justify-between pt-8 border-t border-stone-100">
                   <div className="flex gap-2">
                     {p.tags.slice(0, 2).map(tag => <span key={tag} className="text-[9px] font-bold text-stone-400 border border-stone-200 px-2.5 py-1 rounded-lg uppercase tracking-wider">{tag}</span>)}
                   </div>
                   <Button 
                    onClick={() => handleInquiry(p)}
                    className="h-10 px-8 rounded-full text-[11px] font-bold transition-all shadow-sm bg-stone-900 hover:bg-brand-600"
                   >
                     {t.product.inquiry}
                   </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Company Framework */}
      <section id="about" className="py-24 bg-stone-50 border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
             <h2 className="text-4xl font-bold font-serif text-stone-900 mb-4">{t.about.title}</h2>
             <p className="text-stone-500 font-light text-lg">{t.about.subtitle}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {t.about.cards.map((card, idx) => (
              <div key={idx} className="bg-white p-10 rounded-3xl border border-stone-100 shadow-sm hover:shadow-xl transition-all duration-500 group">
                <div className="w-14 h-14 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 mb-8 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-stone-900">{card.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Partners */}
      <section className="py-16 bg-white overflow-hidden group">
        <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
          <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-[0.3em]">{t.partners.title}</h4>
        </div>
        <div className="flex overflow-hidden relative">
          <div className="flex animate-loop-scroll whitespace-nowrap py-4">
            {[...PARTNERS, ...PARTNERS].map((partner, idx) => (
              <div key={idx} className="flex items-center justify-center mx-12">
                <span className="text-3xl font-black text-stone-200 hover:text-brand-500 transition-colors font-serif tracking-tighter opacity-60 hover:opacity-100 cursor-default select-none">
                  {partner.logoText}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-stone-50 border-t border-stone-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-brand-600 rounded-2xl flex items-center justify-center text-white shadow-lg"><Coffee className="w-6 h-6" /></div>
              <div className="text-left">
                <span className="text-2xl font-bold tracking-tighter font-serif uppercase block leading-none">TECH LATTE</span>
                <span className="text-[10px] text-stone-400 font-bold uppercase tracking-[0.2em]">Demand-Driven Integration</span>
              </div>
            </div>
            <div className="flex gap-10 text-stone-400 font-bold text-[11px] uppercase tracking-widest">
               <a href="#" className="hover:text-brand-600 transition-colors">Platform</a>
               <a href="#" className="hover:text-brand-600 transition-colors">Privacy</a>
               <a href="#" className="hover:text-brand-600 transition-colors">Contact</a>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-stone-200/60 text-center">
            <p className="text-stone-400 text-[10px] font-bold uppercase tracking-[0.3em]">© 2026 Tech Latte B2B Technology Platform • All Rights Reserved</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
