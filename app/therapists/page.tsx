"use client";

import Layout from "@/components/Layout";
import TherapistCard from "@/components/TherapistCard";
import { THERAPISTS } from "@/lib/constants";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

export default function TherapistsPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterTag, setFilterTag] = useState("すべて");
  const [sortBy, setSortBy] = useState<"newest" | "age_asc" | "bust_desc">(
    "newest",
  );

  // Available tags extracted from all therapists
  const allTags = useMemo(() => {
    const tagsSet = new Set<string>(["すべて"]);
    THERAPISTS.forEach((t) => t.tags.forEach((tag) => tagsSet.add(tag)));
    return Array.from(tagsSet);
  }, []);

  // Cup size weight for sorting (A to G+)
  const cupWeight: Record<string, number> = {
    A: 1,
    B: 2,
    C: 3,
    D: 4,
    E: 5,
    F: 6,
    G: 7,
    H: 8,
  };

  const filteredAndSortedTherapists = useMemo(() => {
    let result = [...THERAPISTS];

    // 1. Filter by Name (Search query)
    if (searchQuery) {
      result = result.filter((t) => t.name.includes(searchQuery));
    }

    // 2. Filter by Tag
    if (filterTag !== "すべて") {
      result = result.filter((t) => t.tags.includes(filterTag));
    }

    // 3. Sort
    result.sort((a, b) => {
      if (sortBy === "newest") {
        return (
          new Date(b.joinedDate).getTime() - new Date(a.joinedDate).getTime()
        );
      } else if (sortBy === "age_asc") {
        return a.age - b.age;
      } else if (sortBy === "bust_desc") {
        const weightA = cupWeight[a.bustCup || "A"] || 0;
        const weightB = cupWeight[b.bustCup || "A"] || 0;
        return weightB - weightA;
      }
      return 0;
    });

    return result;
  }, [searchQuery, filterTag, sortBy, cupWeight]);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 animate-fade-in">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-rounded text-gray-800 mb-2">
            Cast List
          </h2>
          <p className="text-sm text-gray-400">
            魅力あふれるセラピストたちが、あなたをお迎えします
          </p>
        </div>

        {/* SEARCH & FILTER PANEL */}
        <div className="bg-white rounded-[2.5rem] p-6 md:p-10 shadow-xl border border-cyan-50 mb-12 space-y-8">
          <div className="grid md:grid-cols-3 gap-6 items-end">
            {/* Name Search */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">
                Name Search
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="名前で探す"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-6 py-4 bg-gray-50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-500 font-bold text-gray-700 transition-all border border-transparent focus:bg-white"
                />
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-xl opacity-30">
                  🔍
                </span>
              </div>
            </div>

            {/* Sort Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">
                Sort By
              </label>
              <div className="flex bg-gray-50 p-1.5 rounded-2xl border border-gray-100">
                <button
                  onClick={() => setSortBy("newest")}
                  className={`flex-1 py-3 text-[10px] md:text-xs font-bold rounded-xl transition-all ${sortBy === "newest" ? "bg-white shadow-md text-cyan-600" : "text-gray-400 hover:text-gray-600"}`}
                >
                  入店順
                </button>
                <button
                  onClick={() => setSortBy("age_asc")}
                  className={`flex-1 py-3 text-[10px] md:text-xs font-bold rounded-xl transition-all ${sortBy === "age_asc" ? "bg-white shadow-md text-cyan-600" : "text-gray-400 hover:text-gray-600"}`}
                >
                  年齢順
                </button>
                <button
                  onClick={() => setSortBy("bust_desc")}
                  className={`flex-1 py-3 text-[10px] md:text-xs font-bold rounded-xl transition-all ${sortBy === "bust_desc" ? "bg-white shadow-md text-cyan-600" : "text-gray-400 hover:text-gray-600"}`}
                >
                  サイズ順
                </button>
              </div>
            </div>

            {/* Tag Chips (Horizontal Scroll on mobile) */}
            <div className="space-y-2 md:col-span-1">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">
                Quick Tags
              </label>
              <div className="flex flex-wrap gap-2">
                {["すべて", "新人", "スレンダー", "癒やし系"].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setFilterTag(tag)}
                    className={`px-4 py-2 rounded-full text-[10px] font-bold border transition-all ${
                      filterTag === tag
                        ? "bg-cyan-50 border-cyan-200 text-cyan-600 ring-2 ring-cyan-100"
                        : "bg-white border-gray-100 text-gray-400 hover:border-cyan-100"
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RESULT COUNT */}
        <div className="flex justify-between items-center mb-8 px-4">
          <p className="text-sm font-bold text-gray-400">
            該当件数:{" "}
            <span className="text-cyan-600 text-xl">
              {filteredAndSortedTherapists.length}
            </span>{" "}
            名
          </p>
          {(searchQuery || filterTag !== "すべて") && (
            <button
              onClick={() => {
                setSearchQuery("");
                setFilterTag("すべて");
              }}
              className="text-xs font-bold text-pink-500 border-b border-pink-100 hover:border-pink-500 pb-0.5 transition-all"
            >
              条件をリセット
            </button>
          )}
        </div>

        {/* THERAPIST GRID */}
        {filteredAndSortedTherapists.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
            {filteredAndSortedTherapists.map((therapist) => (
              <TherapistCard
                key={therapist.id}
                therapist={therapist}
                onClick={() => router.push(`/therapists/${therapist.id}`)}
              />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center bg-white rounded-[3rem] shadow-inner border border-dashed border-gray-200">
            <span className="text-6xl mb-6 block">🏝️</span>
            <p className="text-gray-400 font-bold">
              ご希望の条件に合うキャストが見つかりませんでした。
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setFilterTag("すべて");
              }}
              className="mt-6 px-8 py-3 bg-cyan-500 text-white rounded-full font-bold shadow-lg"
            >
              すべてのキャストを見る
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
}
