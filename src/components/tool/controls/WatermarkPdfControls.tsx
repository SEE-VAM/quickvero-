import React, { useState, useRef } from 'react';
import { Stamp, Sparkles, Image as ImageIcon, Type, Upload, CheckCircle2, X } from 'lucide-react';

interface WatermarkPdfControlsProps {
  onWatermark: (options: {
    type?: 'text' | 'image';
    text?: string;
    imageFile?: File;
    fontSize?: number;
    opacity?: number;
    rotation?: number;
    color?: string;
    skipFirstPage?: boolean;
    position?: 'center' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  }) => void;
  isProcessing: boolean;
}

export const WatermarkPdfControls: React.FC<WatermarkPdfControlsProps> = ({
  onWatermark,
  isProcessing,
}) => {
  const [type, setType] = useState<'text' | 'image'>('text');
  const [text, setText] = useState('CONFIDENTIAL');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const [fontSize, setFontSize] = useState<number>(44);
  const [opacity, setOpacity] = useState<number>(35);
  const [rotation, setRotation] = useState<number>(45);
  const [color, setColor] = useState('#ef4444');
  const [skipFirstPage, setSkipFirstPage] = useState(false);
  const [position, setPosition] = useState<'center' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'>('center');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const textPresets = ['CONFIDENTIAL', 'SAMPLE', 'DO NOT COPY', 'DRAFT', 'APPROVED', 'VERIFIED'];

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const url = URL.createObjectURL(file);
      setImagePreview(url);
    }
  };

  const removeLogo = () => {
    setImageFile(null);
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (type === 'text' && !text.trim()) return;
    if (type === 'image' && !imageFile) return;

    onWatermark({
      type,
      text: text.trim(),
      imageFile: imageFile || undefined,
      fontSize,
      opacity: opacity / 100,
      rotation,
      color,
      skipFirstPage,
      position,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-subtle space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 text-sm font-semibold text-slate-900 dark:text-white">
        <div className="flex items-center gap-2">
          <Stamp className="w-4 h-4 text-violet-500" />
          <span>Add Watermark to PDF</span>
        </div>
        <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
          Text & Logo Watermarks
        </span>
      </div>

      {/* Mode Tabs: Text vs Logo */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => {
            setType('text');
            setRotation(45);
          }}
          className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
            type === 'text'
              ? 'border-violet-600 bg-violet-50 dark:bg-violet-950/50 text-violet-700 dark:text-violet-300 ring-2 ring-violet-500/20'
              : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <Type className="w-4 h-4 text-violet-500" />
          <span>Text Watermark</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setType('image');
            setRotation(0);
          }}
          className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
            type === 'image'
              ? 'border-violet-600 bg-violet-50 dark:bg-violet-950/50 text-violet-700 dark:text-violet-300 ring-2 ring-violet-500/20'
              : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <ImageIcon className="w-4 h-4 text-violet-500" />
          <span>Logo / Image Stamp</span>
        </button>
      </div>

      {/* Main Settings */}
      {type === 'text' ? (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Watermark Text
            </label>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="e.g. CONFIDENTIAL, DRAFT, SAMPLE"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
            <div className="flex flex-wrap gap-1.5 mt-2">
              {textPresets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setText(preset)}
                  className="py-1 px-2.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Rotation Angle
              </label>
              <select
                value={rotation}
                onChange={(e) => setRotation(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white"
              >
                <option value={45}>45° Diagonal (Standard)</option>
                <option value={0}>0° Horizontal</option>
                <option value={90}>90° Vertical</option>
                <option value={-45}>-45° Inverted</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Stamp Color
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="w-9 h-9 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer bg-white"
                />
                <span className="text-xs font-mono text-slate-600 dark:text-slate-400">{color}</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Image / Logo Upload Section */
        <div className="space-y-4">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleLogoUpload}
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
          />

          {!imagePreview ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="p-6 rounded-xl border-2 border-dashed border-violet-300 dark:border-violet-700/60 bg-violet-50/40 dark:bg-violet-950/20 hover:bg-violet-50 dark:hover:bg-violet-950/40 text-center cursor-pointer transition-colors"
            >
              <Upload className="w-7 h-7 mx-auto text-violet-500 mb-2" />
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                Upload Logo / Watermark Image
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                PNG with transparent background recommended (or JPG)
              </p>
            </div>
          ) : (
            <div className="flex items-center justify-between p-3.5 rounded-xl border border-violet-200 dark:border-violet-800 bg-violet-50/50 dark:bg-violet-950/30">
              <div className="flex items-center gap-3">
                <img
                  src={imagePreview}
                  alt="Logo preview"
                  className="w-12 h-12 object-contain bg-white dark:bg-slate-800 rounded-lg p-1 border border-slate-200 dark:border-slate-700"
                />
                <div className="text-xs">
                  <p className="font-semibold text-slate-900 dark:text-white truncate max-w-[200px]">
                    {imageFile?.name}
                  </p>
                  <p className="text-slate-500">Logo loaded successfully</p>
                </div>
              </div>
              <button
                type="button"
                onClick={removeLogo}
                className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Position Selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              Logo Position
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 text-xs">
              {[
                { id: 'center', label: 'Center' },
                { id: 'top-left', label: 'Top Left' },
                { id: 'top-right', label: 'Top Right' },
                { id: 'bottom-left', label: 'Bottom Left' },
                { id: 'bottom-right', label: 'Bottom Right' },
              ].map((pos) => (
                <button
                  key={pos.id}
                  type="button"
                  onClick={() => setPosition(pos.id as any)}
                  className={`py-2 px-2.5 rounded-xl border font-medium text-center transition-all cursor-pointer ${
                    position === pos.id
                      ? 'border-violet-600 bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {pos.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Shared Sliders: Opacity */}
      <div>
        <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
          <span>Watermark Opacity</span>
          <span>{opacity}%</span>
        </div>
        <input
          type="range"
          min="10"
          max="85"
          value={opacity}
          onChange={(e) => setOpacity(Number(e.target.value))}
          className="w-full accent-violet-600 cursor-pointer"
        />
      </div>

      {/* Skip Cover Page Checkbox (iLovePDF Style) */}
      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-slate-900 dark:text-white">
            Skip Cover Page (First Page)
          </p>
          <p className="text-[11px] text-slate-500">
            Do not put watermark on page 1 (ideal for covers, title pages).
          </p>
        </div>
        <input
          type="checkbox"
          checked={skipFirstPage}
          onChange={(e) => setSkipFirstPage(e.target.checked)}
          className="w-4 h-4 text-violet-600 rounded cursor-pointer accent-violet-600"
        />
      </div>

      {/* Action Button */}
      <button
        type="submit"
        disabled={isProcessing || (type === 'text' ? !text.trim() : !imageFile)}
        className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-semibold text-sm bg-violet-600 hover:bg-violet-700 text-white shadow-md shadow-violet-500/20 disabled:opacity-50 transition-all cursor-pointer"
      >
        <Sparkles className="w-4 h-4" />
        <span>
          {type === 'image'
            ? 'Apply Logo Watermark & Download'
            : 'Apply Text Watermark & Download'}
        </span>
      </button>
    </form>
  );
};
