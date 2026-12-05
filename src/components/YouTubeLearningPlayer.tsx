import React, { useState } from 'react';
import { ExternalLink, Link as LinkIcon, PlayCircle, RotateCcw, Youtube } from 'lucide-react';
import { YOUTUBE_LEARNING_VIDEOS, YouTubeVideoItem } from '../data/modulData';

function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  try {
    const url = new URL(trimmed);
    if (url.hostname.includes('youtu.be')) {
      const id = url.pathname.replace('/', '').split('/')[0];
      return id.length >= 11 ? id.slice(0, 11) : null;
    }
    if (url.searchParams.has('v')) {
      const v = url.searchParams.get('v') || '';
      return v.length >= 11 ? v.slice(0, 11) : null;
    }
    const embedMatch = url.pathname.match(/\/(?:embed|shorts|live)\/([a-zA-Z0-9_-]{11})/);
    if (embedMatch) return embedMatch[1];
  } catch {
    const regexMatch = trimmed.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
    if (regexMatch) return regexMatch[1];
  }
  return null;
}

interface YouTubeLearningPlayerProps {
  defaultVideoId?: string;
  showPlaylist?: boolean;
  heading?: string;
  subtitle?: string;
}

export function YouTubeLearningPlayer({
  defaultVideoId = 'vid-apersepsi',
  showPlaylist = false,
  heading = 'Video Pembelajaran YouTube',
  subtitle = 'Tonton penjelasan materi secara audiovisual langsung di pemutar video di bawah ini.',
}: YouTubeLearningPlayerProps) {
  const initialVideo: YouTubeVideoItem =
    YOUTUBE_LEARNING_VIDEOS.find((v) => v.id === defaultVideoId) || YOUTUBE_LEARNING_VIDEOS[0];

  const [selectedVideo, setSelectedVideo] = useState<YouTubeVideoItem>(initialVideo);
  const [customInput, setCustomInput] = useState('');
  const [customYoutubeId, setCustomYoutubeId] = useState<string | null>(null);
  const [customError, setCustomError] = useState('');
  const [showCustomForm, setShowCustomForm] = useState(false);

  const activeYoutubeId = customYoutubeId || selectedVideo.youtubeId;
  const watchUrl = `https://www.youtube.com/watch?v=${activeYoutubeId}`;
  const embedUrl = `https://www.youtube.com/embed/${activeYoutubeId}?rel=0`;

  const handleApplyCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = extractYouTubeId(customInput);
    if (!parsed) {
      setCustomError(
        'Tautan YouTube tidak dikenali. Gunakan format seperti https://www.youtube.com/watch?v=... atau https://youtu.be/...'
      );
      return;
    }
    setCustomError('');
    setCustomYoutubeId(parsed);
  };

  const handleSelectPreset = (video: YouTubeVideoItem) => {
    setSelectedVideo(video);
    setCustomYoutubeId(null);
    setCustomInput('');
    setCustomError('');
  };

  return (
    <section className="rounded-2xl border border-blue-200 bg-white p-5 sm:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="space-y-1">
          <p className="text-xs font-bold text-orange-700 flex items-center gap-1.5">
            <Youtube className="w-4 h-4" />
            {customYoutubeId ? 'Video Tautan Kustom' : selectedVideo.topicTag}
          </p>
          <h2 className="font-display text-xl font-bold text-slate-900">{heading}</h2>
          <p className="text-xs sm:text-sm text-slate-600">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowCustomForm((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-slate-700 text-xs font-semibold hover:bg-slate-100 cursor-pointer whitespace-nowrap"
          >
            <LinkIcon className="w-3.5 h-3.5" />
            {showCustomForm ? 'Tutup Input Link' : 'Ganti Link YouTube'}
          </button>

          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-blue-200 bg-blue-50 text-blue-800 text-xs font-semibold hover:bg-blue-100 whitespace-nowrap"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Buka di YouTube
          </a>
        </div>
      </div>

      {showCustomForm && (
        <form
          onSubmit={handleApplyCustom}
          className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5"
        >
          <label className="text-xs font-bold text-slate-800 block">
            Tempel Link YouTube Sendiri (opsional untuk mengganti video bawaan):
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=... atau https://youtu.be/..."
              className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800 cursor-pointer whitespace-nowrap"
            >
              Putar Link Ini
            </button>
            {customYoutubeId && (
              <button
                type="button"
                onClick={() => {
                  setCustomYoutubeId(null);
                  setCustomInput('');
                  setCustomError('');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-100 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Video Bawaan
              </button>
            )}
          </div>
          {customError && <p className="text-xs text-rose-700 font-medium">{customError}</p>}
        </form>
      )}

      {/* Layout Pemutar + Daftar Video (jika showPlaylist aktif) */}
      <div className={showPlaylist ? 'grid grid-cols-1 lg:grid-cols-12 gap-5 items-start' : 'space-y-3'}>
        <div className={showPlaylist ? 'lg:col-span-7 space-y-3' : 'space-y-3'}>
          <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
            <iframe
              key={activeYoutubeId}
              src={embedUrl}
              title={customYoutubeId ? 'Video Pembelajaran Kustom' : selectedVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-display font-bold text-sm sm:text-base text-slate-900">
                {customYoutubeId
                  ? 'Video Pembelajaran dari Tautan Pilihanmu'
                  : selectedVideo.title}
              </p>
              {!customYoutubeId && (
                <span className="text-xs text-slate-500">Kanal: {selectedVideo.channel}</span>
              )}
            </div>
            {!customYoutubeId && (
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {selectedVideo.description}
              </p>
            )}
            <p className="text-xs text-slate-500 pt-1">
              Tautan sumber:{' '}
              <a
                href={watchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 underline break-all"
              >
                {watchUrl}
              </a>
            </p>
          </div>
        </div>

        {showPlaylist && (
          <div className="lg:col-span-5 space-y-2.5">
            <p className="text-xs font-bold text-slate-700">
              Daftar Video Pembelajaran Bab 2 (Klik untuk Memutar):
            </p>
            <div className="space-y-2">
              {YOUTUBE_LEARNING_VIDEOS.map((vid, idx) => {
                const isActive = !customYoutubeId && selectedVideo.id === vid.id;
                return (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => handleSelectPreset(vid)}
                    className={`w-full text-left rounded-xl border p-3 transition-colors cursor-pointer flex items-start gap-3 ${
                      isActive
                        ? 'border-blue-700 bg-blue-50'
                        : 'border-slate-200 bg-slate-50 hover:border-blue-300 hover:bg-white'
                    }`}
                  >
                    <PlayCircle
                      className={`w-5 h-5 shrink-0 mt-0.5 ${
                        isActive ? 'text-orange-600' : 'text-blue-700'
                      }`}
                    />
                    <div className="space-y-0.5">
                      <span className="text-[11px] font-semibold text-orange-700 block">
                        0{idx + 1}. {vid.topicTag}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-slate-900 block leading-snug">
                        {vid.title}
                      </span>
                      <span className="text-xs text-slate-500 block">Kanal: {vid.channel}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
