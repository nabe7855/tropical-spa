"use client";

import Layout from "@/components/Layout";
import { BLOG_POSTS } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";

export default function BlogListPage() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 animate-fade-in">
        <div className="text-center mb-12">
          <span className="text-cyan-500 font-bold tracking-widest text-xs uppercase mb-2 block">
            Casts' Daily Life
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-rounded text-gray-800 mb-2">
            写メ日記
          </h2>
          <p className="text-sm text-gray-400">
            セラピストたちの日常をお届けします
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.id}`}
              className="group cursor-pointer bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={post.imageUrl}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-cyan-600 shadow-sm border border-white">
                    {post.therapistName}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <p className="text-white text-xs font-bold leading-relaxed line-clamp-2">
                    {post.title}
                  </p>
                </div>
              </div>
              <div className="p-4 md:p-6 bg-white">
                <p className="text-[10px] text-gray-400 font-bold mb-2">
                  {post.date}
                </p>
                <h3 className="text-sm md:text-base font-bold text-gray-800 line-clamp-1 group-hover:text-cyan-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-xs text-gray-500 line-clamp-2 mt-2 leading-relaxed h-8">
                  {post.content}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="px-10 py-4 bg-white border-2 border-cyan-100 text-cyan-500 rounded-full font-bold hover:bg-cyan-50 transition-all shadow-sm">
            さらに読み込む
          </button>
        </div>
      </div>
    </Layout>
  );
}
