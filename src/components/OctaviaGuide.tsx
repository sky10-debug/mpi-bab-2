import React from 'react';
import { OctaviaAvatar, OctaviaMood } from './Illustrations';

interface OctaviaGuideProps {
  mood?: OctaviaMood;
  title?: string;
  message: string;
  tip?: string;
}

export function OctaviaGuide({
  mood = 'sapa',
  title = 'Pesan dari Octavia',
  message,
  tip,
}: OctaviaGuideProps) {
  return (
    <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
      <OctaviaAvatar mood={mood} size={76} />
      <div className="space-y-1.5 flex-1">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-800">
          <span>Octavia</span>
          <span aria-hidden="true">·</span>
          <span className="text-orange-700">{title}</span>
        </div>
        <p className="text-sm sm:text-base text-slate-800 leading-relaxed">{message}</p>
        {tip && (
          <p className="text-xs sm:text-sm text-slate-600 pt-1 border-t border-blue-200/70">
            <strong className="text-blue-900">Petunjuk:</strong> {tip}
          </p>
        )}
      </div>
    </div>
  );
}
