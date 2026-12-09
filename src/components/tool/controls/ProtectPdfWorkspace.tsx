import React, { useState } from 'react';
import {
  Lock,
  Eye,
  EyeOff,
  Sparkles,
  ShieldCheck,
  AlertCircle,
  Upload,
  FileText,
  X,
  Download,
  RefreshCw,
} from 'lucide-react';
import JSZip from 'jszip';
import { protectPdfFile } from '../../../services/pdfProcessor';
import { sanitizeFilename } from '../../../utils/fileHelpers';

interface ProtectPdfWorkspaceProps {
  onShowToast: (toast: { type: 'success' | 'error' | 'info'; message: string }) => void;
}

export const ProtectPdfWorkspace: React.FC<ProtectPdfWorkspaceProps> = ({ onShowToast }) => {
  const [files, setFiles] = useState<File[]>([]);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progressText, setProgressText] = useState('');
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [downloadName, setDownloadName] = useState<string>('');

  const handleFilesSelected = (selectedList: FileList | null) => {
    if (!selectedList) return;
    const pdfs = Array.from(selectedList).filter(
      (f) => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')
    );
    if (pdfs.length === 0) {
      onShowToast({ type: 'error', message: 'Please select valid PDF files.' });
      return;
    }
    setFiles((prev) => [...prev, ...pdfs]);
    setDownloadUrl(null);
    setError(null);
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setDownloadUrl(null);
  };

  const handleProtectAll = async (e: React.FormEvent) => {
    e.preventDefault();
    if (files.length === 0) {
      setError('Please add at least one PDF file.');
      return;
    }
    if (!password || password.length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setError(null);
    setIsProcessing(true);
    if (downloadUrl) URL.revokeObjectURL(downloadUrl);
    setDownloadUrl(null);

    try {
      if (files.length === 1) {
        setProgressText(`Protecting ${files[0].name}...`);
        const res = await protectPdfFile(files[0], { password });
        setDownloadUrl(res.downloadUrl);
        setDownloadName(res.filename);
        onShowToast({ type: 'success', message: 'PDF protected with password!' });
      } else {
        const zip = new JSZip();
        for (let i = 0; i < files.length; i++) {
          const f = files[i];
          setProgressText(`Protecting (${i + 1}/${files.length}): ${f.name}...`);
          const res = await protectPdfFile(f, { password });
          const base = f.name.replace(/\.pdf$/i, '');
          zip.file(sanitizeFilename(`${base}_protected.pdf`), res.blob);
        }
        setProgressText('Creating ZIP archive...');
        const zipBlob = await zip.generateAsync({ type: 'blob' });
        const url = URL.createObjectURL(zipBlob);
        setDownloadUrl(url);
        setDownloadName('protected_pdfs.zip');
        onShowToast({
          type: 'success',
          message: `${files.length} PDFs protected and bundled into ZIP!`,
        });
      }
    } catch (err: any) {
      const msg = err?.message || 'Failed to protect PDF files.';
      setError(msg);
      onShowToast({ type: 'error', message: msg });
    } finally {
      setIsProcessing(false);
      setProgressText('');
    }
  };

  return (
    <div className="p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-cardDark shadow-card space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 text-sm font-semibold text-slate-900 dark:text-white">
        <div className="flex items-center gap-2">
          <Lock className="w-4 h-4 text-emerald-600" />
          <span>Protect PDF with Password (Single or Multiple Files)</span>
        </div>
        <span className="text-xs font-normal text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5" />
          Batch Encryption
        </span>
      </div>

      {/* Multi-file Upload Dropzone */}
      <div className="relative border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-emerald-500 rounded-2xl p-6 text-center transition-colors">
        <input
          type="file"
          accept="application/pdf,.pdf"
          multiple
          onChange={(e) => {
            handleFilesSelected(e.target.files);
            e.target.value = '';
          }}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <div className="flex flex-col items-center gap-2 pointer-events-none">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <Upload className="w-6 h-6" />
          </div>
          <p className="text-sm font-bold text-slate-900 dark:text-white">
            {files.length === 0
              ? 'Select one or multiple PDF files'
              : 'Add more PDF files'}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Hold Ctrl / Shift to select multiple PDFs at once
          </p>
        </div>
      </div>

      {/* Selected Files List */}
      {files.length > 0 && (
        <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
          {files.map((f, idx) => (
            <div
              key={`${f.name}-${idx}`}
              className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <FileText className="w-4 h-4 text-rose-500 shrink-0" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                  {f.name}
                </span>
                <span className="text-[11px] text-slate-400 shrink-0">
                  ({(f.size / 1024).toFixed(1)} KB)
                </span>
              </div>
              <button
                type="button"
                onClick={() => removeFile(idx)}
                disabled={isProcessing}
                className="p-1 text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
                title="Remove file"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Password Form */}
      <form onSubmit={handleProtectAll} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Set Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Enter a secure password..."
                className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Confirm Password
            </label>
            <input
              type={showPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (error) setError(null);
              }}
              placeholder="Re-enter password..."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 text-xs font-medium">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={isProcessing || files.length === 0}
          className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-semibold text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-500/20 disabled:opacity-50 transition-all cursor-pointer"
        >
          {isProcessing ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>{progressText || 'Encrypting...'}</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>
                {files.length > 1
                  ? `Protect ${files.length} PDFs & Download ZIP`
                  : 'Protect PDF with Password'}
              </span>
            </>
          )}
        </button>
      </form>

      {/* Download Result */}
      {downloadUrl && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700/60 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
            Ready: {downloadName}
          </div>
          <a
            href={downloadUrl}
            download={downloadName}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Download</span>
          </a>
        </div>
      )}
    </div>
  );
};
