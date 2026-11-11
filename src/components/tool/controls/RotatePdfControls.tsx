import React, { useState, useEffect } from 'react';
import { RotateCw, RotateCcw, RefreshCw, Sparkles, HelpCircle, Loader2, CheckCircle2 } from 'lucide-react';
import { getPdfThumbnails } from '../../../services/pdfProcessor';

interface RotatePdfControlsProps {
  file?: File;
  onRotate: (options: { angle?: number; pageRotations?: Record<number, number> }) => void;
  isProcessing: boolean;
}

export const RotatePdfControls: React.FC<RotatePdfControlsProps> = ({
  file,
  onRotate,
  isProcessing,
}) => {
  const [thumbnails, setThumbnails] = useState<{ pageNumber: number; dataUrl: string }[]>([]);
  const [isLoadingThumbnails, setIsLoadingThumbnails] = useState(true);
  const [rotations, setRotations] = useState<Record<number, number>>({});
  const [globalAngle, setGlobalAngle] = useState<number>(0);

  useEffect(() => {
    let isMounted = true;
    if (file) {
      setIsLoadingThumbnails(true);
      getPdfThumbnails(file, 60).then((thumbs) => {
        if (isMounted) {
          setThumbnails(thumbs);
          setIsLoadingThumbnails(false);
        }
      });
    }
    return () => {
      isMounted = false;
    };
  }, [file]);

  const rotateSinglePage = (pageIndex: number) => {
    setRotations((prev) => {
      const current = prev[pageIndex] || 0;
      return {
        ...prev,
        [pageIndex]: (current + 90) % 360,
      };
    });
  };

  const rotateAllRight = () => {
    setGlobalAngle((prev) => (prev + 90) % 360);
    setRotations((prev) => {
      const next: Record<number, number> = {};
      thumbnails.forEach((_, idx) => {
        next[idx] = ((prev[idx] || 0) + 90) % 360;
      });
      return next;
    });
  };

  const rotateAllLeft = () => {
    setGlobalAngle((prev) => (prev + 270) % 360);
    setRotations((prev) => {
      const next: Record<number, number> = {};
      thumbnails.forEach((_, idx) => {
        next[idx] = ((prev[idx] || 0) + 270) % 360;
      });
      return next;
    });
  };

  const resetAll = () => {
    setRotations({});
    setGlobalAngle(0);
  };

  const countModifiedPages = Object.values(rotations).filter((deg) => deg % 360 !== 0).length;

  const handleSubmit = () => {
    // If individual rotations exist, pass pageRotations map
    if (countModifiedPages > 0) {
      onRotate({ pageRotations: rotations });
    } else {
      // Fallback: standard 90 deg clockwise
      onRotate({ angle: 90 });
    }
  };

  return (
    <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-subtle space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 text-sm font-semibold text-slate-900 dark:text-white">
        <div className="flex items-center gap-2">
          <RotateCw className="w-4 h-4 text-brand-500" />
          <span>Interactive Visual PDF Rotator</span>
        </div>
        <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
          Client-side • Real-time Preview
        </span>
      </div>

      {/* Global Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={rotateAllRight}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-800 dark:text-white transition-colors cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5 text-brand-500" />
            <span>Rotate All Right (+90°)</span>
          </button>

          <button
            type="button"
            onClick={rotateAllLeft}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600 text-slate-800 dark:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-brand-500" />
            <span>Rotate All Left (-90°)</span>
          </button>
        </div>

        {countModifiedPages > 0 && (
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Reset Rotations ({countModifiedPages})</span>
          </button>
        )}
      </div>

      {/* Visual Page Thumbnails Grid */}
      {isLoadingThumbnails ? (
        <div className="py-12 flex flex-col items-center justify-center gap-3 text-slate-500">
          <Loader2 className="w-6 h-6 animate-spin text-brand-500" />
          <p className="text-xs font-medium">Generating visual page thumbnails...</p>
        </div>
      ) : thumbnails.length > 0 ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Click any page card's rotate button to rotate only that page:</span>
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {thumbnails.length} Total Pages
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 max-h-[460px] overflow-y-auto p-2 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/40 dark:bg-slate-900/40">
            {thumbnails.map((thumb, idx) => {
              const currentDeg = rotations[idx] || 0;
              const isRotated = currentDeg % 360 !== 0;

              return (
                <div
                  key={thumb.pageNumber}
                  className={`group relative flex flex-col items-center p-2.5 rounded-xl border bg-white dark:bg-slate-800 transition-all shadow-sm ${
                    isRotated
                      ? 'border-brand-500 ring-2 ring-brand-500/20'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  {/* Page Number & Angle Badge */}
                  <div className="w-full flex items-center justify-between text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-2">
                    <span>Page {thumb.pageNumber}</span>
                    {isRotated && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-brand-100 dark:bg-brand-900/80 text-brand-700 dark:text-brand-300">
                        +{currentDeg}°
                      </span>
                    )}
                  </div>

                  {/* Thumbnail Preview with Real-time CSS Rotation */}
                  <div className="w-full h-32 flex items-center justify-center overflow-hidden bg-slate-100 dark:bg-slate-900/70 rounded-lg p-1">
                    <img
                      src={thumb.dataUrl}
                      alt={`Page ${thumb.pageNumber}`}
                      style={{
                        transform: `rotate(${currentDeg}deg)`,
                        transition: 'transform 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                      }}
                      className="max-h-full max-w-full object-contain shadow-sm rounded pointer-events-none"
                    />
                  </div>

                  {/* Individual Rotate Button */}
                  <button
                    type="button"
                    onClick={() => rotateSinglePage(idx)}
                    className="mt-2.5 w-full flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-brand-50 dark:bg-slate-700 dark:hover:bg-brand-950/60 text-slate-700 hover:text-brand-600 dark:text-slate-200 dark:hover:text-brand-300 border border-slate-200 dark:border-slate-600 hover:border-brand-300 transition-colors cursor-pointer"
                  >
                    <RotateCw className="w-3.5 h-3.5 text-brand-500" />
                    <span>Rotate +90°</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="text-center py-6 text-xs text-slate-500">
          Upload a PDF to view and rotate individual pages visually.
        </div>
      )}

      {/* Action Button */}
      <button
        type="button"
        onClick={handleSubmit}
        disabled={isProcessing}
        className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-semibold text-sm bg-brand-600 hover:bg-brand-700 text-white shadow-md shadow-brand-500/20 disabled:opacity-50 transition-all cursor-pointer"
      >
        <Sparkles className="w-4 h-4" />
        <span>
          {countModifiedPages > 0
            ? `Apply Rotation to ${countModifiedPages} Modified ${countModifiedPages === 1 ? 'Page' : 'Pages'} & Download`
            : `Rotate PDF (90° Clockwise) & Download`}
        </span>
      </button>
    </div>
  );
};
