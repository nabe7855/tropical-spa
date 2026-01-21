"use client";

import Layout from "@/components/Layout";
import { THERAPISTS } from "@/lib/constants";
import React, { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-32 text-center animate-fade-in">
          <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
            ✓
          </div>
          <h2 className="text-2xl font-bold mb-4">予約リクエスト完了</h2>
          <p className="text-gray-500 mb-8">
            お申し込みありがとうございます。内容を確認し、
            <br />
            担当者より折り返しお電話またはメールにてご連絡いたします。
          </p>
          <button
            onClick={() => (window.location.href = "/")}
            className="px-8 py-3 tropical-gradient text-white rounded-full font-bold shadow-lg"
          >
            トップへ戻る
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 animate-fade-in">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-rounded text-gray-800 mb-2">
            Web Booking
          </h2>
          <p className="text-sm text-gray-400">WEB予約フォーム</p>
        </div>

        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-2">
                  お名前（ニックネーム可） *
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-2">
                  電話番号 *
                </label>
                <input
                  type="tel"
                  required
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2">
                ご希望の日時 *
              </label>
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="date"
                  required
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
                <input
                  type="time"
                  required
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2">
                セラピスト指名
              </label>
              <select className="w-full px-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 appearance-none">
                <option value="">指名なし</option>
                {THERAPISTS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.age}歳)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2">
                ご希望のコース
              </label>
              <select className="w-full px-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 appearance-none">
                <option value="60">60分コース</option>
                <option value="90">90分コース</option>
                <option value="120">120分コース</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2">
                ご質問・ご要望
              </label>
              <textarea className="w-full px-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 min-h-[100px]"></textarea>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full py-4 coral-gradient text-white font-bold rounded-2xl shadow-xl hover:scale-[1.02] transition-transform active:scale-95"
              >
                予約リクエストを送信する
              </button>
              <p className="text-[10px] text-gray-400 text-center mt-4">
                ※このフォームは予約を確定させるものではありません。店舗からの連絡をもって予約確定となります。
              </p>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}
