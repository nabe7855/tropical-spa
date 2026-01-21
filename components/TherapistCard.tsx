"use client";

import { Therapist } from "@/lib/types";
import Image from "next/image";
import React from "react";

interface TherapistCardProps {
  therapist: Therapist;
  onClick: () => void;
}

const TherapistCard: React.FC<TherapistCardProps> = ({
  therapist,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100 group cursor-pointer hover:shadow-md transition-shadow"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={therapist.imageUrl}
          alt={therapist.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {therapist.isNew && (
            <div className="coral-gradient text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-sm text-center">
              NEW FACE
            </div>
          )}
          {therapist.bustCup && (
            <div className="bg-white/90 backdrop-blur-sm text-cyan-600 text-[10px] font-black px-2 py-1 rounded-full shadow-sm border border-cyan-100 text-center">
              {therapist.bustCup} cup
            </div>
          )}
        </div>
        <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
          <div className="text-white">
            <h3 className="text-lg font-bold font-rounded flex items-baseline space-x-2">
              <span>{therapist.name}</span>
              <span className="text-xs opacity-80">{therapist.age}歳</span>
            </h3>
            <p className="text-[10px] opacity-90">T{therapist.height}cm</p>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="flex flex-wrap gap-1 mb-2">
          {therapist.tags.map((tag) => (
            <span
              key={tag}
              className="text-[9px] bg-cyan-50 text-cyan-600 px-1.5 py-0.5 rounded border border-cyan-100"
            >
              #{tag}
            </span>
          ))}
        </div>
        <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed italic h-8 overflow-hidden">
          &quot;{therapist.comment}&quot;
        </p>
      </div>
    </div>
  );
};

export default TherapistCard;
