"use client";

import { getAIRecommendation } from "@/lib/geminiService";
import React, { useState } from "react";

const AIConcierge: React.FC = () => {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<any>(null);

  const handleAsk = async () => {
    if (!input.trim()) return;
    setLoading(true);
    const result = await getAIRecommendation(input);
    setRecommendation(result);
    setLoading(false);
  };

  return (
    <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-3xl p-6 text-white shadow-xl overflow-hidden relative">
      <div className="absolute top-0 right-0 opacity-10 pointer-events-none translate-x-1/4 -translate-y-1/4">
        <svg className="w-64 h-64" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
        </svg>
      </div>

      <h3 className="text-xl font-bold font-rounded mb-2 flex items-center space-x-2">
        <span className="text-2xl">🤖</span>
        <span>AI トロピカル・コンシェルジュ</span>
      </h3>
      <p className="text-sm opacity-90 mb-4">
        あなたにぴったりのセラピストをAIがご提案します。
      </p>

      {!recommendation ? (
        <div className="space-y-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="例: 若くて元気な子が希望、癒やされたい..."
            className="w-full px-4 py-3 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-white/50 shadow-inner"
          />
          <button
            onClick={handleAsk}
            disabled={loading}
            className="w-full bg-white text-blue-600 font-bold py-3 rounded-xl shadow-lg hover:bg-gray-100 transition-colors disabled:opacity-50"
          >
            {loading ? "考え中..." : "AIに相談する"}
          </button>
        </div>
      ) : (
        <div className="animate-fade-in">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-600 font-bold text-xl">
                {recommendation.therapistName[0]}
              </div>
              <div>
                <p className="text-xs opacity-80">おすすめのセラピスト</p>
                <p className="text-lg font-bold">
                  {recommendation.therapistName} さん
                </p>
              </div>
            </div>
            <p className="text-sm italic mb-4 leading-relaxed">
              &quot;{recommendation.message}&quot;
            </p>
            <p className="text-xs bg-black/20 p-3 rounded-lg leading-relaxed">
              <strong>理由:</strong> {recommendation.reason}
            </p>
          </div>
          <button
            onClick={() => {
              setRecommendation(null);
              setInput("");
            }}
            className="mt-4 text-xs font-bold underline opacity-80 hover:opacity-100"
          >
            もう一度相談する
          </button>
        </div>
      )}
    </div>
  );
};

export default AIConcierge;
