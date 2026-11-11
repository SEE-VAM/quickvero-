import React, { useState, useEffect } from 'react';
import { Trash2, Sparkles, HelpCircle, AlertCircle, Loader2, X, CheckSquare, Square } from 'lucide-react';
import { getPdfThumbnails, getPdfPageCount } from '../../../services/pdfProcessor';

interface RemovePdfPagesControlsProps {
  file: File;
  onRemovePages: (options: { pagesToRemove: string }) => void;
  isProcessing: boolean;
}

// Convert Set of page numbers to readable string e.g. "1, 3, 5-7"
function setToRangeString(set: Set<number>): string {
  const sorted = Array.from(set).sort((a, b) => a - b);
  if (sorted.length === 0) return '';

  const ranges: string[] = [];
  let start = sorted[0];
  let end = sorted[0];

  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === end + 1) {
      end = sorted[i];
    } else {
      ranges.push(start === end ? `${start}` : `${start}-${end}`);
      start = sorted[i];
      end = sorted[i];
    }
  }
  ranges.push(start === end ? `${start}` : `${start}-${end}`);
  return ranges.join(', ');
}

// Parse string range into Set of numbers
function parseRangeToSet(rangeStr: string, totalPages: number): Set<number> {
  const result = new Set<number>();
  const parts = rangeStr.split(/[,;\s]+/);
  for (const part of parts) {
    if (!part) continue;
    if (part.includes('-')) {
      const [sStr, eStr] = part.split('-');
      const s = parseInt(sStr, 10);
      const e = parseInt(eStr, 10);
      if (!isNaN(s) && !isNaN(e)) {
        const from = Math.max(1, Math.min(s, e));
        const to = Math.min(totalPages, Math.max(s, e));
        for (let p = from; p <= to; p++) {
          result.add(p);
        }
      }
    } else {
      const p = parseInt(part, 10);
      if (!isNaN(p) && p >= 1 && p <= totalPages) {
        result.add(p);
      }
    }
  }
  return result;
}

