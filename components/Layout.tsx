"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  // Desktop and Hamburger navigation items with richer icons and sub-labels
  const navItems = [
    { id: "/", label: "トップ", sub: "Home", icon: "🏝️" },
    { id: "/therapists", label: "キャスト", sub: "Casts", icon: "🌺" },
    { id: "/schedule", label: "出勤情報", sub: "Schedule", icon: "📅" },
    { id: "/system", label: "料金/システム", sub: "Price", icon: "💰" },
    { id: "/reviews", label: "口コミ", sub: "Reviews", icon: "⭐" },
    { id: "/blog", label: "写メ日記", sub: "Blog", icon: "📸" },
    { id: "/access", label: "アクセス", sub: "Access", icon: "📍" },
    { id: "/recruit", label: "採用情報", sub: "Recruit", icon: "🤝" },
    { id: "/contact", label: "WEB予約", sub: "Booking", icon: "📝" },
  ];

  // Mobile footer navigation items ( 女の子, 電話, 出勤 )
  const mobileNavItems = [
    {
      id: "/therapists",
      label: "女の子",
      icon: (
        <path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      ),
    },
    {
      id: "call",
      label: "電話",
      isCall: true,
      icon: (
        <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      ),
    },
    {
      id: "/schedule",
      label: "出勤",
      icon: (
        <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      ),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col pb-20 md:pb-0">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-40 h-16">
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 cursor-pointer">
            <div className="w-10 h-10 tropical-gradient rounded-full flex items-center justify-center text-white text-xl">
              🏝️
            </div>
            <div>
              <h1 className="text-xl font-bold font-rounded tracking-tight text-cyan-600">
                トロピカルSPA
              </h1>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none">
                Juso Osaka Esthetic
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.id}
                className={`text-sm font-bold transition-colors ${
                  pathname === item.id
                    ? "text-cyan-500"
                    : "text-gray-600 hover:text-cyan-400"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="md:hidden p-2 bg-cyan-50 text-cyan-600 rounded-xl transition-all active:scale-90"
            aria-label="メニューを開く"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M4 6h16M4 12h16m-7 6h7"
              />
            </svg>
          </button>

          {/* Desktop CTA */}
          <Link
            href="/contact"
            className="hidden md:block px-6 py-2 coral-gradient text-white rounded-full text-sm font-bold shadow-lg hover:scale-105 transition-transform"
          >
            WEB予約
          </Link>
        </div>
      </header>

      {/* RICH TROPICAL MENU DRAWER */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-500 md:hidden ${isMenuOpen ? "visible" : "invisible"}`}
      >
        {/* Backdrop with tropical blue overlay */}
        <div
          className={`absolute inset-0 bg-cyan-950/80 backdrop-blur-md transition-opacity duration-500 ${isMenuOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setIsMenuOpen(false)}
        />

        {/* Drawer Content */}
        <div
          className={`absolute top-0 right-0 w-[85%] h-full bg-white transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1) transform ${isMenuOpen ? "translate-x-0" : "translate-x-full"} overflow-hidden flex flex-col shadow-[-20px_0_40px_rgba(0,0,0,0.2)]`}
        >
          {/* Tropical Beach Background for the whole menu */}
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
              alt="Tropical Beach Background"
              fill
              className="object-cover opacity-15"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/80 to-white/95"></div>
          </div>

          {/* Menu Top Section (Resort Sunset Theme) */}
          <div className="relative h-48 flex-shrink-0 flex flex-col justify-end p-8 coral-gradient overflow-hidden z-10">
            {/* Decorative palm leaf SVG background */}
            <div className="absolute -top-10 -right-10 w-48 h-48 text-white/10 rotate-45 pointer-events-none">
              <svg viewBox="0 0 200 200" fill="currentColor">
                <path d="M40,180 Q100,100 160,180 T100,40 T40,180" />
              </svg>
            </div>

            <button
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-6 right-6 p-3 bg-white/20 text-white rounded-full backdrop-blur-md hover:bg-white/30 transition-all"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="relative z-10 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.4em] opacity-80 mb-2">
                Welcome to Paradise
              </p>
              <h2 className="text-3xl font-bold font-rounded">トロピカルSPA</h2>
              <div className="flex items-center space-x-2 mt-2">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                <span className="text-[10px] font-bold">
                  11:00 - LAST 受付中
                </span>
              </div>
            </div>
          </div>

          {/* Menu Grid Navigation */}
          <div className="flex-grow overflow-y-auto px-6 py-8 z-10 relative">
            <div className="grid grid-cols-2 gap-4">
              {navItems.map((item, idx) => (
                <Link
                  key={item.id}
                  href={item.id}
                  onClick={() => setIsMenuOpen(false)}
                  className={`relative flex flex-col p-5 rounded-3xl text-left transition-all border group overflow-hidden shadow-sm backdrop-blur-sm ${
                    pathname === item.id
                      ? "bg-cyan-500 border-cyan-400 text-white shadow-lg scale-[1.02]"
                      : "bg-white/60 border-white text-gray-700 hover:bg-white/90 hover:border-cyan-200"
                  }`}
                  style={{ animationDelay: `${idx * 50}ms` }}
                >
                  <span
                    className={`text-2xl mb-3 block group-hover:scale-110 transition-transform`}
                  >
                    {item.icon}
                  </span>
                  <span className="text-sm font-bold leading-tight">
                    {item.label}
                  </span>
                  <span
                    className={`text-[10px] uppercase font-bold tracking-widest opacity-60 mt-1 ${pathname === item.id ? "text-cyan-100" : "text-gray-400"}`}
                  >
                    {item.sub}
                  </span>

                  {/* Subtle hover effect light spot */}
                  <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-white/10 rounded-full blur-xl group-hover:scale-150 transition-transform"></div>
                </Link>
              ))}
            </div>

            {/* NEW Campaign Banner in Drawer */}
            <div className="mt-8 mb-4">
              <Link
                href="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="coral-gradient p-5 rounded-[1.8rem] shadow-xl flex items-center justify-between cursor-pointer hover:scale-[1.02] active:scale-95 transition-all overflow-hidden relative group block"
              >
                <div className="absolute -right-6 -top-6 text-6xl opacity-10 group-hover:rotate-12 transition-transform">
                  🏖️
                </div>
                <div className="relative z-10">
                  <p className="text-[9px] font-black text-white/70 uppercase tracking-[0.2em] mb-1">
                    Limited Time Offer
                  </p>
                  <h4 className="text-white font-black text-base md:text-lg leading-tight">
                    初回限定 2,000円OFF!
                  </h4>
                  <p className="text-[9px] text-white/60 font-bold mt-0.5">
                    リニューアル記念クーポン配布中
                  </p>
                </div>
                <div className="relative z-10 bg-white/20 backdrop-blur-md px-3 py-2 rounded-xl text-white font-black text-[10px] border border-white/30 group-hover:bg-white/30 transition-colors">
                  GET
                </div>
              </Link>
            </div>

            {/* Support Info in Drawer */}
            <div className="mt-6 space-y-3">
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest text-center">
                Contact Us
              </p>
              <a
                href="tel:000-0000-0000"
                className="flex items-center justify-center space-x-3 w-full py-4 bg-gray-900 text-white rounded-2xl font-bold shadow-xl active:scale-95 transition-all"
              >
                <span className="text-xl">📞</span>
                <span>000-0000-0000</span>
              </a>
              <p className="text-[10px] text-gray-500 text-center px-4 leading-relaxed font-medium">
                十三駅東口から徒歩3分
                <br />
                迷われましたらお電話ください。
              </p>
            </div>
          </div>

          {/* Bottom Branding */}
          <div className="p-8 text-center bg-white/40 backdrop-blur-md border-t border-gray-100/50 z-10 relative">
            <div className="flex justify-center space-x-6 mb-4">
              <span className="text-xl opacity-40 grayscale hover:grayscale-0 transition-all cursor-pointer">
                🐦
              </span>
              <span className="text-xl opacity-40 grayscale hover:grayscale-0 transition-all cursor-pointer">
                📸
              </span>
            </div>
            <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">
              © 2024 TROPICAL SPA JUSO
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow">{children}</main>

      {/* Mobile Footer Navigation Bar ( 女の子, 電話, 出勤 ) */}
      <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-100 md:hidden z-30 shadow-[0_-10px_30px_rgba(0,0,0,0.05)]">
        <div className="flex items-center justify-around h-20 px-8">
          {mobileNavItems.map((item) => {
            if (item.isCall) {
              return (
                <a
                  key={item.id}
                  href="tel:000-0000-0000"
                  className="flex flex-col items-center justify-center -mt-8"
                >
                  <div className="w-16 h-16 rounded-full coral-gradient flex items-center justify-center text-white shadow-[0_12px_24px_rgba(255,94,98,0.4)] ring-4 ring-white active:scale-90 transition-transform">
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      {item.icon}
                    </svg>
                  </div>
                  <span className="text-[11px] font-bold text-gray-500 mt-1">
                    {item.label}
                  </span>
                </a>
              );
            }

            const isActive = pathname === item.id;
            return (
              <Link
                key={item.id}
                href={item.id}
                className={`flex flex-col items-center justify-center transition-all ${
                  isActive
                    ? "text-cyan-600 scale-105"
                    : "text-gray-400 hover:text-cyan-400"
                }`}
              >
                <div
                  className={`mb-1 transition-transform ${isActive ? "translate-y-[-2px]" : ""}`}
                >
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={isActive ? 2.5 : 2}
                      d={(item.icon as any).props.d}
                    />
                  </svg>
                </div>
                <span className="text-[11px] font-bold">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Footer Area */}
      <footer className="relative bg-white pt-16 pb-32 md:pb-16 overflow-hidden">
        {/* Decorative Palm Leaves */}
        <div className="absolute top-0 right-0 w-64 h-64 text-cyan-100 pointer-events-none opacity-50 -translate-y-1/2 translate-x-1/4 rotate-45">
          <svg viewBox="0 0 200 200" fill="currentColor">
            <path d="M40,180 Q100,100 160,180 T100,40 T40,180" />
          </svg>
        </div>
        <div className="absolute bottom-0 left-0 w-80 h-80 text-pink-100 pointer-events-none opacity-50 translate-y-1/4 -translate-x-1/4 -rotate-12">
          <svg viewBox="0 0 200 200" fill="currentColor">
            <path d="M100,20 C120,60 180,80 180,120 C180,160 140,180 100,180 C60,180 20,160 20,120 C20,80 80,60 100,20" />
          </svg>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* 1. BANNERS SECTION */}
          <div className="mb-20">
            <h3 className="text-center text-xs font-black text-gray-300 uppercase tracking-[0.5em] mb-8">
              Official Partners & Rankings
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
              {[
                {
                  label: "駅ちか人気!メンズエステランキング",
                  bg: "bg-[#005191]",
                  text: "業界初!多彩な女の子ジャンル",
                  icon: "👑",
                  highlight: "今すぐクリック",
                },
                {
                  label: "求人応募するならCoCoOA",
                  bg: "bg-[#009181]",
                  text: "当店が優良店として掲載",
                  icon: "🍀",
                  highlight: "優良店",
                },
                {
                  label: "メンズリラク",
                  bg: "bg-white border-2 border-gray-100",
                  text: "人気のお店がすぐ見つかる",
                  icon: "🍵",
                  isLight: true,
                },
                {
                  label: "リラクジョブ",
                  bg: "bg-[#E6F7F5]",
                  text: "求人応募するならココ",
                  icon: "👩‍💼",
                  highlight: "優良店",
                  isLight: true,
                },
              ].map((banner, i) => (
                <div
                  key={i}
                  className={`relative p-5 rounded-2xl flex flex-col justify-center items-center text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer overflow-hidden h-24 ${banner.bg} ${banner.isLight ? "text-gray-800" : "text-white"}`}
                >
                  <div className="absolute top-2 left-2 opacity-10 text-4xl">
                    {banner.icon}
                  </div>
                  <p className="text-[10px] font-black opacity-80 mb-1">
                    {banner.text}
                  </p>
                  <h4 className="text-sm font-black leading-tight">
                    {banner.label}
                  </h4>
                  {banner.highlight && (
                    <div className="mt-2 bg-amber-400 text-gray-900 text-[8px] font-black px-2 py-0.5 rounded-full">
                      {banner.highlight}
                    </div>
                  )}
                </div>
              ))}
            </div>
            {/* Small Banners Row */}
            <div className="flex justify-center gap-2 mt-4 flex-wrap">
              {["全国駅ちか人気メンズエステ", "リラマカ", "メンマガ"].map(
                (label, i) => (
                  <div
                    key={i}
                    className="px-4 py-1.5 rounded-lg bg-gray-100 text-gray-400 text-[10px] font-black border border-gray-200"
                  >
                    {label}
                  </div>
                ),
              )}
            </div>
          </div>

          {/* 2. MAIN FOOTER CONTENT */}
          <div className="bg-white/50 backdrop-blur-md rounded-[4rem] p-10 md:p-20 shadow-xl border border-white/80">
            <div className="grid md:grid-cols-3 gap-16 items-start">
              {/* Logo & Store Info */}
              <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 tropical-gradient rounded-full flex items-center justify-center text-white text-2xl shadow-lg">
                    🏝️
                  </div>
                  <div>
                    <h2 className="text-2xl font-black font-rounded text-gray-800 tracking-tighter">
                      トロピカルSPA
                    </h2>
                    <p className="text-[10px] font-black text-cyan-600 uppercase tracking-[0.3em]">
                      Juso Osaka Esthetic
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-bold text-gray-600">
                    大阪府大阪市淀川区十三東...
                  </p>
                  <p className="text-xs text-gray-400">
                    阪急十三駅 東口より徒歩3分
                  </p>
                </div>
                <a
                  href="tel:000-0000-0000"
                  className="flex items-center space-x-3 px-8 py-3 bg-gray-900 text-white rounded-2xl font-black text-lg shadow-xl hover:scale-105 transition-transform"
                >
                  <span className="text-xl">📞</span>
                  <span>000-0000-0000</span>
                </a>
              </div>

              {/* Navigation Links */}
              <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                {navItems.map((item) => (
                  <Link
                    key={item.id}
                    href={item.id}
                    className="text-sm font-bold text-gray-400 hover:text-cyan-500 transition-colors flex items-center space-x-2 group"
                  >
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                      🌺
                    </span>
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>

              {/* SNS & Compliance */}
              <div className="flex flex-col items-center space-y-8">
                <div className="flex items-center space-x-6">
                  <a
                    href="#"
                    className="w-14 h-14 bg-[#1DA1F2] rounded-3xl flex items-center justify-center text-white text-2xl shadow-lg hover:rotate-12 transition-transform"
                  >
                    𝕏
                  </a>
                  <a
                    href="#"
                    className="w-14 h-14 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] rounded-3xl flex items-center justify-center text-white text-2xl shadow-lg hover:rotate-12 transition-transform"
                  >
                    📸
                  </a>
                  <a
                    href="#"
                    className="w-14 h-14 bg-[#06C755] rounded-3xl flex items-center justify-center text-white text-3xl shadow-lg hover:rotate-12 transition-transform"
                  >
                    💬
                  </a>
                </div>
                <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100 text-center">
                  <p className="text-[10px] font-black text-amber-700 leading-relaxed">
                    当店は風俗法令を遵守した健全店です。
                    <br />
                    18歳未満の方の入店・利用は
                    <br />
                    固くお断りしております。
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-20 pt-10 border-t border-gray-100 text-center">
              <p className="text-[10px] font-black text-gray-300 tracking-[0.5em] uppercase">
                &copy; 2024 TROPICAL SPA. ALL RIGHTS RESERVED.
              </p>
              <div className="mt-4 flex justify-center space-x-8 text-[10px] font-bold text-gray-300">
                <button className="hover:text-cyan-500">
                  プライバシーポリシー
                </button>
                <button className="hover:text-cyan-500">利用規約</button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
