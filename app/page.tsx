"use client";

import Layout from "@/components/Layout";
import TherapistCard from "@/components/TherapistCard";
import TropicalDecorations from "@/components/TropicalDecorations";
import { BLOG_POSTS, REVIEWS, THERAPISTS } from "@/lib/constants";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Home() {
  const router = useRouter();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [reviewIndex, setReviewIndex] = useState(0);

  const slides = [
    {
      id: "main-1",
      imageUrl:
        "https://images.unsplash.com/photo-1544161515-4ae6b91839d0?auto=format&fit=crop&w=1600&h=800&q=80",
      title: "完全にすべてをさらけ出し",
      sub: "身を任せるまま…思わず息が漏れてしまう…",
      label: "大阪・十三 癒やしの空間",
    },
    {
      id: "coupon-banner",
      bg: "bg-cyan-600",
      title: "初回限定 2,000円OFF",
      sub: "リニューアル記念キャンペーン実施中",
      accent: "今すぐ予約！",
      icon: "🎫",
      isCustom: true,
    },
    {
      id: "line-banner",
      bg: "bg-[#22C55E]",
      title: "LINE おともだち募集中",
      sub: "最新の出勤情報やクーポンを配信中",
      accent: "友だち追加",
      icon: "💬",
      isCustom: true,
    },
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, []);

  // Simple auto-play for review slider
  useEffect(() => {
    if (REVIEWS.length <= 1) return;
    const timer = setInterval(() => {
      setReviewIndex((prev) => (prev + 1) % REVIEWS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const latestDiaries = BLOG_POSTS.slice(0, 3);

  const faqs = [
    {
      q: "初めての利用なのですが、どのような準備が必要ですか？",
      a: "特別な準備は必要ありません。お着替えやタオル、アメニティ類はすべて当店でご用意しております。リラックスした状態でお越しください。",
    },
    {
      q: "予約なしでの来店は可能ですか？",
      a: "当店は完全予約制となっております。事前にお電話またはWEB予約フォームより空き状況をご確認の上、ご予約をお願いいたします。",
    },
    {
      q: "支払方法は何が利用できますか？",
      a: "現金のほか、各種クレジットカード、PayPayなどの電子マネー決済にも対応しております。詳細はお支払い時にスタッフへご確認ください。",
    },
    {
      q: "指名料はかかりますか？",
      a: "はい、セラピストの指名には別途指名料（2,000円）を頂戴しております。お気に入りのキャストがいる場合は予約時にぜひお伝えください。",
    },
  ];

  return (
    <Layout>
      <div className="animate-fade-in bg-[#fdfbf7]">
        {/* 1. TOP HERO VISUAL */}
        <section className="relative h-[65vh] md:h-[75vh] w-full flex flex-col items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1920&q=80"
              alt="Tropical Resort"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-white/10"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-black/20"></div>
          </div>

          <div className="relative z-10 text-center px-4">
            <p className="text-gray-700 text-sm md:text-xl font-medium tracking-[0.2em] mb-4 drop-shadow-sm">
              完全予約制 メンズエステと極上リゾートの融合
            </p>

            <div className="relative inline-block mb-4">
              <div className="absolute -inset-8 border border-amber-200/30 rounded-full scale-110 opacity-50"></div>
              <h1 className="text-5xl md:text-8xl font-serif text-gray-800 tracking-wider relative z-10">
                <span className="block mb-2">トロピカル</span>
                <span className="block text-6xl md:text-9xl">癒やしの時間</span>
              </h1>
            </div>

            <p className="text-gray-600 text-sm md:text-xl tracking-[0.3em] font-medium mt-6">
              大阪・十三 南国情緒あふれる大人の隠れ家
            </p>

            <div className="mt-4 opacity-50 italic text-xs tracking-widest text-gray-400">
              Time for healing
            </div>
          </div>
        </section>

        {/* 2. INFO BAR (TIME & PHONE) */}
        <section className="bg-[#b39a8a] py-4 text-white shadow-md relative z-20">
          <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-center space-y-2 md:space-y-0 md:space-x-12">
            <div className="flex items-center space-x-3 text-lg md:text-xl font-bold">
              <span className="text-2xl">🕒</span>
              <span className="tracking-widest">11:00〜LAST</span>
            </div>
            <a
              href="tel:000-0000-0000"
              className="flex items-center space-x-3 text-2xl md:text-3xl font-black hover:scale-105 transition-transform"
            >
              <span className="text-2xl">📞</span>
              <span className="tracking-tighter">000-0000-0000</span>
            </a>
          </div>
        </section>

        {/* 3. FULL WIDTH BANNER SLIDER */}
        <section className="relative w-full overflow-hidden bg-white">
          <div className="relative aspect-[21/9] md:aspect-[32/10] w-full bg-gray-100">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                  index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
              >
                {slide.isCustom ? (
                  <div
                    className={`w-full h-full ${slide.bg} flex items-center justify-center p-4`}
                  >
                    <div className="text-center text-white space-y-2 md:space-y-4">
                      <div className="text-4xl md:text-6xl mb-2">
                        {slide.icon}
                      </div>
                      <h3 className="text-xl md:text-4xl font-bold tracking-tight">
                        {slide.title}
                      </h3>
                      <p className="text-xs md:text-xl opacity-90">
                        {slide.sub}
                      </p>
                      <div className="inline-block mt-4 px-8 py-2 md:py-3 bg-white text-gray-800 rounded-full font-bold text-xs md:text-sm shadow-xl">
                        {slide.accent}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full relative group cursor-pointer">
                    <Image
                      src={slide.imageUrl!}
                      alt={slide.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center px-4 pb-12">
                      <h3 className="text-white text-xl md:text-5xl font-bold mb-4 drop-shadow-lg leading-tight">
                        {slide.title}
                      </h3>
                      <p className="text-white text-sm md:text-2xl opacity-90 font-medium">
                        {slide.sub}
                      </p>
                      <div className="mt-8 border-t border-white/30 pt-4">
                        <p className="text-white/80 text-[10px] md:text-lg tracking-[0.5em] uppercase">
                          {slide.label}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="bg-white py-4 md:py-6 flex justify-center space-x-3 md:space-x-4 border-b border-gray-100">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`transition-all duration-300 rounded-full border border-gray-100 ${
                  i === currentSlide
                    ? "w-10 md:w-16 h-2 md:h-3 bg-pink-400 shadow-sm"
                    : "w-2 md:w-3 h-2 md:h-3 bg-gray-200"
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </section>

        {/* Marquee Info */}
        <section className="bg-white py-4 overflow-hidden border-b border-gray-100 relative z-20">
          <div className="animate-marquee whitespace-nowrap">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="inline-flex items-center space-x-12 px-8">
                <div className="flex items-center space-x-3">
                  <span className="text-cyan-500 font-bold">🏝️</span>
                  <span className="text-gray-700 font-bold text-xs md:text-sm tracking-wider">
                    十三駅東口から徒歩3分・南国個室で極上の癒やしを。
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-pink-500 font-bold">🌺</span>
                  <span className="text-gray-700 font-bold text-xs md:text-sm tracking-wider">
                    新人「ゆあ」ちゃん本日デビュー！先行予約受付中。
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="container mx-auto px-4 py-16 space-y-24">
          {/* Navigation Grid */}
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                id: "/therapists",
                label: "女の子一覧",
                sub: "Cast List",
                icon: "👩",
                color: "bg-pink-50",
              },
              {
                id: "/schedule",
                label: "出勤予定",
                sub: "Schedule",
                icon: "📅",
                color: "bg-cyan-50",
              },
              {
                id: "/system",
                label: "料金システム",
                sub: "Price",
                icon: "💰",
                color: "bg-amber-50",
              },
              {
                id: "/contact",
                label: "WEB予約",
                sub: "Booking",
                icon: "📝",
                color: "bg-green-50",
              },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => router.push(item.id)}
                className={`group ${item.color} p-6 rounded-[2rem] border border-transparent hover:border-white hover:shadow-xl transition-all text-center flex flex-col items-center shadow-sm`}
              >
                <span className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                  {item.icon}
                </span>
                <span className="font-bold text-gray-800 text-sm md:text-base">
                  {item.label}
                </span>
                <span className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">
                  {item.sub}
                </span>
              </button>
            ))}
          </section>

          {/* 4. CONCEPT SECTION */}
          <section className="relative rounded-[3.5rem] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] min-h-[600px] flex items-center justify-center">
            <div className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80"
                alt="Vibrant Tropical Beach"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-900/20 to-transparent"></div>
            </div>

            <div className="relative z-10 w-full max-w-lg md:max-w-2xl mx-6 md:mx-auto bg-white rounded-[4rem] p-10 md:p-20 shadow-2xl">
              <div className="text-center space-y-10">
                <h3 className="text-4xl md:text-6xl font-black text-[#1e293b] leading-[1.3] font-rounded tracking-tight">
                  都会のど真ん中で味
                  <br className="md:hidden" />
                  わう、
                  <br />
                  南国リゾートの至福。
                </h3>

                <div className="space-y-6">
                  <p className="text-[#64748b] text-base md:text-2xl leading-[2] font-medium px-4 md:px-0">
                    トロピカルSPAは、大阪・十三にありながら一歩足を踏い入れれば別世界。
                    <br />
                    プルメリアの香りと波音が心地よく流れる個室で、10代・20代の厳選された美少女セラピストたちが、あなたの心と身体を優しく解き放ちます。
                  </p>
                </div>

                <div className="flex flex-col items-center gap-10 pt-10 max-w-sm mx-auto">
                  <div className="flex items-center space-x-8 w-full">
                    <div className="w-20 h-20 bg-[#e6fcf5] rounded-full flex items-center justify-center text-4xl shadow-inner shrink-0 ring-4 ring-white">
                      🏖️
                    </div>
                    <span className="text-2xl md:text-3xl font-black text-[#334155] tracking-tighter">
                      全室完全個室
                    </span>
                  </div>

                  <div className="flex items-center space-x-8 w-full">
                    <div className="w-20 h-20 bg-[#f8f0ff] rounded-full flex items-center justify-center text-4xl shadow-inner shrink-0 ring-4 ring-white">
                      ✨
                    </div>
                    <span className="text-2xl md:text-3xl font-black text-[#334155] tracking-tighter">
                      厳選セラピスト
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Store News Section */}
          <section className="max-w-3xl mx-auto space-y-6">
            <h3 className="text-2xl font-bold font-rounded text-gray-900 mb-4 text-center">
              店舗からのお知らせ
            </h3>
            <div className="bg-white rounded-[2rem] border border-gray-100 p-8 space-y-6 shadow-sm">
              {[
                {
                  date: "2024.05.22",
                  text: "【重要】システムメンテナンスのお知らせ",
                },
                {
                  date: "2024.05.20",
                  text: "新人セラピスト「ゆあ」さん入店記念キャンペーン！",
                },
                {
                  date: "2024.05.15",
                  text: "キャッシュレス決済（PayPay）に対応しました。",
                },
                {
                  date: "2024.05.10",
                  text: "LINE公式アカウント開設！友達登録で500円OFF。",
                },
              ].map((news, i) => (
                <div
                  key={i}
                  className="flex items-start space-x-4 border-b border-gray-50 pb-4 last:border-0 last:pb-0"
                >
                  <span className="text-[10px] font-bold text-gray-400 pt-1">
                    {news.date}
                  </span>
                  <p className="text-xs text-gray-700 font-medium hover:text-cyan-600 cursor-pointer transition-colors">
                    {news.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Featured Therapists */}
          <section>
            <div className="flex justify-between items-end mb-8">
              <div>
                <span className="text-cyan-500 font-bold tracking-widest text-xs uppercase mb-2 block">
                  Premium Select
                </span>
                <h3 className="text-2xl md:text-3xl font-bold font-rounded text-gray-900">
                  おすすめのキャスト
                </h3>
              </div>
              <button
                onClick={() => router.push("/therapists")}
                className="text-cyan-600 font-bold text-sm border-b-2 border-cyan-100 hover:border-cyan-500 pb-1 transition-all"
              >
                全員を見る
              </button>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
              {THERAPISTS.slice(0, 4).map((therapist) => (
                <TherapistCard
                  key={therapist.id}
                  therapist={therapist}
                  onClick={() => router.push(`/therapists/${therapist.id}`)}
                />
              ))}
            </div>
          </section>

          {/* LATEST BLOG SECTION */}
          <section className="relative py-12">
            <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-10 space-y-4 md:space-y-0 text-center md:text-left">
              <div>
                <span className="text-pink-500 font-bold tracking-widest text-xs uppercase mb-2 block">
                  Cast Blog
                </span>
                <h3 className="text-xl md:text-3xl font-bold font-rounded text-gray-900">
                  最新の写メ日記
                </h3>
              </div>
              <button
                onClick={() => router.push("/blog")}
                className="px-6 md:px-8 py-2 md:py-3 bg-white border-2 border-pink-100 text-pink-500 rounded-full font-bold text-xs md:text-sm hover:bg-pink-50 transition-all shadow-sm"
              >
                日記をもっと見る
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 md:gap-6">
              {latestDiaries.map((post) => (
                <div
                  key={post.id}
                  onClick={() => router.push(`/blog/${post.id}`)}
                  className="group bg-white rounded-2xl md:rounded-[2rem] overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={post.imageUrl}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute top-2 left-2 md:top-4 md:left-4 bg-white/90 backdrop-blur-sm px-2 py-0.5 md:px-3 md:py-1 rounded-full border border-pink-100">
                      <span className="text-[8px] md:text-[10px] font-bold text-pink-600">
                        {post.therapistName}
                      </span>
                    </div>
                  </div>
                  <div className="p-2 md:p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <span className="text-[8px] md:text-[10px] text-gray-400 font-bold mb-1 md:mb-2 block">
                        {post.date}
                      </span>
                      <h4 className="text-[10px] md:text-base font-bold text-gray-800 line-clamp-2 leading-snug group-hover:text-pink-500 transition-colors">
                        {post.title}
                      </h4>
                    </div>
                    <div className="mt-2 md:mt-4 flex items-center text-pink-500 text-[8px] md:text-xs font-bold">
                      <span className="hidden md:inline">続きを読む</span>
                      <span className="md:ml-1 group-hover:translate-x-1 transition-transform">
                        →
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* LATEST REVIEWS SLIDER SECTION */}
          <section className="relative py-20 bg-cyan-50/30 rounded-[4rem] overflow-hidden border border-cyan-100/50 px-6 md:px-12">
            {/* Decorative Floating Hibiscus */}
            <div className="absolute top-10 right-10 text-4xl animate-float opacity-20">
              🌺
            </div>
            <div
              className="absolute bottom-10 left-10 text-4xl animate-float opacity-20"
              style={{ animationDelay: "-3s" }}
            >
              🏝️
            </div>

            <div className="text-center mb-12">
              <span className="text-cyan-500 font-bold tracking-[0.3em] text-[10px] md:text-xs uppercase mb-3 block">
                Voice of Paradise
              </span>
              <h3 className="text-3xl md:text-5xl font-black font-rounded text-gray-800 tracking-tighter">
                お客様の喜びの声
              </h3>
            </div>

            <div className="max-w-4xl mx-auto relative h-[280px] md:h-[320px]">
              {REVIEWS.map((review, idx) => (
                <div
                  key={review.id}
                  className={`absolute inset-0 transition-all duration-1000 ease-in-out flex items-center justify-center ${
                    idx === reviewIndex
                      ? "opacity-100 translate-x-0 z-10"
                      : "opacity-0 translate-x-12 z-0 pointer-events-none"
                  }`}
                >
                  <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl border border-white flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10 w-full relative">
                    {/* Rating Badge */}
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 md:left-12 md:translate-x-0 bg-amber-400 text-white px-6 py-2 rounded-full font-black text-xs shadow-lg flex items-center space-x-2">
                      <span className="text-lg">⭐</span>
                      <span>{review.rating.toFixed(1)} / 5.0</span>
                    </div>

                    <div className="w-20 h-20 md:w-32 md:h-32 bg-cyan-50 rounded-[2rem] flex items-center justify-center text-3xl md:text-5xl shrink-0 shadow-inner border-2 border-white">
                      {review.userName[0]}
                    </div>

                    <div className="flex-grow text-center md:text-left">
                      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                        <div>
                          <h4 className="text-xl md:text-2xl font-black text-gray-800">
                            {review.userName}
                          </h4>
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            {review.date}
                          </p>
                        </div>
                        <div className="bg-pink-50 px-4 py-1.5 rounded-full border border-pink-100 inline-block md:block self-center md:self-auto">
                          <span className="text-[10px] font-bold text-pink-500">
                            担当: {review.therapistName} さん
                          </span>
                        </div>
                      </div>
                      <p className="text-sm md:text-lg text-gray-600 leading-relaxed italic line-clamp-3">
                        「{review.comment}」
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <button
                onClick={() => router.push("/reviews")}
                className="px-10 py-5 bg-white text-cyan-600 border-2 border-cyan-100 rounded-full font-black text-sm md:text-base hover:bg-cyan-500 hover:text-white hover:border-cyan-500 transition-all shadow-xl active:scale-95 group"
              >
                <span className="flex items-center space-x-3">
                  <span>口コミをもっと見る</span>
                  <span className="text-xl group-hover:translate-x-2 transition-transform">
                    📝
                  </span>
                </span>
              </button>
            </div>

            {/* Pagination Dots for Reviews */}
            <div className="flex justify-center space-x-2 mt-8">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setReviewIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all ${i === reviewIndex ? "bg-cyan-500 w-6" : "bg-gray-200"}`}
                />
              ))}
            </div>
          </section>

          {/* 4.2. RECRUIT PROMOTION BANNER */}
          <section className="max-w-5xl mx-auto">
            <div
              onClick={() => router.push("/recruit")}
              className="relative bg-gradient-to-br from-pink-300 via-cyan-100 to-amber-200 p-1.5 rounded-[3rem] shadow-2xl overflow-hidden cursor-pointer group hover:scale-[1.01] transition-transform"
            >
              <div className="relative z-10 bg-white/60 backdrop-blur-md rounded-[2.8rem] p-8 md:p-14 flex flex-col md:flex-row items-center justify-between border border-white/40">
                <div className="hidden md:flex flex-col items-center space-y-4 shrink-0">
                  <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-5xl shadow-lg animate-float">
                    🌺
                  </div>
                  <div
                    className="w-16 h-16 bg-cyan-50 rounded-full flex items-center justify-center text-3xl shadow-md animate-float"
                    style={{ animationDelay: "-2s" }}
                  >
                    ✨
                  </div>
                </div>

                <div className="text-center md:text-left flex-grow md:px-12 space-y-4">
                  <div className="inline-flex items-center space-x-2 bg-pink-500 text-white px-5 py-1.5 rounded-full text-xs font-black tracking-widest shadow-sm animate-pulse">
                    <span>RECRUIT INFO</span>
                  </div>
                  <h3 className="text-3xl md:text-5xl font-black text-gray-800 font-rounded leading-tight">
                    南国リゾートで、
                    <br />
                    <span className="text-transparent bg-clip-text coral-gradient">
                      自分らしく輝きませんか？
                    </span>
                  </h3>
                  <p className="text-sm md:text-lg text-gray-500 font-bold">
                    未経験・学生さん大歓迎！地域最高クラスのバック率で、
                    <br className="hidden md:block" />
                    あなたの新しいチャレンジを全力サポートします✨
                  </p>
                </div>

                <div className="mt-8 md:mt-0 flex flex-col items-center shrink-0">
                  <div className="bg-white p-6 md:p-8 rounded-[2.5rem] shadow-xl border-4 border-cyan-100 group-hover:border-cyan-300 transition-colors flex flex-col items-center text-center">
                    <p className="text-[10px] md:text-xs font-black text-gray-400 mb-2 uppercase tracking-[0.3em]">
                      Join our team
                    </p>
                    <span className="text-xl md:text-2xl font-black text-gray-800 mb-4">
                      セラピスト募集中！
                    </span>
                    <div className="w-16 h-16 tropical-gradient rounded-full flex items-center justify-center text-white text-2xl group-hover:scale-110 transition-transform shadow-lg">
                      ➡️
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute top-0 right-0 w-32 h-32 bg-pink-200/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-200/40 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
            </div>
          </section>

          {/* 4.5. REVIEW PROMOTION BANNER */}
          <section className="max-w-5xl mx-auto overflow-hidden">
            <div className="relative bg-[#FF9966] p-1 rounded-3xl md:rounded-[3rem] shadow-xl overflow-hidden group">
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  {[...Array(12)].map((_, i) => (
                    <line
                      key={i}
                      x1="50"
                      y1="50"
                      x2={50 + 100 * Math.cos((i * Math.PI) / 6)}
                      y2={50 + 100 * Math.sin((i * Math.PI) / 6)}
                      stroke="white"
                      strokeWidth="4"
                    />
                  ))}
                </svg>
              </div>

              <div className="relative z-10 bg-white/10 backdrop-blur-sm border-2 border-white/30 rounded-[2.5rem] md:rounded-[2.8rem] p-8 md:p-12 flex flex-col items-center text-center">
                <div className="bg-white/90 px-4 py-1 rounded-full text-[#FF5E62] text-[10px] md:text-sm font-black mb-6 shadow-sm tracking-wider">
                  「トロピカルSPA」にご来店頂いた ご意見・ご感想を募集中です!!
                </div>

                <h3 className="text-3xl md:text-6xl font-black text-white drop-shadow-md font-rounded leading-tight mb-8">
                  レビューに投稿して
                  <br className="md:hidden" />
                  いただくだけで
                  <br />
                  <span className="relative inline-block mt-4">
                    <span className="absolute -top-10 -left-12 text-sm md:text-xl bg-amber-400 text-white px-4 py-2 rounded-xl -rotate-12 shadow-lg font-black italic">
                      なんと
                    </span>
                    <span className="text-4xl md:text-7xl bg-white text-[#FF5E62] px-4 py-1 rounded-2xl mx-2 shadow-inner border-b-8 border-gray-200">
                      次回
                    </span>
                    <span className="text-4xl md:text-8xl tracking-tighter">
                      割引券進呈!!
                    </span>
                  </span>
                </h3>

                <button
                  onClick={() => router.push("/contact")}
                  className="relative bg-white text-gray-900 px-10 md:px-20 py-5 md:py-6 rounded-2xl md:rounded-3xl font-black text-lg md:text-3xl shadow-[0_10px_0_#e2e8f0] active:translate-y-2 active:shadow-none transition-all flex items-center space-x-4 group-hover:scale-[1.02]"
                >
                  <span>レビューの投稿はココをクリック</span>
                  <span className="text-[#FF5E62] text-2xl md:text-4xl">▶</span>
                </button>

                <div className="mt-8 flex space-x-4 opacity-80">
                  <span className="text-3xl animate-float">🌺</span>
                  <span
                    className="text-3xl animate-float"
                    style={{ animationDelay: "-2s" }}
                  >
                    ☀️
                  </span>
                  <span
                    className="text-3xl animate-float"
                    style={{ animationDelay: "-4s" }}
                  >
                    🎟️
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* 5. FAQ SECTION */}
          <section className="max-w-4xl mx-auto py-12">
            <div className="text-center mb-12">
              <span className="text-amber-500 font-bold tracking-widest text-xs uppercase mb-2 block">
                Common Questions
              </span>
              <h3 className="text-2xl md:text-4xl font-bold font-rounded text-gray-900">
                よくある質問
              </h3>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className="bg-white rounded-[2rem] p-6 md:p-10 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-cyan-100 rounded-full flex items-center justify-center text-cyan-600 font-bold text-lg shrink-0 group-hover:scale-110 transition-transform">
                      Q
                    </div>
                    <div className="flex-grow pt-2 md:pt-3">
                      <h4 className="text-sm md:text-lg font-bold text-gray-800 leading-tight mb-4">
                        {faq.q}
                      </h4>
                      <div className="flex items-start space-x-4 border-t border-gray-50 pt-6">
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-pink-100 rounded-full flex items-center justify-center text-pink-600 font-bold text-lg shrink-0">
                          A
                        </div>
                        <p className="text-xs md:text-base text-gray-600 leading-relaxed pt-2 md:pt-3">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-xs text-gray-400 mb-6">
                その他、気になる点がございましたらお気軽にお問い合わせください。
              </p>
              <button
                onClick={() => router.push("/contact")}
                className="px-8 py-4 bg-gray-900 text-white rounded-full font-bold shadow-xl hover:scale-105 transition-transform active:scale-95 text-sm"
              >
                お問い合わせはこちら
              </button>
            </div>
          </section>
        </div>

        <TropicalDecorations />
      </div>
    </Layout>
  );
}
