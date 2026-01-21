"use client";

import Layout from "@/components/Layout";
import { REVIEWS } from "@/lib/constants";

export default function ReviewsPage() {
  const averageRating = (
    REVIEWS.reduce((acc, r) => acc + r.rating, 0) / REVIEWS.length
  ).toFixed(1);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 animate-fade-in max-w-4xl">
        <div className="text-center mb-12">
          <span className="text-amber-500 font-bold tracking-widest text-xs uppercase mb-2 block">
            Customer Feedback
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-rounded text-gray-800 mb-2">
            口コミ一覧
          </h2>
          <p className="text-sm text-gray-400">
            お客様から寄せられた温かいメッセージをご紹介します
          </p>
        </div>

        {/* Stats Summary */}
        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-amber-50 mb-12 flex flex-col md:flex-row items-center justify-around gap-8 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
              Total Rating
            </p>
            <div className="flex items-baseline space-x-2">
              <span className="text-5xl font-black text-gray-800">
                {averageRating}
              </span>
              <span className="text-xl text-gray-400">/ 5.0</span>
            </div>
            <div className="flex text-amber-400 text-xl mt-2">
              {"★★★★★".split("").map((s, i) => (
                <span
                  key={i}
                  className={
                    i < Math.round(Number(averageRating))
                      ? "text-amber-400"
                      : "text-gray-200"
                  }
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="h-px w-20 md:h-16 md:w-px bg-gray-100"></div>
          <div className="text-center">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
              Reviews
            </p>
            <p className="text-3xl font-black text-gray-800">
              {REVIEWS.length}{" "}
              <span className="text-sm font-bold text-gray-400">件</span>
            </p>
          </div>
          <div className="h-px w-20 md:h-16 md:w-px bg-gray-100"></div>
          <div className="bg-amber-50 px-6 py-4 rounded-3xl">
            <p className="text-xs font-bold text-amber-600 leading-relaxed">
              「十三で一番癒やされる」との
              <br />
              嬉しいお声を多数頂いています！
            </p>
          </div>
        </div>

        {/* Review List */}
        <div className="space-y-6">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-[2rem] p-6 md:p-10 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-cyan-50 rounded-full flex items-center justify-center text-cyan-500 font-bold text-lg">
                    {review.userName[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">
                      {review.userName}
                    </h4>
                    <div className="flex text-amber-400 text-xs mt-0.5">
                      {"★★★★★".split("").map((s, i) => (
                        <span
                          key={i}
                          className={
                            i < review.rating
                              ? "text-amber-400"
                              : "text-gray-200"
                          }
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between md:justify-end md:space-x-4">
                  <span className="text-[10px] font-bold text-gray-400 order-2 md:order-1">
                    {review.date}
                  </span>
                  <div className="bg-pink-50 px-4 py-1.5 rounded-full border border-pink-100 order-1 md:order-2">
                    <span className="text-[10px] font-bold text-pink-500">
                      担当: {review.therapistName} さん
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative">
                <span className="absolute -top-4 -left-2 text-4xl text-gray-50 select-none">
                  “
                </span>
                <p className="text-sm md:text-base text-gray-600 leading-[1.8] relative z-10">
                  {review.comment}
                </p>
                <span className="absolute -bottom-6 -right-2 text-4xl text-gray-50 select-none">
                  ”
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center bg-gray-900 rounded-[3rem] p-10 md:p-16 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 coral-gradient opacity-20 blur-[100px] pointer-events-none"></div>
          <h3 className="text-2xl md:text-3xl font-bold font-rounded mb-6">
            あなたの感想をお聞かせください
          </h3>
          <p className="text-sm opacity-60 mb-10 max-w-md mx-auto leading-relaxed">
            ご利用いただいた感想を投稿していただくと、次回のコース料金が割引になるキャンペーンを実施中です！
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <button className="px-10 py-4 coral-gradient rounded-full font-bold shadow-xl hover:scale-105 transition-transform active:scale-95 text-sm">
              レビューを投稿する 📝
            </button>
            <p className="text-[10px] opacity-40">
              ※投稿には利用時のレシートが必要な場合があります
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
