"use client";

import Layout from "@/components/Layout";
import { useState } from "react";

export default function SystemPage() {
  const [activeTab, setActiveTab] = useState<
    "standard" | "premium" | "discounts"
  >("standard");

  const standardCourses = [
    { time: 90, price: "12,000", taxPrice: "13,200", label: "90分コース" },
    {
      time: 120,
      price: "16,000",
      taxPrice: "17,600",
      label: "120分コース",
      popular: true,
    },
    { time: 150, price: "21,000", taxPrice: "23,100", label: "150分コース" },
  ];

  const premiumCourses = [
    { time: 70, price: "13,000", taxPrice: "14,300", label: "70分コース" },
    { time: 90, price: "16,000", taxPrice: "17,600", label: "90分コース" },
    {
      time: 120,
      price: "20,000",
      taxPrice: "22,000",
      label: "120分コース",
      popular: true,
    },
    { time: 150, price: "25,000", taxPrice: "27,500", label: "150分コース" },
  ];

  const discounts = [
    {
      title: "昼割 (アーリーサマー)",
      amount: "¥2,000 OFF",
      condition: "11:00〜16:00までの入店",
      desc: "お昼の時間帯にお越しいただける方へ。一日をリフレッシュして始めましょう。",
      icon: "☀️",
      color: "bg-amber-50 border-amber-200 text-amber-600",
    },
    {
      title: "新人割引",
      amount: "¥1,000 OFF",
      condition: "新人マークのキャスト指名時",
      desc: "フレッシュなキャストたちの応援をお願いします！",
      icon: "🐣",
      color: "bg-pink-50 border-pink-200 text-pink-600",
    },
    {
      title: "LINE友達特典",
      amount: "初回 ¥1,000 OFF",
      condition: "公式LINE登録後のクーポン提示",
      desc: "最新情報や限定クーポンを随時配信中。",
      icon: "💬",
      color: "bg-green-50 border-green-200 text-green-600",
    },
    {
      title: "口コミ投稿割引",
      amount: "次回 ¥1,000 OFF",
      condition: "サービス利用後の感想投稿",
      desc: "あなたの温かいお言葉が私たちの励みになります。",
      icon: "📝",
      color: "bg-cyan-50 border-cyan-200 text-cyan-600",
    },
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 animate-fade-in">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold font-rounded text-gray-800 mb-2">
            Price & System
          </h2>
          <p className="text-sm text-gray-400">料金・システム</p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Tab Switcher */}
          <div className="flex flex-wrap bg-white p-2 rounded-[2rem] shadow-sm border border-gray-100 mb-8 max-w-2xl mx-auto gap-1">
            <button
              onClick={() => setActiveTab("standard")}
              className={`flex-1 min-w-[120px] py-4 rounded-2xl font-bold text-[11px] md:text-sm transition-all duration-300 ${
                activeTab === "standard"
                  ? "tropical-gradient text-white shadow-lg"
                  : "text-gray-400 hover:text-cyan-600"
              }`}
            >
              トロピカルコース
            </button>
            <button
              onClick={() => setActiveTab("premium")}
              className={`flex-1 min-w-[120px] py-4 rounded-2xl font-bold text-[11px] md:text-sm transition-all duration-300 ${
                activeTab === "premium"
                  ? "bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-lg"
                  : "text-gray-400 hover:text-orange-400"
              }`}
            >
              極みトロピカル
            </button>
            <button
              onClick={() => setActiveTab("discounts")}
              className={`flex-1 min-w-[120px] py-4 rounded-2xl font-bold text-[11px] md:text-sm transition-all duration-300 ${
                activeTab === "discounts"
                  ? "coral-gradient text-white shadow-lg"
                  : "text-gray-400 hover:text-pink-400"
              }`}
            >
              割引・クーポン
            </button>
          </div>

          {/* Course Content */}
          <div className="animate-fade-in">
            {activeTab === "standard" && (
              <div className="space-y-6">
                <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-cyan-50 text-center">
                  <h3 className="text-2xl font-bold text-cyan-600 mb-3 font-rounded">
                    トロピカルコース
                  </h3>
                  <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                    一般的なメンズエステのコースになります。
                    <br />
                    いわゆる【スタンダードコース】です。
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    {standardCourses.map((course) => (
                      <div
                        key={course.time}
                        className={`p-6 rounded-3xl border-2 transition-all ${course.popular ? "border-cyan-500 bg-cyan-50/30" : "border-gray-50 bg-gray-50/30"}`}
                      >
                        <div className="text-sm font-bold text-gray-400 mb-1">
                          {course.label}
                        </div>
                        <div className="text-3xl font-bold text-gray-800">
                          ¥{course.price}
                        </div>
                        <div className="text-[10px] text-gray-400 font-bold">
                          税込 ¥{course.taxPrice}
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs text-gray-400 mb-4">
                    ※150分コースより上のコースにつきましてはお問い合わせください
                  </p>
                  <div className="bg-cyan-50 rounded-xl py-3 px-6 inline-block">
                    <p className="text-xs font-bold text-cyan-700">
                      ⚠️ 当店は風俗店ではございません。
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "premium" && (
              <div className="space-y-6">
                <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-amber-50 text-center">
                  <h3 className="text-2xl font-bold text-orange-600 mb-3 font-rounded">
                    極みトロピカルコース
                  </h3>
                  <p className="text-sm text-gray-500 mb-6 leading-relaxed max-w-lg mx-auto">
                    特別な施術で、ワンランク上の癒やしを。オイル増量でたっぷり滑らかな心地よさとホットオイルによる深いリラクゼーションをご提供させて頂きます。
                  </p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                    {premiumCourses.map((course) => (
                      <div
                        key={course.time}
                        className={`p-4 rounded-3xl border-2 transition-all ${course.popular ? "border-amber-400 bg-amber-50/30" : "border-gray-50 bg-gray-50/30"}`}
                      >
                        <div className="text-[10px] font-bold text-gray-400 mb-1">
                          {course.label}
                        </div>
                        <div className="text-xl font-bold text-gray-800">
                          ¥{course.price}
                        </div>
                        <div className="text-[9px] text-gray-400 font-bold">
                          税込 ¥{course.taxPrice}
                        </div>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs text-gray-400 mb-4">
                    ※150分コースより上のコースにつきましてはお問い合わせください
                  </p>
                  <div className="bg-amber-50 rounded-xl py-3 px-6 inline-block">
                    <p className="text-xs font-bold text-amber-700">
                      ⚠️ 当店は風俗店ではございません。
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "discounts" && (
              <div className="grid md:grid-cols-2 gap-6 animate-fade-in">
                {discounts.map((discount, i) => (
                  <div
                    key={i}
                    className={`bg-white rounded-[2rem] p-8 shadow-sm border-2 ${discount.color.split(" ").slice(1).join(" ")} relative overflow-hidden group hover:shadow-lg transition-all`}
                  >
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <span className="text-6xl">{discount.icon}</span>
                    </div>
                    <div className="relative z-10">
                      <div className="flex items-center space-x-3 mb-4">
                        <span className="text-2xl">{discount.icon}</span>
                        <h4 className="text-lg font-black text-gray-800">
                          {discount.title}
                        </h4>
                      </div>
                      <div className="mb-4">
                        <span
                          className={`text-3xl font-black ${discount.color.split(" ").pop()}`}
                        >
                          {discount.amount}
                        </span>
                      </div>
                      <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2">
                        Condition
                      </p>
                      <p className="text-sm font-bold text-gray-700 mb-4 bg-white/50 p-3 rounded-xl border border-dashed border-gray-200">
                        {discount.condition}
                      </p>
                      <p className="text-xs text-gray-500 leading-relaxed">
                        {discount.desc}
                      </p>
                    </div>
                  </div>
                ))}
                <div className="md:col-span-2 bg-gray-900 text-white rounded-[2.5rem] p-8 md:p-12 text-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 tropical-gradient opacity-20 blur-3xl"></div>
                  <h4 className="text-xl font-bold mb-4">
                    キャンペーンのご利用について
                  </h4>
                  <p className="text-xs opacity-70 leading-relaxed max-w-xl mx-auto">
                    ※他のキャンペーン・割引との併用はできません。
                    <br />
                    ※ご予約時、またはご来店時にスタッフへ「ホームページを見た」とお伝えください。
                    <br />
                    ※予告なく内容を変更または終了する場合がございます。予めご了承ください。
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Options & Flow (Compact) */}
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold font-rounded mb-6 border-l-4 border-cyan-500 pl-4">
                オプション
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-50">
                  <span className="text-xs font-bold text-gray-600">
                    本指名料
                  </span>
                  <span className="text-sm font-bold text-cyan-600">
                    ¥2,000
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-50">
                  <span className="text-xs font-bold text-gray-600">
                    延長30分
                  </span>
                  <span className="text-sm font-bold text-cyan-600">
                    ¥5,000
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-50">
                  <span className="text-xs font-bold text-gray-600">
                    衣装チェンジ
                  </span>
                  <span className="text-sm font-bold text-cyan-600">
                    ¥1,000
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 text-white rounded-3xl p-8 shadow-xl">
              <h3 className="text-lg font-bold font-rounded mb-6 text-center">
                ご利用の流れ
              </h3>
              <div className="space-y-4">
                {[
                  {
                    step: "01",
                    title: "ご予約",
                    desc: "お電話・WEBフォームから。",
                  },
                  {
                    step: "02",
                    title: "ご来店",
                    desc: "十三駅より徒歩3分。",
                  },
                  {
                    step: "03",
                    title: "癒やしの時間",
                    desc: "極上のアロマ体験。",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex space-x-4 items-center">
                    <div className="text-xl font-bold text-cyan-400 opacity-50">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold">{item.title}</h4>
                      <p className="text-[10px] opacity-60">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
