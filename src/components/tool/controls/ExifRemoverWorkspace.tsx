import React, { useState, useEffect } from 'react';
import { ShieldCheck, Download, MapPin, Smartphone, Calendar, Camera, RefreshCw, FileImage, CheckCircle2, AlertTriangle, Loader2, Sparkles, ExternalLink, HelpCircle } from 'lucide-react';
import { sanitizeFilename } from '../../../utils/fileHelpers';
import exifr from 'exifr';

interface ExifRemoverWorkspaceProps {
  onShowToast: (toast: { type: 'success' | 'error' | 'info'; message: string }) => void;
}

interface ParsedExif {
  make?: string;
  model?: string;
  dateTime?: string;
  software?: string;
  lensModel?: string;
  gpsLatitude?: number;
  gpsLongitude?: number;
  focalLength?: string;
  iso?: number;
  hasExifData: boolean;
  rawTagsCount?: number;
}

// 1x1 White JPEG with authentic Apple iPhone 15 Pro EXIF + Taj Mahal Agra GPS tags
const SAMPLE_GEO_JPEG_BASE64 = '/9j/4QDSRXhpZgAASUkqAAgAAAAEAA8BAgAGAAAAPgAAABABAgAOAAAARAAAADIBAgAUAAAAUgAAACWIBAABAAAAZgAAAAAAAABBcHBsZQBpUGhvbmUgMTUgUHJvADIwMjQ6MTA6MTUgMTQ6MzA6MDAABAABAAIAAgAAAE4AAAACAAUAAwAAAJoAAAADAAIAAgAAAEUAAAAEAAUAAwAAALIAAAAAABsAAAABAAAACgAAAAEAAAAeAAAAAQAAAE4AAAABAAAAAgAAAAEAAAAfAAAAAQAAAP/gABBKRklGAAEBAQBIAEgAAP/bAEMA///////////////////////////////////////////////////////////////////////////////////////CAAsIAAEAAQEBEQD/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/9oACAEBAAE/EA==';