export const RemovePdfPagesControls: React.FC<RemovePdfPagesControlsProps> = ({
  file,
  onRemovePages,
  isProcessing,
}) => {
  const [totalPages, setTotalPages] = useState<number | null>(null);
  const [thumbnails, setThumbnails] = useState<{ pageNumber: number; dataUrl: string }[]>([]);
  const [isLoadingThumbnails, setIsLoadingThumbnails] = useState(true);
  const [selectedPages, setSelectedPages] = useState<Set<number>>(new Set());
  const [rawInput, setRawInput] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    getPdfPageCount(file).then((count) => {
      if (isMounted) setTotalPages(count);
    });

    setIsLoadingThumbnails(true);
    getPdfThumbnails(file, 60).then((thumbs) => {
      if (isMounted) {
        setThumbnails(thumbs);
        setIsLoadingThumbnails(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [file]);

  const togglePageSelection = (pageNum: number) => {
    setSelectedPages((prev) => {
      const next = new Set(prev);
      if (next.has(pageNum)) {
        next.delete(pageNum);
      } else {
        next.add(pageNum);
      }
      setRawInput(setToRangeString(next));
      if (error) setError(null);
      return next;
    });
  };

  const handleInputChange = (val: string) => {
    setRawInput(val);
    if (totalPages) {
      const parsed = parseRangeToSet(val, totalPages);
      setSelectedPages(parsed);
    }
    if (error) setError(null);
  };

  const selectOddPages = () => {
    if (!totalPages) return;
    const next = new Set<number>();
    for (let p = 1; p <= totalPages; p += 2) {
      next.add(p);
    }
    setSelectedPages(next);
    setRawInput(setToRangeString(next));
    if (error) setError(null);
  };

  const selectEvenPages = () => {
    if (!totalPages) return;
    const next = new Set<number>();
    for (let p = 2; p <= totalPages; p += 2) {
      next.add(p);
    }
    setSelectedPages(next);
    setRawInput(setToRangeString(next));
    if (error) setError(null);
  };

  const clearSelection = () => {
    setSelectedPages(new Set());
    setRawInput('');
    if (error) setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedPages.size === 0) {
      setError('Please select at least one page to remove.');
      return;
    }
    if (totalPages && selectedPages.size >= totalPages) {
      setError('You cannot remove all pages. At least 1 page must remain in the PDF.');
      return;
    }
    setError(null);
    onRemovePages({ pagesToRemove: setToRangeString(selectedPages) });
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-subtle space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 text-sm font-semibold text-slate-900 dark:text-white">
        <div className="flex items-center gap-2">
          <Trash2 className="w-4 h-4 text-rose-500" />
          <span>Remove Pages from PDF</span>
        </div>
        {totalPages !== null && (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
            {totalPages} Total {totalPages === 1 ? 'Page' : 'Pages'}
          </span>
        )}
      </div>

      {/* Quick Selection Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 text-xs">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-semibold text-slate-700 dark:text-slate-300">Quick Select:</span>
          <button
            type="button"
            onClick={selectOddPages}
            className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 font-medium text-slate-700 dark:text-slate-200 transition-colors"
          >
            Odd Pages (1, 3, 5...)
          </button>
          <button
            type="button"
            onClick={selectEvenPages}
            className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 font-medium text-slate-700 dark:text-slate-200 transition-colors"
          >
            Even Pages (2, 4, 6...)
          </button>
        </div>

        {selectedPages.size > 0 && (
          <button
            type="button"
            onClick={clearSelection}
            className="px-2.5 py-1 text-rose-600 dark:text-rose-400 font-medium hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors"
          >
            Clear Selection ({selectedPages.size})
          </button>
        )}
      </div>

      {/* Visual Page Thumbnails Grid (Click-to-Delete) */}
      {isLoadingThumbnails ? (
        <div className="py-12 flex flex-col items-center justify-center gap-3 text-slate-500">
          <Loader2 className="w-6 h-6 animate-spin text-rose-500" />
          <p className="text-xs font-medium">Loading PDF pages for visual deletion...</p>
        </div>
      ) : thumbnails.length > 0 ? (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Click any page to mark it for deletion:</span>
            <span className="font-semibold text-rose-600 dark:text-rose-400">
              {selectedPages.size} marked to delete
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 max-h-[420px] overflow-y-auto p-2 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/40 dark:bg-slate-900/40">
            {thumbnails.map((thumb) => {
              const isMarked = selectedPages.has(thumb.pageNumber);

              return (
                <div
                  key={thumb.pageNumber}
                  onClick={() => togglePageSelection(thumb.pageNumber)}
                  className={`group relative flex flex-col items-center p-2.5 rounded-xl border cursor-pointer transition-all shadow-sm ${
                    isMarked
                      ? 'border-rose-500 bg-rose-50/70 dark:bg-rose-950/60 ring-2 ring-rose-500/30'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  {/* Top Bar */}
                  <div className="w-full flex items-center justify-between text-[11px] font-semibold mb-1.5">
                    <span className={isMarked ? 'text-rose-700 dark:text-rose-300' : 'text-slate-600 dark:text-slate-300'}>
                      Page {thumb.pageNumber}
                    </span>
                    {isMarked && (
                      <span className="px-1.5 py-0.2 rounded text-[10px] font-bold bg-rose-600 text-white">
                        Delete
                      </span>
                    )}
                  </div>

                  {/* Thumbnail Image with Red Overlay if Marked */}
                  <div className="relative w-full h-32 flex items-center justify-center overflow-hidden bg-slate-100 dark:bg-slate-900/70 rounded-lg p-1">
                    <img
                      src={thumb.dataUrl}
                      alt={`Page ${thumb.pageNumber}`}
                      className={`max-h-full max-w-full object-contain rounded transition-opacity ${
                        isMarked ? 'opacity-40 grayscale' : 'opacity-100'
                      }`}
                    />

                    {isMarked && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-rose-600/20 text-rose-600 dark:text-rose-400">
                        <Trash2 className="w-7 h-7 drop-shadow-md" />
                      </div>
                    )}
                  </div>

                  {/* Toggle Label */}
                  <div className="mt-2 text-[11px] font-medium text-center">
                    {isMarked ? (
                      <span className="text-rose-600 dark:text-rose-400 font-semibold">Click to Keep</span>
                    ) : (
                      <span className="text-slate-400 group-hover:text-rose-600 transition-colors">Click to Delete</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Manual Input (Synchronized with visual cards) */}
      <div className="space-y-2">
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
          Pages to Delete (or type custom ranges)
        </label>
        <input
          type="text"
          value={rawInput}
          onChange={(e) => handleInputChange(e.target.value)}
          placeholder="e.g. 1, 3, 5-7"
          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-rose-500"
        />
        <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
          <HelpCircle className="w-3.5 h-3.5 shrink-0" />
          <span>You can click the page cards above or type page numbers/ranges separated by commas.</span>
        </p>
      </div>

      {error && (
        <div className="flex items-center gap-1.5 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Action Button */}
      <button
        type="submit"
        disabled={isProcessing || selectedPages.size === 0}
        className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-semibold text-sm bg-rose-600 hover:bg-rose-700 text-white shadow-md shadow-rose-500/20 disabled:opacity-50 transition-all cursor-pointer"
      >
        <Sparkles className="w-4 h-4" />
        <span>
          {selectedPages.size > 0
            ? `Delete ${selectedPages.size} ${selectedPages.size === 1 ? 'Page' : 'Pages'} & Download PDF`
            : 'Select Pages to Remove'}
        </span>
      </button>
    </form>
  );
};
