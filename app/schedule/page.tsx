"use client";

import Layout from "@/components/Layout";
import { THERAPISTS } from "@/lib/constants";
import Image from "next/image";

export default function SchedulePage() {
  const days = [
    "本日",
    "明日",
    "5/22(水)",
    "5/23(木)",
    "5/24(金)",
    "5/25(土)",
    "5/26(日)",
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 animate-fade-in">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-rounded text-gray-800 mb-2">
            Attendance Schedule
          </h2>
          <p className="text-sm text-gray-400">出勤スケジュール</p>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Table Header (Mobile only shows first few days) */}
          <div className="grid grid-cols-2 md:grid-cols-7 border-b border-gray-50">
            {days.map((day, i) => (
              <div
                key={day}
                className={`p-4 text-center text-xs font-bold ${i === 0 ? "bg-cyan-50 text-cyan-600" : "text-gray-400"}`}
              >
                {day}
              </div>
            ))}
          </div>

          {/* Attendance List */}
          <div className="divide-y divide-gray-50">
            {THERAPISTS.map((t) => (
              <div
                key={t.id}
                className="p-4 md:p-6 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border-2 border-cyan-100">
                    <Image
                      src={t.imageUrl}
                      alt={t.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-bold text-gray-800">
                      {t.name}{" "}
                      <span className="text-xs font-normal text-gray-400">
                        ({t.age})
                      </span>
                    </h4>
                    <div className="flex space-x-2 mt-1">
                      <span className="text-[10px] bg-green-50 text-green-600 px-2 py-0.5 rounded-full font-bold">
                        12:00 - 21:00
                      </span>
                      {t.isNew && (
                        <span className="text-[10px] bg-orange-50 text-orange-600 px-2 py-0.5 rounded-full font-bold">
                          新人
                        </span>
                      )}
                    </div>
                  </div>
                  <button className="hidden md:block px-6 py-2 coral-gradient text-white text-xs font-bold rounded-full shadow-sm active:scale-95 transition-transform">
                    予約する
                  </button>
                </div>

                {/* Desktop week view checkmarks */}
                <div className="hidden md:grid grid-cols-7 mt-6 gap-2">
                  {[...Array(7)].map((_, i) => (
                    <div key={i} className="flex justify-center text-cyan-500">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
