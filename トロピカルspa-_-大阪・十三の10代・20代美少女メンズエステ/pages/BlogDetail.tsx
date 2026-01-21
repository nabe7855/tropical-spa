
import React from 'react';
import { BlogPost } from '../types';
import { BLOG_POSTS, THERAPISTS } from '../constants';

interface BlogDetailProps {
  blogId: string;
  onNavigate: (page: any) => void;
}

const BlogDetail: React.FC<BlogDetailProps> = ({ blogId, onNavigate }) => {
  const post = BLOG_POSTS.find(b => b.id === blogId);
  const therapist = THERAPISTS.find(t => t.id === post?.therapistId);

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <p className="text-gray-400">記事が見つかりませんでした。</p>
        <button onClick={() => onNavigate('blog')} className="mt-4 text-cyan-500 underline">日記一覧へ戻る</button>
      </div>
    );
  }

  // Related posts (same therapist or latest)
  const relatedPosts = BLOG_POSTS.filter(b => b.id !== post.id).slice(0, 3);

  return (
    <div className="animate-fade-in">
      {/* Detail Header */}
      <div className="bg-white border-b border-gray-100 pt-8 pb-4">
        <div className="container mx-auto px-4 max-w-3xl">
          <button 
            onClick={() => onNavigate('blog')}
            className="flex items-center space-x-1 text-xs font-bold text-cyan-500 mb-6 hover:-translate-x-1 transition-transform"
          >
            <span>←</span><span>日記一覧に戻る</span>
          </button>
          
          <div className="flex items-center space-x-2 mb-3">
             <span className="bg-cyan-50 text-cyan-600 px-3 py-1 rounded-full text-[10px] font-bold">写メ日記</span>
             <span className="text-[10px] text-gray-400">{post.date}</span>
          </div>
          
          <h2 className="text-2xl md:text-3xl font-bold font-rounded text-gray-800 leading-tight mb-6">
            {post.title}
          </h2>

          <div 
            onClick={() => onNavigate('therapists')}
            className="flex items-center space-x-3 p-3 bg-gray-50 rounded-2xl w-fit cursor-pointer hover:bg-gray-100 transition-colors"
          >
             <div className="w-10 h-10 rounded-full overflow-hidden border border-white">
                <img src={therapist?.imageUrl} alt={post.therapistName} className="w-full h-full object-cover" />
             </div>
             <div>
                <p className="text-[10px] text-gray-400 font-bold leading-none mb-1 uppercase tracking-tighter">Post by</p>
                <p className="text-sm font-bold text-gray-700">{post.therapistName} さん</p>
             </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
          <div className="w-full">
             <img src={post.imageUrl} alt={post.title} className="w-full h-auto object-cover max-h-[800px]" />
          </div>
          <div className="p-8 md:p-12">
             <p className="text-gray-700 leading-[2] whitespace-pre-wrap text-lg font-medium">
               {post.content}
             </p>
             
             <div className="mt-12 pt-12 border-t border-gray-50 flex flex-col items-center">
                <p className="text-sm text-gray-400 font-bold mb-6">この記事を書いたのは</p>
                <div className="bg-cyan-50 rounded-[2rem] p-6 w-full flex flex-col md:flex-row items-center gap-6">
                   <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-md">
                      <img src={therapist?.imageUrl} alt={post.therapistName} className="w-full h-full object-cover" />
                   </div>
                   <div className="text-center md:text-left flex-grow">
                      <h4 className="text-xl font-bold text-gray-800 mb-1">{post.therapistName} <span className="text-sm font-normal text-gray-400">({therapist?.age}歳)</span></h4>
                      <p className="text-xs text-gray-500 mb-4">{therapist?.comment}</p>
                      <button 
                        onClick={() => onNavigate('contact')}
                        className="px-8 py-3 coral-gradient text-white rounded-full text-xs font-bold shadow-lg active:scale-95 transition-all"
                      >
                        このセラピストを予約する
                      </button>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Other Diaries */}
        <div className="mt-20">
           <h3 className="text-xl font-bold font-rounded text-gray-800 mb-8 border-l-4 border-cyan-500 pl-4">他の日記もチェック</h3>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map(post => (
                <div 
                  key={post.id} 
                  onClick={() => onNavigate({ page: 'blogDetail', id: post.id })}
                  className="group cursor-pointer bg-white rounded-3xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all"
                >
                   <div className="aspect-square rounded-2xl overflow-hidden mb-4">
                      <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                   </div>
                   <p className="text-[10px] text-gray-400 mb-1">{post.date}</p>
                   <h4 className="text-sm font-bold text-gray-800 line-clamp-1">{post.title}</h4>
                   <p className="text-[10px] text-cyan-500 font-bold mt-2">by {post.therapistName}</p>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;
