"use client";

import Layout from "@/components/Layout";
import Image from "next/image";

export default function RecruitPage() {
  return (
    <Layout>
      <div className="animate-fade-in">
        {/* Recruit Hero */}
        <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center text-white overflow-hidden bg-cyan-900">
          <Image
            src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1920&q=80"
            alt="Recruit Background"
            fill
            className="object-cover opacity-50 scale-110"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-50/10"></div>

          <div className="relative z-10 text-center px-4">
            <span className="inline-block px-4 py-1 bg-amber-400 text-cyan-900 rounded-full text-xs font-bold tracking-widest mb-6 animate-float">
              セラピスト募集中
            </span>
            <h2 className="text-4xl md:text-6xl font-bold font-rounded mb-6 leading-tight drop-shadow-lg">
              南国リゾートで、
              <br />
              自分らしく輝きませんか？
            </h2>
            <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto leading-relaxed">
              大阪・十三で最高級の癒やしを提供。未経験の方も、
              <br className="hidden md:block" />
              専任スタッフがあなたのデビューを全力でサポートします。
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-20">
          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-32">
            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-cyan-50 rounded-full flex items-center justify-center text-3xl mb-6">
                💰
              </div>
              <h3 className="text-lg font-bold mb-3">高収入を実現</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                地域最高クラスのバック率。頑張った分だけしっかりと稼げる環境です。
              </p>
            </div>
            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-pink-50 rounded-full flex items-center justify-center text-3xl mb-6">
                🏝️
              </div>
              <h3 className="text-lg font-bold mb-3">快適な南国ルーム</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                プルメリア香る清潔でオシャレな個室。働くあなたもリラックスできる空間です。
              </p>
            </div>
            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 text-center flex flex-col items-center">
              <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center text-3xl mb-6">
                🛡️
              </div>
              <h3 className="text-lg font-bold mb-3">安心の健全店</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                厳しい入店審査と法令遵守。身の回りの安全とプライバシーを徹底管理します。
              </p>
            </div>
          </div>

          {/* Salary Example */}
          <section className="bg-gray-900 rounded-[3rem] p-8 md:p-16 text-white mb-32 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 tropical-gradient opacity-10 blur-[100px] pointer-events-none"></div>
            <h3 className="text-3xl font-bold font-rounded mb-12 text-center">
              給与例
            </h3>
            <div className="grid md:grid-cols-2 gap-10">
              <div className="bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10">
                <p className="text-cyan-400 font-bold mb-2">
                  【週3日勤務 / Wワーク】
                </p>
                <p className="text-sm opacity-60 mb-6">
                  本業の合間に無理なく働きたい方
                </p>
                <div className="text-3xl font-bold font-rounded">
                  月収 <span className="text-amber-400 text-5xl">25</span>{" "}
                  万円〜
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10">
                <p className="text-pink-400 font-bold mb-2">
                  【週5日勤務 / ガッツリ】
                </p>
                <p className="text-sm opacity-60 mb-6">
                  最高収入を目指して安定して働きたい方
                </p>
                <div className="text-3xl font-bold font-rounded">
                  月収 <span className="text-cyan-400 text-5xl">60</span> 万円〜
                </div>
              </div>
            </div>
            <p className="text-center mt-10 text-xs opacity-40">
              ※上記は一例です。勤務時間や指名状況により変動します。
            </p>
          </section>

          {/* Requirements Table */}
          <section className="max-w-4xl mx-auto mb-32">
            <h3 className="text-3xl font-bold font-rounded mb-12 text-center text-gray-900">
              募集要項
            </h3>
            <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm">
              <div className="divide-y divide-gray-50">
                {[
                  {
                    label: "応募資格",
                    content:
                      "18歳以上の女性（高校生不可）。未経験者・経験者ともに大歓迎！",
                  },
                  {
                    label: "勤務地",
                    content:
                      "大阪府大阪市淀川区十三東（阪急十三駅より徒歩3分）",
                  },
                  {
                    label: "勤務時間",
                    content:
                      "11:00 〜 翌5:00 の間で3時間〜OK。週1日・短時間勤務も可能です。",
                  },
                  {
                    label: "給与",
                    content: "完全歩合制。日払い可能。能力に応じて昇給あり。",
                  },
                  {
                    label: "待遇",
                    content:
                      "交通費支給（規定有）、制服貸与、寮完備、研修制度あり、罰金・ノルマ一切なし。",
                  },
                ].map((row, i) => (
                  <div key={i} className="flex flex-col md:flex-row">
                    <div className="w-full md:w-1/4 bg-gray-50 p-6 text-sm font-bold text-gray-700">
                      {row.label}
                    </div>
                    <div className="w-full md:w-3/4 p-6 text-sm text-gray-600 leading-relaxed">
                      {row.content}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Application Form */}
          <section className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold font-rounded mb-4">
                応募フォーム
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                質問だけでも構いません。お気軽にお問い合わせください。
                <br />
                24時間以内に担当スタッフよりご連絡いたします。
              </p>
            </div>

            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-gray-100">
              <form className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                    お名前 *
                  </label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 bg-gray-50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    placeholder="お名前を入力してください"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                    年齢 *
                  </label>
                  <input
                    type="number"
                    className="w-full px-5 py-4 bg-gray-50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    placeholder="20"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                    連絡先（LINE ID or 電話番号） *
                  </label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 bg-gray-50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    placeholder="連絡のつく情報を入力"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                    メッセージ（任意）
                  </label>
                  <textarea
                    className="w-full px-5 py-4 bg-gray-50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-500 min-h-[120px]"
                    placeholder="面接希望日や質問など"
                  ></textarea>
                </div>
                <div className="pt-6">
                  <button
                    type="submit"
                    className="w-full py-5 coral-gradient text-white font-bold rounded-2xl shadow-xl hover:scale-[1.02] transition-transform active:scale-95"
                  >
                    応募内容を送信する
                  </button>
                </div>
                <div className="flex items-center justify-center space-x-4 mt-8">
                  <div className="h-px bg-gray-100 flex-grow"></div>
                  <span className="text-[10px] text-gray-300 font-bold uppercase tracking-widest">
                    or
                  </span>
                  <div className="h-px bg-gray-100 flex-grow"></div>
                </div>
                <div className="mt-8">
                  <a
                    href="#"
                    className="flex items-center justify-center space-x-3 w-full py-5 bg-[#06C755] text-white rounded-2xl font-bold shadow-lg hover:opacity-90 transition-opacity"
                  >
                    <span>💬</span>
                    <span>LINEでかんたん応募</span>
                  </a>
                </div>
              </form>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
}
