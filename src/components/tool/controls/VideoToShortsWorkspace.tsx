import React, { useState, useRef, useEffect } from 'react';
import { Scissors, Play, Pause, Download, Sparkles, Film, Clock, Smartphone, Layers, CheckCircle, RefreshCw, AlertCircle, Eye } from 'lucide-react';
import { sanitizeFilename } from '../../../utils/fileHelpers';

interface VideoToShortsWorkspaceProps {
  onShowToast: (toast: { type: 'success' | 'error' | 'info'; message: string }) => void;
}

interface VideoPart {
  partNumber: number;
  startTime: number;
  endTime: number;
  duration: number;
  label: string;
}

export const VideoToShortsWorkspace: React.FC<VideoToShortsWorkspaceProps> = ({ onShowToast }) => {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [duration, setDuration] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Settings
  const [selectedPreset, setSelectedPreset] = useState<'30' | '60' | '90' | 'custom'>('60');
  const [customDuration, setCustomDuration] = useState<number>(45);
  const [aspectRatioMode, setAspectRatioMode] = useState<'9:16' | 'original'>('9:16');
  const [verticalStyle, setVerticalStyle] = useState<'blur' | 'zoom'>('blur');

  // Processing state
  const [processingPart, setProcessingPart] = useState<number | null>(null);
  const [exportProgress, setExportProgress] = useState<number>(0);
  const [previewingPart, setPreviewingPart] = useState<number | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Effective clip length in seconds
  const clipLength = selectedPreset === 'custom' ? Math.max(5, customDuration) : parseInt(selectedPreset, 10);

  // Clean up object URLs
  useEffect(() => {
    return () => {
      if (videoUrl) URL.revokeObjectURL(videoUrl);
    };
  }, [videoUrl]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (videoUrl) URL.revokeObjectURL(videoUrl);
      const url = URL.createObjectURL(file);
      setVideoFile(file);
      setVideoUrl(url);
      setCurrentTime(0);
      setPreviewingPart(null);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      const dur = videoRef.current.duration;
      setDuration(dur);
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  // Compute all parts based on clipLength
  const parts: VideoPart[] = [];
  if (duration > 0 && clipLength > 0) {
    let start = 0;
    let partNum = 1;
    while (start < duration) {
      const end = Math.min(start + clipLength, duration);
      parts.push({
        partNumber: partNum,
        startTime: start,
        endTime: end,
        duration: end - start,
        label: `Part ${partNum} (${formatTime(start)} - ${formatTime(end)})`,
      });
      start = end;
      partNum++;
    }
  }

  // Play / Pause toggle
  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const cur = videoRef.current.currentTime;
    setCurrentTime(cur);

    // If currently previewing a specific part, pause at end of part
    if (previewingPart !== null) {
      const part = parts.find((p) => p.partNumber === previewingPart);
      if (part && cur >= part.endTime) {
        videoRef.current.pause();
        setIsPlaying(false);
        setPreviewingPart(null);
      }
    }
  };

  // Preview a specific part in video element
  const handlePreviewPart = (part: VideoPart) => {
    if (!videoRef.current) return;
    setPreviewingPart(part.partNumber);
    videoRef.current.currentTime = part.startTime;
    videoRef.current.play();
    setIsPlaying(true);
  };

  // Export a specific part
  const handleExportPart = async (part: VideoPart) => {
    if (!videoRef.current || !videoFile) return;

    setProcessingPart(part.partNumber);
    setExportProgress(10);

    try {
      const video = videoRef.current;
      const canvas = document.createElement('canvas');

      const isVertical = aspectRatioMode === '9:16';
      // 9:16 HD vertical canvas or original resolution
      if (isVertical) {
        canvas.width = 1080;
        canvas.height = 1920;
      } else {
        canvas.width = video.videoWidth || 1280;
        canvas.height = video.videoHeight || 720;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas 2D context not available');

      // Create stream and attach video + audio tracks
      const stream = canvas.captureStream(30);

      try {
        const vid = video as any;
        const vidStream: MediaStream = vid.captureStream ? vid.captureStream() : (vid.mozCaptureStream ? vid.mozCaptureStream() : null);
        if (vidStream) {
          const audioTracks = vidStream.getAudioTracks();
          if (audioTracks && audioTracks.length > 0) {
            stream.addTrack(audioTracks[0]);
          }
        }
      } catch (audioErr) {
        console.warn('Audio capture warning:', audioErr);
      }

      const mimeType = MediaRecorder.isTypeSupported('video/webm; codecs=vp9')
        ? 'video/webm; codecs=vp9'
        : 'video/webm';

      const mediaRecorder = new MediaRecorder(stream, {
        mimeType,
        videoBitsPerSecond: 3500000,
      });

      const chunks: Blob[] = [];
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };

      const partDuration = part.endTime - part.startTime;
      video.currentTime = part.startTime;
      await new Promise((r) => setTimeout(r, 250));

      mediaRecorder.start(100);
      await video.play();

      const startTimeMs = Date.now();
      const interval = setInterval(() => {
        if (!video.paused && !video.ended) {
          if (isVertical) {
            // Dark letterbox base
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            const vw = video.videoWidth || 1280;
            const vh = video.videoHeight || 720;

            if (verticalStyle === 'blur') {
              // 1. Draw blurred background video
              ctx.save();
              ctx.filter = 'blur(35px) brightness(0.6)';
              ctx.drawImage(video, -100, -100, canvas.width + 200, canvas.height + 200);
              ctx.restore();

              // 2. Draw centered video preserving aspect ratio
              const videoAspect = vw / vh;
              const drawW = canvas.width;
              const drawH = drawW / videoAspect;
              const drawY = (canvas.height - drawH) / 2;

              ctx.drawImage(video, 0, drawY, drawW, drawH);
            } else {
              // Zoom & Crop to fill 9:16 completely
              const targetAspect = canvas.width / canvas.height;
              const sourceAspect = vw / vh;
              let sWidth = vw;
              let sHeight = vh;
              let sx = 0;
              let sy = 0;

              if (sourceAspect > targetAspect) {
                sWidth = vh * targetAspect;
                sx = (vw - sWidth) / 2;
              } else {
                sHeight = vw / targetAspect;
                sy = (vh - sHeight) / 2;
              }

              ctx.drawImage(video, sx, sy, sWidth, sHeight, 0, 0, canvas.width, canvas.height);
            }

            // Part badge at top
            ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
            if (ctx.roundRect) {
              ctx.beginPath();
              ctx.roundRect(40, 60, 220, 56, 14);
              ctx.fill();
            } else {
              ctx.fillRect(40, 60, 220, 56);
            }
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 28px sans-serif';
            ctx.fillText(`Part ${part.partNumber}`, 68, 98);
          } else {
            // Original aspect ratio
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          }

          const elapsed = (Date.now() - startTimeMs) / 1000;
          const prog = Math.min(95, Math.floor((elapsed / partDuration) * 85) + 10);
          setExportProgress(prog);

          if (video.currentTime >= part.endTime || elapsed >= partDuration) {
            clearInterval(interval);
            video.pause();
            mediaRecorder.stop();
          }
        }
      }, 1000 / 30);

      mediaRecorder.onstop = () => {
        clearInterval(interval);
        setExportProgress(100);
        const clipBlob = new Blob(chunks, { type: 'video/webm' });
        const outUrl = URL.createObjectURL(clipBlob);
        const a = document.createElement('a');
        a.href = outUrl;
        const baseName = sanitizeFilename(videoFile.name.replace(/\.[^/.]+$/, ''), 'part');
        a.download = `${baseName}-part-${part.partNumber}.webm`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(outUrl), 5000);

        setProcessingPart(null);
        setExportProgress(0);
        onShowToast({
          type: 'success',
          message: `Part ${part.partNumber} (${Math.round(part.duration)}s) downloaded in 9:16 vertical format!`,
        });
      };
    } catch (err: any) {
      setProcessingPart(null);
      setExportProgress(0);
      onShowToast({
        type: 'error',
        message: err.message || 'Failed to export video clip.',
      });
    }
  };

  return (
    <div className="p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-cardDark shadow-card space-y-6">
      {/* Header Info */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 text-sm font-semibold text-slate-900 dark:text-white">
        <div className="flex items-center gap-2">
          <Smartphone className="w-5 h-5 text-brand-600 dark:text-brand-400" />
          <span>Long Video to Shorts &amp; Reels Splitter</span>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
          100% In-Browser &bull; Fast &bull; No Uploads
        </span>
      </div>

      {/* File Upload Box */}
      {!videoFile ? (
        <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-3xl p-8 sm:p-12 text-center hover:border-brand-500 transition-colors">
          <input
            type="file"
            id="video-shorts-file-input"
            accept="video/mp4,video/webm,video/quicktime,video/x-matroska"
            onChange={handleFileChange}
            className="hidden"
          />
          <label htmlFor="video-shorts-file-input" className="cursor-pointer space-y-4 flex flex-col items-center">
            <div className="w-16 h-16 rounded-2xl bg-brand-50 dark:bg-brand-950/50 flex items-center justify-center text-brand-600 dark:text-brand-400">
              <Film className="w-8 h-8" />
            </div>
            <div>
              <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                Choose a Long Video to Split into Reels/Shorts
              </p>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                Upload MP4, WebM, or MOV. Videos of any length are supported.
              </p>
            </div>
            <span className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-brand-500/20 transition-all">
              Select Video File
            </span>
          </label>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Live Mobile/Reels Preview Player */}
          <div className="flex flex-col items-center justify-center p-4 sm:p-6 rounded-3xl bg-slate-950 border border-slate-800 shadow-inner">
            <div className="text-xs font-bold text-slate-400 mb-3 flex items-center gap-1.5 self-start">
              <Eye className="w-4 h-4 text-purple-400" />
              <span>
                Live Preview: {aspectRatioMode === '9:16' ? '9:16 Vertical Phone Frame' : 'Original 16:9 Landscape'}
              </span>
            </div>

            {/* Smartphone Mockup Frame when 9:16 */}
            <div
              className={`relative rounded-3xl overflow-hidden bg-black flex items-center justify-center shadow-2xl transition-all duration-300 ${
                aspectRatioMode === '9:16'
                  ? 'w-[280px] sm:w-[320px] aspect-[9/16] border-4 border-slate-700/80 shadow-purple-500/10'
                  : 'w-full aspect-video border border-slate-800'
              }`}
            >
              {/* Blur background simulation when in 9:16 Blur mode */}
              {aspectRatioMode === '9:16' && verticalStyle === 'blur' && (
                <div className="absolute inset-0 bg-gradient-to-b from-purple-900/40 via-slate-900/60 to-black/80 backdrop-blur-xl" />
              )}

              {/* Main Crisp Video */}
              <video
                ref={videoRef}
                src={videoUrl || undefined}
                onLoadedMetadata={handleLoadedMetadata}
                onTimeUpdate={handleTimeUpdate}
                onEnded={() => setIsPlaying(false)}
                className={`relative z-10 ${
                  aspectRatioMode === '9:16'
                    ? verticalStyle === 'zoom'
                      ? 'w-full h-full object-cover'
                      : 'w-full max-h-full object-contain drop-shadow-2xl'
                    : 'max-h-full max-w-full'
                }`}
                playsInline
              />

              {/* Part Tag Overlay in 9:16 Preview */}
              {aspectRatioMode === '9:16' && (
                <div className="absolute top-4 left-4 z-20 px-3 py-1 rounded-xl bg-black/70 backdrop-blur-md text-white text-xs font-bold border border-white/20 shadow-md">
                  {previewingPart ? `Part ${previewingPart}` : 'Part 1 Preview'}
                </div>
              )}

              {/* Play/Pause Overlay */}
              <button
                onClick={togglePlay}
                className="absolute inset-0 m-auto z-30 w-14 h-14 rounded-full bg-slate-900/70 hover:bg-slate-900/90 text-white flex items-center justify-center backdrop-blur-xs transition-transform hover:scale-105"
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
              </button>

              <div className="absolute bottom-3 right-3 z-30 bg-black/80 px-2.5 py-1 rounded-md text-xs font-mono text-white">
                {formatTime(currentTime)} / {formatTime(duration)}
              </div>
            </div>
          </div>

          {/* Configuration Controls Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Split Duration Selector */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-3">
              <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                <Clock className="w-4 h-4 text-brand-600" />
                <span>Clip Duration per Part</span>
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { id: '30', label: '30s', desc: 'WhatsApp' },
                  { id: '60', label: '60s', desc: 'Reels/Shorts' },
                  { id: '90', label: '90s', desc: 'Extended' },
                  { id: 'custom', label: 'Custom', desc: 'Any sec' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedPreset(item.id as any)}
                    className={`py-2 px-2 rounded-xl text-center border transition-all ${
                      selectedPreset === item.id
                        ? 'bg-brand-600 text-white border-brand-600 shadow-xs'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-brand-500'
                    }`}
                  >
                    <div className="text-xs font-bold">{item.label}</div>
                    <div className={`text-[10px] ${selectedPreset === item.id ? 'text-white/80' : 'text-slate-400'}`}>
                      {item.desc}
                    </div>
                  </button>
                ))}
              </div>

              {/* Custom Seconds Input */}
              {selectedPreset === 'custom' && (
                <div className="pt-2 animate-in fade-in duration-150">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Duration (seconds):</span>
                    <input
                      type="number"
                      min={5}
                      max={600}
                      value={customDuration}
                      onChange={(e) => setCustomDuration(Math.max(5, Math.min(600, parseInt(e.target.value, 10) || 5)))}
                      className="w-24 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                    <span className="text-xs text-slate-500">sec ({Math.round(customDuration / 60 * 10) / 10} min)</span>
                  </div>
                </div>
              )}
            </div>

            {/* Aspect Ratio Selector */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-3">
              <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                <Smartphone className="w-4 h-4 text-purple-600" />
                <span>Screen Aspect Ratio</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setAspectRatioMode('9:16')}
                  className={`p-2.5 rounded-xl text-left border transition-all ${
                    aspectRatioMode === '9:16'
                      ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-purple-500'
                  }`}
                >
                  <div className="text-xs font-bold">9:16 Vertical</div>
                  <div className={`text-[10px] ${aspectRatioMode === '9:16' ? 'text-white/80' : 'text-slate-400'}`}>
                    Reels &amp; Shorts Mobile Frame
                  </div>
                </button>
                <button
                  onClick={() => setAspectRatioMode('original')}
                  className={`p-2.5 rounded-xl text-left border transition-all ${
                    aspectRatioMode === 'original'
                      ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-purple-500'
                  }`}
                >
                  <div className="text-xs font-bold">Original Ratio</div>
                  <div className={`text-[10px] ${aspectRatioMode === 'original' ? 'text-white/80' : 'text-slate-400'}`}>
                    Keep 16:9 / native resolution
                  </div>
                </button>
              </div>

              {/* 9:16 Sub-style Selector */}
              {aspectRatioMode === '9:16' && (
                <div className="flex items-center gap-2 pt-1 animate-in fade-in">
                  <span className="text-[11px] font-semibold text-slate-500">9:16 Style:</span>
                  <button
                    onClick={() => setVerticalStyle('blur')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors ${
                      verticalStyle === 'blur'
                        ? 'bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border-purple-300 dark:border-purple-700'
                        : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    Blurred Background
                  </button>
                  <button
                    onClick={() => setVerticalStyle('zoom')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors ${
                      verticalStyle === 'zoom'
                        ? 'bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border-purple-300 dark:border-purple-700'
                        : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    Center Zoom (Fill)
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Breakdown Summary Badge */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-purple-500/10 border border-blue-200 dark:border-blue-900 flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-600 text-white flex items-center justify-center font-bold text-sm shadow-sm">
                {parts.length}
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {parts.length} Clips Ready to Export
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Total duration: {formatTime(duration)} &bull; Each clip: up to {clipLength} seconds ({aspectRatioMode} {aspectRatioMode === '9:16' ? verticalStyle : ''})
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setVideoFile(null);
                setVideoUrl(null);
                setDuration(0);
              }}
              className="text-xs font-semibold text-slate-500 hover:text-rose-600 transition-colors flex items-center gap-1"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Choose Another Video</span>
            </button>
          </div>

          {/* Export In Progress Bar */}
          {processingPart !== null && (
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-2 animate-in fade-in">
              <div className="flex justify-between text-xs font-bold text-amber-800 dark:text-amber-300">
                <span>Rendering Part {processingPart} in 9:16 Vertical HD...</span>
                <span>{exportProgress}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div
                  className="h-full bg-amber-500 transition-all duration-150"
                  style={{ width: `${exportProgress}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Please do not switch tabs while recording the clip to maintain smooth framerate.
              </p>
            </div>
          )}

          {/* Parts Grid List */}
          <div className="space-y-3 pt-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Generated Clips (Click to Preview or Download)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {parts.map((p) => {
                const isThisProcessing = processingPart === p.partNumber;
                const isThisPreviewing = previewingPart === p.partNumber;
                return (
                  <div
                    key={p.partNumber}
                    className={`p-3.5 rounded-2xl border transition-all flex flex-col justify-between gap-3 ${
                      isThisPreviewing
                        ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/30'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-xs font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                          <span>Part {p.partNumber}</span>
                          {isThisPreviewing && (
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-brand-600 text-white animate-pulse">
                              Playing
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                          {formatTime(p.startTime)} &rarr; {formatTime(p.endTime)} ({Math.round(p.duration)}s)
                        </div>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {aspectRatioMode}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 pt-1 border-t border-slate-100 dark:border-slate-800">
                      <button
                        onClick={() => handlePreviewPart(p)}
                        disabled={processingPart !== null}
                        className="flex-1 py-1.5 px-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-50 transition-colors flex items-center justify-center gap-1"
                      >
                        <Play className="w-3 h-3" />
                        <span>Preview</span>
                      </button>
                      <button
                        onClick={() => handleExportPart(p)}
                        disabled={processingPart !== null}
                        className="flex-1 py-1.5 px-2 rounded-xl text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 disabled:opacity-50 shadow-xs transition-colors flex items-center justify-center gap-1"
                      >
                        {isThisProcessing ? (
                          <RefreshCw className="w-3 h-3 animate-spin" />
                        ) : (
                          <Download className="w-3 h-3" />
                        )}
                        <span>{isThisProcessing ? `${exportProgress}%` : 'Download'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
