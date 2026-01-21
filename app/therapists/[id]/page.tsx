"use client";

import Layout from "@/components/Layout";
import { THERAPISTS } from "@/lib/constants";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function TherapistDetailPage() {
  const params = useParams();
  const therapistId = params.id as string;
  const therapist = THERAPISTS.find((t) => t.id === therapistId);

  if (!therapist) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-32 text-center">
          <p className="text-gray-400">セラピストが見つかりませんでした。</p>
          <Link
            href="/therapists"
            className="mt-4 text-cyan-500 underline block"
          >
            セラピスト一覧へ戻る
          </Link>
        </div>
      </Layout>
    );
  }

  // Dummy gallery images (using seed for picsum to get consistent images for the same ID)
  const gallery = [
    therapist.imageUrl,
    `https://picsum.photos/seed/${therapist.id}1/400/600`,
    `https://picsum.photos/seed/${therapist.id}2/400/600`,
    `https://picsum.photos/seed/${therapist.id}3/400/600`,
  ];

  return (
    <Layout>
      <div className="animate-fade-in pb-20">
        {/* Header / Back Button */}
        <div className="bg-white border-b border-gray-100 py-4 sticky top-16 z-30">
          <div className="container mx-auto px-4 flex items-center justify-between max-w-4xl">
            <Link
              href="/therapists"
              className="flex items-center space-x-2 text-xs font-bold text-gray-400 hover:text-cyan-500 transition-colors"
            >
              <span>←</span>
              <span>一覧に戻る</span>
            </Link>
            <h2 className="text-sm font-bold text-gray-800">
              {therapist.name} さんのプロフィール
            </h2>
            <div className="w-10"></div> {/* Spacer */}
          </div>
        </div>

        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Main Visual & Gallery */}
            <div className="space-y-4">
              <div className="relative aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-2xl">
                <Image
                  src={therapist.imageUrl}
                  alt={therapist.name}
                  fill
                  className="object-cover"
                  priority
                />
                {therapist.isNew && (
                  <div className="absolute top-6 left-6 coral-gradient text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg">
                    NEW FACE
                  </div>
                )}
              </div>

              <div className="grid grid-cols-4 gap-2">
                {gallery.map((img, i) => (
                  <div
                    key={i}
                    className="relative aspect-square rounded-2xl overflow-hidden border border-gray-100 cursor-pointer hover:opacity-80 transition-opacity"
                  >
                    <Image
                      src={img}
                      alt={`${therapist.name} gallery ${i}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Profile Info */}
            <div className="space-y-8">
              <div className="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-gray-100">
                <div className="mb-6">
                  <p className="text-xs font-bold text-cyan-500 uppercase tracking-widest mb-1">
                    Therapist Profile
                  </p>
                  <h1 className="text-4xl font-black text-gray-800 font-rounded flex items-baseline gap-3">
                    {therapist.name}
                    <span className="text-xl font-bold text-gray-400">
                      {therapist.age}歳
                    </span>
                  </h1>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-gray-50 rounded-2xl p-4 text-center">
                    <p className="text-[10px] text-gray-400 font-bold mb-1 uppercase">
                      Height
                    </p>
                    <p className="text-xl font-black text-gray-700">
                      {therapist.height}cm
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-4 text-center">
                    <p className="text-[10px] text-gray-400 font-bold mb-1 uppercase">
                      Bust Cup
                    </p>
                    <p className="text-xl font-black text-gray-700">
                      {therapist.bustCup} Cup
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {therapist.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 bg-cyan-50 text-cyan-600 rounded-full text-[10px] font-bold border border-cyan-100"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <div className="pt-6 border-t border-gray-50">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
                      Self PR
                    </h4>
                    <p className="text-gray-600 leading-relaxed italic text-sm md:text-base">
                      「{therapist.comment}」
                    </p>
                    <p className="mt-4 text-gray-500 text-xs leading-relaxed">
                      初めまして。トロピカルSPAの{therapist.name}です。
                      南国リゾートのような非日常空間で、お客様お一人お一人に合わせた丁寧な施術を心がけています。
                      お仕事帰りや休日のリフレッシュに、ぜひ私に癒やさせてください。
                    </p>
                  </div>
                </div>
              </div>

              {/* Attendance Schedule */}
              <div className="bg-gray-900 rounded-[2.5rem] p-8 text-white shadow-xl">
                <h4 className="text-sm font-bold font-rounded mb-6 flex items-center space-x-2">
                  <span className="text-xl">📅</span>
                  <span>出勤スケジュール</span>
                </h4>
                <div className="space-y-3">
                  {["本日", "明日", "5/22(水)", "5/23(木)"].map((day, i) => (
                    <div
                      key={day}
                      className={`flex justify-between items-center py-3 ${i !== 0 ? "border-t border-white/10" : ""}`}
                    >
                      <span className="text-xs font-bold opacity-60">
                        {day}
                      </span>
                      <span
                        className={`text-sm font-bold ${i === 0 ? "text-cyan-400" : "text-white"}`}
                      >
                        {i === 2 ? "お休み" : therapist.schedule}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <Link
                href="/contact"
                className="w-full py-5 md:py-6 coral-gradient text-white rounded-[2rem] font-black text-xl shadow-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center space-x-3"
              >
                <span>このセラピストを予約する</span>
                <span className="text-2xl">📝</span>
              </Link>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold font-rounded text-gray-800 mb-8 border-l-4 border-cyan-500 pl-4">
              お客様からの口コミ
            </h3>
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-sm font-bold text-gray-800">T.K 様</p>
                      <div className="flex text-amber-400 text-xs mt-1">
                        {"★★★★★".split("").map((s, idx) => (
                          <span key={idx}>{s}</span>
                        ))}
                      </div>
                    </div>
                    <span className="text-[10px] text-gray-400">
                      2024.05.{15 - i}
                    </span>
                  </div>
                  <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                    {therapist.name}
                    さんの丁寧なマッサージで、日頃の疲れがすっかり取れました。
                    接客もとても丁寧で、また指名させていただきます！
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
