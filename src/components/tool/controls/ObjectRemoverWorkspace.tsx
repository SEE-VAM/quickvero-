import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Eraser, Paintbrush, Undo2, Redo2, Trash2, Download, Sparkles, RefreshCw, Eye, Upload, CheckCircle2, Sliders, AlertCircle } from 'lucide-react';
import { sanitizeFilename } from '../../../utils/fileHelpers';

interface ObjectRemoverWorkspaceProps {
  onShowToast: (toast: { type: 'success' | 'error' | 'info'; message: string }) => void;
}

export const ObjectRemoverWorkspace: React.FC<ObjectRemoverWorkspaceProps> = ({ onShowToast }) => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null);
  const [brushSize, setBrushSize] = useState<number>(24);
  const [isErasingMask, setIsErasingMask] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [hasMask, setHasMask] = useState<boolean>(false);
  const [showOriginal, setShowOriginal] = useState<boolean>(false);
  const [undoStack, setUndoStack] = useState<ImageData[]>([]);
  const [redoStack, setRedoStack] = useState<ImageData[]>([]);

  // Canvas refs
  const containerRef = useRef<HTMLDivElement>(null);
  const imageCanvasRef = useRef<HTMLCanvasElement>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef<boolean>(false);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);

  // Clean object URL on unmount
  useEffect(() => {
    return () => {
      if (imageSrc) URL.revokeObjectURL(imageSrc);
    };
  }, [imageSrc]);

  // Load selected image
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const isHeic =
      file.name.toLowerCase().endsWith('.heic') ||
      file.name.toLowerCase().endsWith('.heif') ||
      file.type.includes('heic') ||
      file.type.includes('heif');

    if (!file.type.startsWith('image/') && !isHeic) {
      onShowToast({ type: 'error', message: 'Please select a valid image file (JPG, PNG, WebP, HEIC).' });
      return;
    }

    let targetBlob: Blob = file;
    if (isHeic) {
      try {
        const heic2anyModule = await import('heic2any');
        const heic2any = heic2anyModule.default || heic2anyModule;
        const result = await heic2any({ blob: file, toType: 'image/jpeg', quality: 0.95 });
        targetBlob = Array.isArray(result) ? result[0] : result;
      } catch (err: any) {
        console.error('HEIC decode error in object remover', err);
      }
    }

    const url = URL.createObjectURL(targetBlob);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      setImageFile(file);
      setImageSrc(url);
      setOriginalImage(img);
      setUndoStack([]);
      setRedoStack([]);
      setHasMask(false);
      setShowOriginal(false);
      onShowToast({ type: 'success', message: `Loaded: ${file.name}` });
    };
    img.src = url;
  };

  // Sync canvases when originalImage loads
  useEffect(() => {
    if (!originalImage || !imageCanvasRef.current || !maskCanvasRef.current) return;

    const imgCanvas = imageCanvasRef.current;
    const maskCanvas = maskCanvasRef.current;

    // Set internal resolution to match actual image dimensions
    imgCanvas.width = originalImage.naturalWidth;
    imgCanvas.height = originalImage.naturalHeight;
    maskCanvas.width = originalImage.naturalWidth;
    maskCanvas.height = originalImage.naturalHeight;

    const imgCtx = imgCanvas.getContext('2d');
    if (imgCtx) {
      imgCtx.drawImage(originalImage, 0, 0);
    }

    const maskCtx = maskCanvas.getContext('2d');
    if (maskCtx) {
      maskCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
    }
  }, [originalImage]);

  // Convert mouse/touch coordinates to canvas coordinates
  const getCanvasCoords = (e: React.MouseEvent | React.TouchEvent): { x: number; y: number } | null => {
    const canvas = maskCanvasRef.current;
    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  };

  // Save current mask state for Undo
  const saveMaskState = () => {
    const maskCanvas = maskCanvasRef.current;
    if (!maskCanvas) return;
    const ctx = maskCanvas.getContext('2d');
    if (!ctx) return;

    const state = ctx.getImageData(0, 0, maskCanvas.width, maskCanvas.height);
    setUndoStack((prev) => [...prev.slice(-15), state]); // keep max 15 states
    setRedoStack([]);
  };

  // Start Drawing Mask
  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    if (isProcessing) return;
    const coords = getCanvasCoords(e);
    if (!coords) return;

    saveMaskState();
    isDrawingRef.current = true;
    lastPosRef.current = coords;

    drawStroke(coords.x, coords.y, coords.x, coords.y);
  };

  // Continue Drawing Mask
  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawingRef.current || isProcessing) return;
    const coords = getCanvasCoords(e);
    if (!coords || !lastPosRef.current) return;

    drawStroke(lastPosRef.current.x, lastPosRef.current.y, coords.x, coords.y);
    lastPosRef.current = coords;
  };

  // End Drawing Mask
  const stopDrawing = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPosRef.current = null;
    checkIfMaskHasContent();
  };

  // Draw stroke helper
  const drawStroke = (x1: number, y1: number, x2: number, y2: number) => {
    const maskCanvas = maskCanvasRef.current;
    if (!maskCanvas) return;
    const ctx = maskCanvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = brushSize;

    if (isErasingMask) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
    } else {
      ctx.globalCompositeOperation = 'source-over';
      // Red translucent overlay
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.7)';
    }

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
    setHasMask(true);
  };

  // Check if mask has any pixels
  const checkIfMaskHasContent = () => {
    const maskCanvas = maskCanvasRef.current;
    if (!maskCanvas) return;
    const ctx = maskCanvas.getContext('2d');
    if (!ctx) return;

    const data = ctx.getImageData(0, 0, maskCanvas.width, maskCanvas.height).data;
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] > 20) {
        setHasMask(true);
        return;
      }
    }
    setHasMask(false);
  };

  // Undo mask stroke
  const handleUndo = () => {
    const maskCanvas = maskCanvasRef.current;
    if (!maskCanvas || undoStack.length === 0) return;
    const ctx = maskCanvas.getContext('2d');
    if (!ctx) return;

    const currentState = ctx.getImageData(0, 0, maskCanvas.width, maskCanvas.height);
    setRedoStack((prev) => [...prev, currentState]);

    const previousState = undoStack[undoStack.length - 1];
    setUndoStack((prev) => prev.slice(0, -1));
    ctx.putImageData(previousState, 0, 0);
    checkIfMaskHasContent();
  };

  // Redo mask stroke
  const handleRedo = () => {
    const maskCanvas = maskCanvasRef.current;
    if (!maskCanvas || redoStack.length === 0) return;
    const ctx = maskCanvas.getContext('2d');
    if (!ctx) return;

    const currentState = ctx.getImageData(0, 0, maskCanvas.width, maskCanvas.height);
    setUndoStack((prev) => [...prev, currentState]);

    const nextState = redoStack[redoStack.length - 1];
    setRedoStack((prev) => prev.slice(0, -1));
    ctx.putImageData(nextState, 0, 0);
    checkIfMaskHasContent();
  };

  // Clear mask
  const handleClearMask = () => {
    const maskCanvas = maskCanvasRef.current;
    if (!maskCanvas) return;
    const ctx = maskCanvas.getContext('2d');
    if (!ctx) return;

    saveMaskState();
    ctx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
    setHasMask(false);
    onShowToast({ type: 'info', message: 'Mask cleared.' });
  };

  // Fast Inpainting Algorithm (Navier-Stokes / Fast Marching Diffusion Approximation)
  const runInpainting = async () => {
    if (!hasMask || !imageCanvasRef.current || !maskCanvasRef.current) {
      onShowToast({ type: 'error', message: 'Please paint over the object or date stamp first!' });
      return;
    }

    setIsProcessing(true);

    // Yield control to UI thread so loading state displays
    await new Promise((resolve) => setTimeout(resolve, 50));

    try {
      const imgCanvas = imageCanvasRef.current;
      const maskCanvas = maskCanvasRef.current;
      const imgCtx = imgCanvas.getContext('2d');
      const maskCtx = maskCanvas.getContext('2d');

      if (!imgCtx || !maskCtx) throw new Error('Canvas context unavailable');

      const width = imgCanvas.width;
      const height = imgCanvas.height;

      const imgData = imgCtx.getImageData(0, 0, width, height);
      const maskData = maskCtx.getImageData(0, 0, width, height);

      const pixels = imgData.data;
      const mask = maskData.data;

      // Create a 1D boolean array for mask: true if marked for removal
      const isMasked = new Uint8Array(width * height);
      let maskedCount = 0;

      for (let i = 0; i < isMasked.length; i++) {
        // Check alpha channel of mask
        if (mask[i * 4 + 3] > 20) {
          isMasked[i] = 1;
          maskedCount++;
        }
      }

      if (maskedCount === 0) {
        setIsProcessing(false);
        onShowToast({ type: 'error', message: 'No masked pixels detected.' });
        return;
      }

      // Step 1: Dilate mask by 2 pixels to cleanly capture anti-aliased edges and text borders
      const dilatedMask = new Uint8Array(width * height);
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const idx = y * width + x;
          if (isMasked[idx]) {
            dilatedMask[idx] = 1;
            // Dilate 3x3 neighbors
            for (let dy = -2; dy <= 2; dy++) {
              for (let dx = -2; dx <= 2; dx++) {
                const nx = x + dx;
                const ny = y + dy;
                if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
                  dilatedMask[ny * width + nx] = 1;
                }
              }
            }
          }
        }
      }

      // Step 2: Inpainting by Multi-Pass Fast Iterative Neighbor Diffusion
      // We fill masked pixels iteratively starting from outer boundary towards interior
      const filled = new Uint8Array(dilatedMask);
      const maxPasses = 12;

      for (let pass = 0; pass < maxPasses; pass++) {
        let changed = false;

        for (let y = 0; y < height; y++) {
          for (let x = 0; x < width; x++) {
            const idx = y * width + x;
            if (filled[idx] === 1) {
              // Look at 8-neighborhood for known/unmasked pixels
              let totalWeight = 0;
              let rSum = 0;
              let gSum = 0;
              let bSum = 0;

              // Radius 2-3 neighborhood sample
              const radius = 3;
              for (let dy = -radius; dy <= radius; dy++) {
                const ny = y + dy;
                if (ny < 0 || ny >= height) continue;

                for (let dx = -radius; dx <= radius; dx++) {
                  if (dx === 0 && dy === 0) continue;
                  const nx = x + dx;
                  if (nx < 0 || nx >= width) continue;

                  const nIdx = ny * width + nx;
                  // Only use unmasked or already resolved pixels
                  if (filled[nIdx] === 0) {
                    const distSq = dx * dx + dy * dy;
                    const weight = 1 / (distSq + 0.1);

                    const pOffset = nIdx * 4;
                    rSum += pixels[pOffset] * weight;
                    gSum += pixels[pOffset + 1] * weight;
                    bSum += pixels[pOffset + 2] * weight;
                    totalWeight += weight;
                  }
                }
              }

              if (totalWeight > 0) {
                const pOffset = idx * 4;
                pixels[pOffset] = Math.round(rSum / totalWeight);
                pixels[pOffset + 1] = Math.round(gSum / totalWeight);
                pixels[pOffset + 2] = Math.round(bSum / totalWeight);
                pixels[pOffset + 3] = 255;
                // Mark as filled in this layer
                filled[idx] = 2; // temporary marker
                changed = true;
              }
            }
          }
        }

        // Commit filled pixels
        for (let i = 0; i < filled.length; i++) {
          if (filled[i] === 2) filled[i] = 0;
        }

        if (!changed) break;
      }

      // Step 3: Gentle local box/Gaussian blend over masked region to soften seam lines
      for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
          const idx = y * width + x;
          if (dilatedMask[idx] === 1) {
            let rTotal = 0;
            let gTotal = 0;
            let bTotal = 0;
            let count = 0;

            for (let dy = -1; dy <= 1; dy++) {
              for (let dx = -1; dx <= 1; dx++) {
                const pOff = ((y + dy) * width + (x + dx)) * 4;
                rTotal += pixels[pOff];
                gTotal += pixels[pOff + 1];
                bTotal += pixels[pOff + 2];
                count++;
              }
            }

            const pOffset = idx * 4;
            // 70% original inpaint + 30% smoothed neighbor average
            pixels[pOffset] = Math.round(pixels[pOffset] * 0.7 + (rTotal / count) * 0.3);
            pixels[pOffset + 1] = Math.round(pixels[pOffset + 1] * 0.7 + (gTotal / count) * 0.3);
            pixels[pOffset + 2] = Math.round(pixels[pOffset + 2] * 0.7 + (bTotal / count) * 0.3);
          }
        }
      }

      // Put cleaned image back on canvas
      imgCtx.putImageData(imgData, 0, 0);

      // Clear mask canvas so user sees the clean result
      maskCtx.clearRect(0, 0, width, height);
      setHasMask(false);
      setUndoStack([]);
      setRedoStack([]);

      onShowToast({
        type: 'success',
        message: 'Object / Date stamp cleanly erased! You can paint again or download.',
      });
    } catch (err: any) {
      console.error(err);
      onShowToast({ type: 'error', message: 'Failed to process inpainting: ' + (err?.message || 'Unknown error') });
    } finally {
      setIsProcessing(false);
    }
  };

  // Download cleaned image
  const handleDownload = () => {
    const canvas = imageCanvasRef.current;
    if (!canvas || !imageFile) return;

    try {
      const mimeType = imageFile.type === 'image/png' ? 'image/png' : 'image/jpeg';
      const ext = imageFile.type === 'image/png' ? 'png' : 'jpg';

      canvas.toBlob(
        (blob) => {
          if (!blob) return;
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          const base = imageFile.name.replace(/\.[^/.]+$/, '');
          link.download = `${sanitizeFilename(base)}_cleaned.${ext}`;
          link.href = url;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
          onShowToast({ type: 'success', message: 'Cleaned photo downloaded successfully!' });
        },
        mimeType,
        0.95
      );
    } catch (e: any) {
      onShowToast({ type: 'error', message: 'Download failed: ' + e.message });
    }
  };

  // Reset to original image
  const handleResetToOriginal = () => {
    if (!originalImage || !imageCanvasRef.current || !maskCanvasRef.current) return;
    const imgCanvas = imageCanvasRef.current;
    const maskCanvas = maskCanvasRef.current;

    const imgCtx = imgCanvas.getContext('2d');
    if (imgCtx) {
      imgCtx.drawImage(originalImage, 0, 0);
    }

    const maskCtx = maskCanvas.getContext('2d');
    if (maskCtx) {
      maskCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
    }

    setHasMask(false);
    setUndoStack([]);
    setRedoStack([]);
    onShowToast({ type: 'info', message: 'Restored original image.' });
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-5xl mx-auto">
      {/* Upload Screen */}
      {!imageSrc ? (
        <div className="relative border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-400 rounded-2xl p-8 sm:p-14 text-center bg-white dark:bg-slate-900 shadow-sm transition-all group">
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/bmp"
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div className="flex flex-col items-center justify-center pointer-events-none">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-inner">
              <Paintbrush className="w-8 h-8 sm:w-10 sm:h-10" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">
              Drop photo to remove date stamps or unwanted objects
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-lg mb-6 leading-relaxed">
              Brush over orange camera date stamps, unwanted tourists, small power lines, or text watermarks. Runs 100% locally in your browser with zero server uploads!
            </p>
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl shadow-md transition-all">
              <Upload className="w-4 h-4" />
              <span>Select Photo</span>
            </div>
            <span className="text-xs text-slate-400 dark:text-slate-500 mt-4">
              Supports JPG, PNG, WebP up to 30MB • Client-side privacy
            </span>
          </div>
        </div>
      ) : (
        /* Interactive Brush & Inpainting Workspace */
        <div className="flex flex-col gap-4">
          {/* Top Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 sm:p-4 shadow-sm">
            {/* Tool Modes & Brush Size */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Brush Mode */}
              <button
                type="button"
                onClick={() => setIsErasingMask(false)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  !isErasingMask
                    ? 'bg-red-500 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
                title="Paint over the object you want to erase"
              >
                <Paintbrush className="w-4 h-4" />
                <span>Brush</span>
              </button>

              {/* Eraser Mode */}
              <button
                type="button"
                onClick={() => setIsErasingMask(true)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  isErasingMask
                    ? 'bg-slate-700 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
                title="Erase mask to unselect areas"
              >
                <Eraser className="w-4 h-4" />
                <span>Eraser</span>
              </button>

              {/* Brush Size Slider */}
              <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-700">
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Size:</span>
                <input
                  type="range"
                  min="6"
                  max="70"
                  value={brushSize}
                  onChange={(e) => setBrushSize(Number(e.target.value))}
                  className="w-20 sm:w-28 accent-indigo-600 cursor-pointer"
                />
                <span className="text-xs font-mono text-slate-700 dark:text-slate-300 min-w-[28px]">
                  {brushSize}px
                </span>
              </div>
            </div>

            {/* Undo / Redo / Clear */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={handleUndo}
                disabled={undoStack.length === 0 || isProcessing}
                className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                title="Undo mask stroke"
              >
                <Undo2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleRedo}
                disabled={redoStack.length === 0 || isProcessing}
                className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                title="Redo mask stroke"
              >
                <Redo2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleClearMask}
                disabled={!hasMask || isProcessing}
                className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-red-950 text-slate-700 dark:text-slate-300 hover:text-red-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                title="Clear entire mask"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              {/* Show Original Toggle */}
              <button
                type="button"
                onMouseDown={() => setShowOriginal(true)}
                onMouseUp={() => setShowOriginal(false)}
                onTouchStart={() => setShowOriginal(true)}
                onTouchEnd={() => setShowOriginal(false)}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 transition-all select-none"
                title="Hold to preview original photo"
              >
                <Eye className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Hold Original</span>
              </button>
            </div>
          </div>

          {/* Canvas Viewport */}
          <div
            ref={containerRef}
            className="relative w-full min-h-[360px] sm:min-h-[480px] max-h-[70vh] bg-slate-950/90 rounded-2xl overflow-hidden flex items-center justify-center p-2 border border-slate-200 dark:border-slate-800 shadow-inner select-none"
          >
            {/* Guide hint */}
            <div className="absolute top-3 left-3 z-20 pointer-events-none bg-slate-900/80 backdrop-blur-sm px-3 py-1.5 rounded-lg text-xs text-white border border-slate-700/60 shadow flex items-center gap-1.5">
              <Paintbrush className="w-3.5 h-3.5 text-red-400" />
              <span>Paint over the date stamp, text, or object</span>
            </div>

            {/* Original image preview overlay (Hold to view) */}
            {showOriginal && originalImage && (
              <img
                src={originalImage.src}
                alt="Original"
                className="absolute inset-0 z-30 max-h-full max-w-full m-auto object-contain pointer-events-none ring-2 ring-indigo-500"
              />
            )}

            {/* Base Image Canvas */}
            <canvas
              ref={imageCanvasRef}
              className="max-h-full max-w-full object-contain pointer-events-none rounded shadow"
            />

            {/* Interactive Mask Canvas Overlay */}
            <canvas
              ref={maskCanvasRef}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
              className={`absolute max-h-full max-w-full object-contain cursor-crosshair touch-none ${
                showOriginal ? 'opacity-0' : 'opacity-100'
              }`}
            />

            {/* Processing Spinner Overlay */}
            {isProcessing && (
              <div className="absolute inset-0 z-40 bg-slate-950/70 backdrop-blur-sm flex flex-col items-center justify-center text-white gap-3 animate-fade-in">
                <RefreshCw className="w-10 h-10 text-indigo-400 animate-spin" />
                <p className="text-sm font-semibold tracking-wide">
                  Erasing object & blending pixels...
                </p>
                <span className="text-xs text-slate-400">Processing locally in browser</span>
              </div>
            )}
          </div>

          {/* Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetToOriginal}
                disabled={isProcessing}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset Original</span>
              </button>
              <label className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-all">
                <Upload className="w-3.5 h-3.5" />
                <span>New Photo</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/bmp"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>

            <div className="flex items-center gap-3">
              {/* Erase / Inpaint Button */}
              <button
                type="button"
                onClick={runInpainting}
                disabled={!hasMask || isProcessing}
                className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white font-medium rounded-xl shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>Erase Selected Object</span>
              </button>

              {/* Download Clean Image */}
              <button
                type="button"
                onClick={handleDownload}
                disabled={isProcessing}
                className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl shadow-md transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download Cleaned</span>
              </button>
            </div>
          </div>

          {/* Privacy & Safety Note */}
          <div className="flex items-start gap-3 p-3.5 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 rounded-xl text-emerald-800 dark:text-emerald-300 text-xs leading-relaxed">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold">100% Client-Side Privacy:</span> All image editing and object removal happen locally on your device using Canvas inpainting. No images or photos are ever uploaded to any server or cloud storage.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