export const ExifRemoverWorkspace: React.FC<ExifRemoverWorkspaceProps> = ({ onShowToast }) => {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [decodedBlob, setDecodedBlob] = useState<Blob | null>(null);
  const [cleanBlob, setCleanBlob] = useState<Blob | null>(null);
  const [cleanUrl, setCleanUrl] = useState<string | null>(null);
  const [exifInfo, setExifInfo] = useState<ParsedExif | null>(null);
  const [isStripping, setIsStripping] = useState<boolean>(false);
  const [isDecodingHeic, setIsDecodingHeic] = useState<boolean>(false);
  const [format, setFormat] = useState<'image/jpeg' | 'image/png' | 'image/webp'>('image/jpeg');

  // Clean object URLs on unmount
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      if (cleanUrl) URL.revokeObjectURL(cleanUrl);
    };
  }, [previewUrl, cleanUrl]);

  // Robust EXIF & GPS Parser using ArrayBuffer & chunked:false to prevent 320KB cutoff
  const parseExifData = async (imageFile: File | Blob): Promise<ParsedExif> => {
    try {
      // Read entire buffer into memory so large 2MB-10MB mobile phone photos aren't truncated by browser chunk limits
      const buffer = await imageFile.arrayBuffer();

      const data = (await exifr.parse(buffer, {
        tiff: true,
        xmp: true,
        icc: true,
        gps: true,
        exif: true,
        ifd0: true,
        reviveValues: true,
        translateKeys: true,
        translateValues: true,
      } as any)) || {};

      // GPS fallback
      let lat = data.latitude;
      let lon = data.longitude;

      if (lat === undefined || lon === undefined) {
        try {
          const gpsResult = await exifr.gps(buffer);
          if (gpsResult && typeof gpsResult.latitude === 'number') {
            lat = gpsResult.latitude;
            lon = gpsResult.longitude;
          }
        } catch {
          // ignore
        }
      }

      // Check raw GPS array format [degrees, minutes, seconds]
      if (lat === undefined && Array.isArray(data.GPSLatitude)) {
        const [d, m, s] = data.GPSLatitude;
        lat = Number(d) + Number(m || 0) / 60 + Number(s || 0) / 3600;
        if (data.GPSLatitudeRef === 'S') lat = -lat;
      }
      if (lon === undefined && Array.isArray(data.GPSLongitude)) {
        const [d, m, s] = data.GPSLongitude;
        lon = Number(d) + Number(m || 0) / 60 + Number(s || 0) / 3600;
        if (data.GPSLongitudeRef === 'W') lon = -lon;
      }

      // Format Date
      let dateStr: string | undefined = undefined;
      const rawDate = data.DateTimeOriginal || data.CreateDate || data.ModifyDate || data.DateTime;
      if (rawDate instanceof Date) {
        dateStr = rawDate.toLocaleString();
      } else if (typeof rawDate === 'string') {
        dateStr = rawDate;
      }

      // Camera Make & Model
      const make = data.Make ? String(data.Make).trim() : undefined;
      const model = data.Model ? String(data.Model).trim() : undefined;
      const software = data.Software ? String(data.Software).trim() : undefined;
      const lens = data.LensModel ? String(data.LensModel).trim() : undefined;
      const iso = typeof data.ISO === 'number' ? data.ISO : undefined;
      const focalLength = data.FocalLength ? `${data.FocalLength}mm` : undefined;

      const hasAnyTag = Boolean(
        make ||
        model ||
        dateStr ||
        software ||
        lens ||
        (lat !== undefined && lon !== undefined) ||
        iso ||
        focalLength
      );

      return {
        make,
        model,
        dateTime: dateStr,
        software,
        lensModel: lens,
        gpsLatitude: typeof lat === 'number' ? lat : undefined,
        gpsLongitude: typeof lon === 'number' ? lon : undefined,
        focalLength,
        iso,
        hasExifData: hasAnyTag,
        rawTagsCount: Object.keys(data).length,
      };
    } catch (e) {
      console.warn('EXIF parse fallback', e);
      return { hasExifData: false };
    }
  };

  const processSelectedFile = async (selected: File) => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (cleanUrl) URL.revokeObjectURL(cleanUrl);

    setFile(selected);
    setCleanBlob(null);
    setCleanUrl(null);
    setExifInfo(null);

    // Initial output format
    if (selected.type === 'image/png') setFormat('image/png');
    else if (selected.type === 'image/webp') setFormat('image/webp');
    else setFormat('image/jpeg');

    const isHeic =
      selected.name.toLowerCase().endsWith('.heic') ||
      selected.name.toLowerCase().endsWith('.heif') ||
      selected.type.includes('heic') ||
      selected.type.includes('heif');

    // Parse EXIF directly using buffer
    const parsed = await parseExifData(selected);
    setExifInfo(parsed);

    // Decode image for preview and canvas processing
    if (isHeic) {
      setIsDecodingHeic(true);
      try {
        const heic2anyModule = await import('heic2any');
        const heic2any = heic2anyModule.default || heic2anyModule;
        const result = await heic2any({
          blob: selected,
          toType: 'image/jpeg',
          quality: 0.95,
        });
        const jpegBlob = Array.isArray(result) ? result[0] : result;
        const url = URL.createObjectURL(jpegBlob);
        setDecodedBlob(jpegBlob);
        setPreviewUrl(url);
        onShowToast({ type: 'info', message: 'Decoded iPhone HEIC photo successfully!' });
      } catch (err: any) {
        console.error('HEIC decode error:', err);
        const fallbackUrl = URL.createObjectURL(selected);
        setDecodedBlob(selected);
        setPreviewUrl(fallbackUrl);
      } finally {
        setIsDecodingHeic(false);
      }
    } else {
      const url = URL.createObjectURL(selected);
      setDecodedBlob(selected);
      setPreviewUrl(url);
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      await processSelectedFile(selected);
    }
    // Reset so same file re-selection triggers onChange
    e.target.value = '';
  };

  // Load sample test photo with real iPhone 15 Pro & Taj Mahal GPS coordinates
  const handleLoadDemoPhoto = async () => {
    try {
      const byteCharacters = atob(SAMPLE_GEO_JPEG_BASE64);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const demoFile = new File([byteArray], 'iPhone15_Geotagged_Sample.jpg', { type: 'image/jpeg' });

      await processSelectedFile(demoFile);
      onShowToast({ type: 'info', message: 'Loaded sample iPhone photo with GPS Geolocation!' });
    } catch (e: any) {
      onShowToast({ type: 'error', message: 'Failed to load demo: ' + e.message });
    }
  };

  // Strip all metadata by re-encoding pixel buffer on Canvas
  const handleStripMetadata = async () => {
    if (!decodedBlob || !previewUrl) return;

    setIsStripping(true);
    try {
      const img = new Image();
      img.crossOrigin = 'anonymous';

      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Failed to load image for sanitization'));
        img.src = previewUrl;
      });

      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || img.width;
      canvas.height = img.naturalHeight || img.height;
      const ctx = canvas.getContext('2d');

      if (!ctx) throw new Error('Canvas 2D context not available');

      // Draw pure pixels - canvas re-encode completely purges EXIF, GPS, device & camera tags
      ctx.drawImage(img, 0, 0);

      canvas.toBlob(
        (blob) => {
          if (!blob) {
            setIsStripping(false);
            onShowToast({ type: 'error', message: 'Failed to create sanitized image' });
            return;
          }

          if (cleanUrl) URL.revokeObjectURL(cleanUrl);
          const newUrl = URL.createObjectURL(blob);
          setCleanBlob(blob);
          setCleanUrl(newUrl);
          setIsStripping(false);

          onShowToast({
            type: 'success',
            message: 'All EXIF, GPS, and device metadata permanently stripped!',
          });
        },
        format,
        0.95
      );
    } catch (err: any) {
      setIsStripping(false);
      onShowToast({
        type: 'error',
        message: err.message || 'Error stripping image metadata.',
      });
    }
  };

  const handleDownload = () => {
    if (!cleanBlob || !file) return;
    const a = document.createElement('a');
    a.href = cleanUrl!;
    const ext = format === 'image/png' ? 'png' : format === 'image/webp' ? 'webp' : 'jpg';
    const baseName = sanitizeFilename(file.name.replace(/\.[^/.]+$/, ''), 'clean');
    a.download = `${baseName}-sanitized.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    onShowToast({
      type: 'success',
      message: 'Clean private photo downloaded!',
    });
  };

  return (
    <div className="p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-cardDark shadow-card space-y-6">
      {/* Header Info */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 text-sm font-semibold text-slate-900 dark:text-white">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <span>EXIF &amp; Metadata Privacy Stripper</span>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
          100% Client-Side &bull; Zero Server Uploads
        </span>
      </div>

      {!file ? (
        <div className="space-y-4">
          <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-3xl p-8 sm:p-12 text-center hover:border-brand-500 transition-colors">
            <input
              type="file"
              id="exif-image-input"
              accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
              onChange={handleFileSelect}
              className="hidden"
            />
            <label htmlFor="exif-image-input" className="cursor-pointer space-y-4 flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <FileImage className="w-8 h-8" />
              </div>
              <div>
                <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  Select Photo to Strip Hidden Metadata &amp; GPS
                </p>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-lg">
                  Upload JPG, PNG, WebP, or iPhone HEIC. We inspect and permanently purge camera serials, timestamps, and geolocation tags.
                </p>
              </div>
              <span className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-emerald-500/20 transition-all">
                Choose Photo
              </span>
            </label>
          </div>

          {/* Test Demo Button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 text-center">
            <button
              type="button"
              onClick={handleLoadDemoPhoto}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-all cursor-pointer shadow-sm border border-slate-200 dark:border-slate-700"
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Load Sample Geotagged Photo (Test Demo)</span>
            </button>
            <span className="text-[11px] text-slate-400">
              Instant demo with Apple iPhone 15 Pro &amp; Taj Mahal GPS tags
            </span>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {/* Image Preview */}
            <div className="space-y-3">
              <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-video flex items-center justify-center border border-slate-800 shadow-inner">
                {isDecodingHeic ? (
                  <div className="flex flex-col items-center gap-2 text-slate-300 text-xs">
                    <Loader2 className="w-7 h-7 text-emerald-400 animate-spin" />
                    <span>Decoding iPhone HEIC photo...</span>
                  </div>
                ) : (
                  <img
                    src={previewUrl || ''}
                    alt="Original Preview"
                    className="max-h-full max-w-full object-contain"
                  />
                )}
                <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-black/70 text-[10px] font-mono text-white">
                  {file.name} ({(file.size / 1024).toFixed(1)} KB)
                </span>
              </div>
              <div className="flex items-center justify-between">
                <button
                  onClick={() => {
                    if (previewUrl) URL.revokeObjectURL(previewUrl);
                    if (cleanUrl) URL.revokeObjectURL(cleanUrl);
                    setFile(null);
                    setPreviewUrl(null);
                    setDecodedBlob(null);
                    setCleanBlob(null);
                    setCleanUrl(null);
                    setExifInfo(null);
                  }}
                  className="text-xs font-semibold text-slate-500 hover:text-rose-600 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Choose Another Photo</span>
                </button>
                <button
                  type="button"
                  onClick={handleLoadDemoPhoto}
                  className="text-[11px] font-medium text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Sparkles className="w-3 h-3 text-amber-500" />
                  <span>Test Sample Photo</span>
                </button>
              </div>
            </div>

            {/* Detected Metadata Inspection Box */}
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    Detected Metadata Inspection
                  </h4>
                  {exifInfo?.hasExifData ? (
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center gap-1 border border-amber-500/30">
                      <AlertTriangle className="w-3 h-3" />
                      Tracking Tags Found
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center gap-1 border border-emerald-500/30">
                      <CheckCircle2 className="w-3 h-3" />
                      Clean / No Tags Found
                    </span>
                  )}
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                    <span className="flex items-center gap-1.5 text-slate-500">
                      <Smartphone className="w-3.5 h-3.5 text-brand-500" />
                      Camera / Phone Device:
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {exifInfo?.make || exifInfo?.model
                        ? `${exifInfo.make || ''} ${exifInfo.model || ''}`.trim()
                        : 'Hidden / Not Embedded'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                    <span className="flex items-center gap-1.5 text-slate-500">
                      <Calendar className="w-3.5 h-3.5 text-purple-500" />
                      Date &amp; Time Stamp:
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {exifInfo?.dateTime || 'Hidden / Clean'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                    <span className="flex items-center gap-1.5 text-slate-500">
                      <Camera className="w-3.5 h-3.5 text-indigo-500" />
                      Software / Editor:
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {exifInfo?.software || 'Standard Camera'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                    <span className="flex items-center gap-1.5 text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-rose-500" />
                      GPS Geolocation:
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 dark:text-white">
                        {exifInfo?.gpsLatitude !== undefined && exifInfo?.gpsLongitude !== undefined
                          ? `${exifInfo.gpsLatitude.toFixed(5)}, ${exifInfo.gpsLongitude.toFixed(5)}`
                          : 'Purged / Not Present'}
                      </span>
                      {exifInfo?.gpsLatitude !== undefined && exifInfo?.gpsLongitude !== undefined && (
                        <a
                          href={`https://www.google.com/maps?q=${exifInfo.gpsLatitude},${exifInfo.gpsLongitude}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-[10px] text-brand-600 dark:text-brand-400 hover:underline font-semibold bg-brand-500/10 px-2 py-0.5 rounded-md"
                          title="View exact photo location on Google Maps"
                        >
                          <span>View Map</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Helpful note if no tags were present in this specific file */}
                {!exifInfo?.hasExifData && (
                  <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-[11px] text-slate-600 dark:text-slate-400 space-y-1">
                    <div className="flex items-center gap-1 text-slate-700 dark:text-slate-300 font-semibold">
                      <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
                      <span>Why does this file have no metadata?</span>
                    </div>
                    <p className="leading-relaxed">
                      If this image was sent via <strong>WhatsApp, Telegram</strong>, or downloaded from <strong>Instagram</strong>, those platforms automatically strip all EXIF and GPS tags. Photos taken with your phone's native Camera app (with Location turned ON) embed full GPS and device tags.
                    </p>
                  </div>
                )}
              </div>

              {/* Format selection */}
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-600 dark:text-slate-400">Export Sanitized Format:</span>
                <div className="flex items-center gap-1.5">
                  {(['image/jpeg', 'image/png', 'image/webp'] as const).map((fmt) => (
                    <button
                      key={fmt}
                      onClick={() => setFormat(fmt)}
                      className={`px-2.5 py-1 rounded-lg border uppercase tracking-wider text-[11px] font-bold transition-colors cursor-pointer ${
                        format === fmt
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {fmt.replace('image/', '')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              {!cleanBlob ? (
                <button
                  onClick={handleStripMetadata}
                  disabled={isStripping || isDecodingHeic}
                  className="w-full py-3.5 px-6 rounded-2xl font-bold text-sm bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-500/25 disabled:opacity-50 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isStripping ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <ShieldCheck className="w-4 h-4" />
                  )}
                  <span>{isStripping ? 'Sanitizing Image...' : 'Strip All Metadata & GPS'}</span>
                </button>
              ) : (
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700/60 space-y-3 animate-in fade-in">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Photo 100% Sanitized &bull; Zero EXIF &bull; Zero GPS</span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    Ready for safe uploading to Reddit, Discord, Twitter, or public job boards without revealing where you live or your phone serial number.
                  </p>
                  <button
                    onClick={handleDownload}
                    className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Clean Sanitized Photo</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
