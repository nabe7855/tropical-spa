
import React, { useState, useEffect } from 'react';
import { PageId } from './types';
import Layout from './components/Layout';
import Home from './pages/Home';
import Therapists from './pages/Therapists';
import TherapistDetail from './pages/TherapistDetail';
import Schedule from './pages/Schedule';
import System from './pages/System';
import Contact from './pages/Contact';
import Recruit from './pages/Recruit';
import BlogList from './pages/BlogList';
import BlogDetail from './pages/BlogDetail';
import ReviewList from './pages/ReviewList';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [selectedTherapistId, setSelectedTherapistId] = useState<string | null>(null);
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);

  // Simple hash-based "routing" helper
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      
      if (hash.startsWith('blogDetail/')) {
        const id = hash.split('/')[1];
        setSelectedBlogId(id);
        setActivePage('blogDetail');
      } else if (hash.startsWith('therapistDetail/')) {
        const id = hash.split('/')[1];
        setSelectedTherapistId(id);
        setActivePage('therapistDetail');
      } else if (['home', 'therapists', 'schedule', 'system', 'blog', 'access', 'contact', 'recruit', 'reviews'].includes(hash)) {
        setActivePage(hash as PageId);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: PageId | { page: PageId, id: string }) => {
    if (typeof page === 'string') {
      window.location.hash = page;
      setActivePage(page);
    } else {
      window.location.hash = `${page.page}/${page.id}`;
      if (page.page === 'blogDetail') setSelectedBlogId(page.id);
      if (page.page === 'therapistDetail') setSelectedTherapistId(page.id);
      setActivePage(page.page);
    }
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return (
          <Home 
            onTherapistSelect={(id) => navigateTo({ page: 'therapistDetail', id })} 
            onNavigate={(page) => navigateTo(page as PageId)} 
          />
        );
      case 'therapists':
        return <Therapists onSelect={(id) => navigateTo({ page: 'therapistDetail', id })} />;
      case 'therapistDetail':
        return <TherapistDetail therapistId={selectedTherapistId || ''} onNavigate={navigateTo} />;
      case 'schedule':
        return <Schedule />;
      case 'system':
        return <System />;
      case 'recruit':
        return <Recruit />;
      case 'contact':
        return <Contact />;
      case 'reviews':
        return <ReviewList />;
      case 'blog':
        return <BlogList onBlogSelect={(id) => navigateTo({ page: 'blogDetail', id })} />;
      case 'blogDetail':
        return <BlogDetail blogId={selectedBlogId || ''} onNavigate={navigateTo} />;
      case 'access':
        return (
          <div className="container mx-auto px-4 py-12 animate-fade-in">
             <div className="text-center mb-12">
               <h2 className="text-3xl font-bold font-rounded text-gray-800 mb-2">Access</h2>
               <p className="text-sm text-gray-400">アクセス情報</p>
             </div>
             <div className="max-w-4xl mx-auto space-y-12">
                <div className="w-full h-[400px] rounded-3xl overflow-hidden shadow-lg border-8 border-white">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3279.795289569611!2d135.47953251523275!3d34.72033698042971!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6000e68e4d3a0001%3A0x2d3a00014d3a0001!2z5Y2B5LiJ6aeF!5e0!3m2!1sja!2sjp!4v1621234567890!5m2!1sja!2sjp" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true} 
                    loading="lazy"
                  ></iframe>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                   <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                      <h4 className="text-xl font-bold font-rounded text-cyan-600 mb-4 flex items-center space-x-2">
                        <span>📍</span><span>住所・連絡先</span>
                      </h4>
                      <p className="font-bold text-gray-800 mb-1 text-lg">トロピカルSPA 十三本店</p>
                      <p className="text-sm text-gray-600 mb-6">大阪府大阪市淀川区十三...</p>
                      <div className="space-y-4">
                         <div className="flex justify-between items-center py-3 border-t border-gray-50">
                            <span className="text-xs font-bold text-gray-400 uppercase">Phone</span>
                            <span className="font-bold text-cyan-600">000-0000-0000</span>
                         </div>
                         <div className="flex justify-between items-center py-3 border-t border-gray-50">
                            <span className="text-xs font-bold text-gray-400 uppercase">Hours</span>
                            <span className="font-bold text-gray-700">11:00 - LAST (翌5:00)</span>
                         </div>
                         <div className="flex justify-between items-center py-3 border-t border-gray-50">
                            <span className="text-xs font-bold text-gray-400 uppercase">Station</span>
                            <span className="font-bold text-gray-700">十三駅 東口 徒歩3分</span>
                         </div>
                      </div>
                   </div>
                   <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                      <h4 className="text-xl font-bold font-rounded text-cyan-600 mb-4 flex items-center space-x-2">
                        <span>👣</span><span>道案内</span>
                      </h4>
                      <div className="space-y-6">
                         <div className="flex space-x-4">
                            <div className="w-8 h-8 tropical-gradient rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">1</div>
                            <p className="text-xs leading-relaxed text-gray-600">阪急十三駅の東口を出ます。目の前のケンタッキーのある通りを直進してください。</p>
                         </div>
                         <div className="flex space-x-4">
                            <div className="w-8 h-8 tropical-gradient rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">2</div>
                            <p className="text-xs leading-relaxed text-gray-600">商店街を抜け、交差点を渡ると右手にコンビニが見えますので、そこを左折してください。</p>
                         </div>
                         <div className="flex space-x-4">
                            <div className="w-8 h-8 tropical-gradient rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">3</div>
                            <p className="text-xs leading-relaxed text-gray-600">50mほど進むと左手に南国の雰囲気を感じる看板「トロピカルSPA」がございます。</p>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        );
      default:
        return <Home onTherapistSelect={(id) => navigateTo({ page: 'therapistDetail', id })} onNavigate={(page) => navigateTo(page as PageId)} />;
    }
  };

  return (
    <Layout activePage={activePage} onPageChange={navigateTo}>
      {renderPage()}
    </Layout>
  );
};

export default App;
