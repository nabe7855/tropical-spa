"use client";

import Layout from "@/components/Layout";
import { BLOG_POSTS, THERAPISTS } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function BlogDetailPage() {
  const params = useParams();
  const blogId = params.id as string;

  const post = BLOG_POSTS.find((b) => b.id === blogId);
  const therapist = THERAPISTS.find((t) => t.id === post?.therapistId);

  if (!post) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-32 text-center">
          <p className="text-gray-400">記事が見つかりませんでした。</p>
          <Link href="/blog" className="mt-4 text-cyan-500 underline block">
            日記一覧へ戻る
          </Link>
        </div>
      </Layout>
    );
  }

  // Related posts (same therapist or latest)
  const relatedPosts = BLOG_POSTS.filter((b) => b.id !== post.id).slice(0, 3);

  return (
    <Layout>
      <div className="animate-fade-in">
        {/* Detail Header */}
        <div className="bg-white border-b border-gray-100 pt-8 pb-4">
          <div className="container mx-auto px-4 max-w-3xl">
            <Link
              href="/blog"
              className="flex items-center space-x-1 text-xs font-bold text-cyan-500 mb-6 hover:-translate-x-1 transition-transform w-fit"
            >
              <span>←</span>
              <span>日記一覧に戻る</span>
            </Link>

            <div className="flex items-center space-x-2 mb-3">
              <span className="bg-cyan-50 text-cyan-600 px-3 py-1 rounded-full text-[10px] font-bold">
                写メ日記
              </span>
              <span className="text-[10px] text-gray-400">{post.date}</span>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold font-rounded text-gray-800 leading-tight mb-6">
              {post.title}
            </h2>

            <Link
              href={`/therapists/${therapist?.id}`}
              className="flex items-center space-x-3 p-3 bg-gray-50 rounded-2xl w-fit cursor-pointer hover:bg-gray-100 transition-colors"
            >
              <div className="w-10 h-10 rounded-full overflow-hidden border border-white relative">
                <Image
                  src={therapist?.imageUrl || ""}
                  alt={post.therapistName}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-bold leading-none mb-1 uppercase tracking-tighter">
                  Post by
                </p>
                <p className="text-sm font-bold text-gray-700">
                  {post.therapistName} さん
                </p>
              </div>
            </Link>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-12 max-w-3xl">
          <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
            <div className="w-full relative aspect-video md:aspect-[4/3]">
              <Image
                src={post.imageUrl}
                alt={post.title}
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="p-8 md:p-12">
              <p className="text-gray-700 leading-[2] whitespace-pre-wrap text-lg font-medium">
                {post.content}
              </p>

              <div className="mt-12 pt-12 border-t border-gray-50 flex flex-col items-center">
                <p className="text-sm text-gray-400 font-bold mb-6">
                  この記事を書いたのは
                </p>
                <div className="bg-cyan-50 rounded-[2rem] p-6 w-full flex flex-col md:flex-row items-center gap-6">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-md relative">
                    <Image
                      src={therapist?.imageUrl || ""}
                      alt={post.therapistName}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="text-center md:text-left flex-grow">
                    <h4 className="text-xl font-bold text-gray-800 mb-1">
                      {post.therapistName}{" "}
                      <span className="text-sm font-normal text-gray-400">
                        ({therapist?.age}歳)
                      </span>
                    </h4>
                    <p className="text-xs text-gray-500 mb-4">
                      {therapist?.comment}
                    </p>
                    <Link
                      href="/contact"
                      className="px-8 py-3 coral-gradient text-white rounded-full text-xs font-bold shadow-lg active:scale-95 transition-all inline-block"
                    >
                      このセラピストを予約する
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Other Diaries */}
          <div className="mt-20">
            <h3 className="text-xl font-bold font-rounded text-gray-800 mb-8 border-l-4 border-cyan-500 pl-4">
              他の日記もチェック
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((rPost) => (
                <Link
                  key={rPost.id}
                  href={`/blog/${rPost.id}`}
                  className="group cursor-pointer bg-white rounded-3xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all block"
                >
                  <div className="aspect-square rounded-2xl overflow-hidden mb-4 relative">
                    <Image
                      src={rPost.imageUrl}
                      alt={rPost.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <p className="text-[10px] text-gray-400 mb-1">{rPost.date}</p>
                  <h4 className="text-sm font-bold text-gray-800 line-clamp-1">
                    {rPost.title}
                  </h4>
                  <p className="text-[10px] text-cyan-500 font-bold mt-2">
                    by {rPost.therapistName}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
