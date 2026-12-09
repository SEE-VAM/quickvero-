import React, { useState, useEffect } from 'react';
import { ToolDefinition, ProcessResult, ProcessingStatus } from '../types/tool';
import { ToolHeader } from '../components/tool/ToolHeader';
import { UploadArea } from '../components/tool/UploadArea';
import { FilePreview } from '../components/tool/FilePreview';
import { ProgressBar } from '../components/tool/ProgressBar';
import { ResultArea } from '../components/tool/ResultArea';
import { ToolContent } from '../components/tool/ToolContent';
import { ImageCompressorControls } from '../components/tool/controls/ImageCompressorControls';
import { ImageResizerControls } from '../components/tool/controls/ImageResizerControls';
import { FormatConverterControls } from '../components/tool/controls/FormatConverterControls';
import { PdfControls } from '../components/tool/controls/PdfControls';
import { WordToPdfControls } from '../components/tool/controls/WordToPdfControls';
import { ExcelToPdfControls } from '../components/tool/controls/ExcelToPdfControls';
import { PdfToWordControls } from '../components/tool/controls/PdfToWordControls';
import { PdfToExcelControls } from '../components/tool/controls/PdfToExcelControls';
import { MergePdfWorkspace } from '../components/tool/controls/MergePdfWorkspace';
import { JpgToPdfWorkspace } from '../components/tool/controls/JpgToPdfWorkspace';
import { PdfCompressorControls } from '../components/tool/controls/PdfCompressorControls';
import { SplitPdfControls } from '../components/tool/controls/SplitPdfControls';
import { PdfToJpgControls } from '../components/tool/controls/PdfToJpgControls';
import { RotatePdfControls } from '../components/tool/controls/RotatePdfControls';
import { ProtectPdfControls } from '../components/tool/controls/ProtectPdfControls';
import { ProtectPdfWorkspace } from '../components/tool/controls/ProtectPdfWorkspace';
import { UnlockPdfControls } from '../components/tool/controls/UnlockPdfControls';
import { WatermarkPdfControls } from '../components/tool/controls/WatermarkPdfControls';
import { PageNumbersPdfControls } from '../components/tool/controls/PageNumbersPdfControls';
import { RemovePdfPagesControls } from '../components/tool/controls/RemovePdfPagesControls';
import { PdfEditorWorkspace } from '../components/tool/controls/PdfEditorWorkspace';
import { Mp4ToMp3Controls } from '../components/tool/controls/Mp4ToMp3Controls';
import { AudioCompressorControls } from '../components/tool/controls/AudioCompressorControls';
import { AudioConverterControls } from '../components/tool/controls/AudioConverterControls';
import { VideoTrimmerWorkspace } from '../components/tool/controls/VideoTrimmerWorkspace';
import { VideoToShortsWorkspace } from '../components/tool/controls/VideoToShortsWorkspace';
import { ExifRemoverWorkspace } from '../components/tool/controls/ExifRemoverWorkspace';
import { ObjectRemoverWorkspace } from '../components/tool/controls/ObjectRemoverWorkspace';
import { HashToolWorkspace } from '../components/tool/controls/HashToolWorkspace';
import { Base64ToolWorkspace } from '../components/tool/controls/Base64ToolWorkspace';
import { CalculatorWorkspace } from '../components/tool/controls/CalculatorWorkspace';
import { QrMenuWorkspace } from '../components/tool/controls/QrMenuWorkspace';
import { ZipCreatorControls } from '../components/tool/controls/ZipCreatorControls';
import { AdBanner } from '../components/common/AdBanner';
import { updatePageMeta, generateToolStructuredData, getBaseUrl } from '../utils/seoHelpers';
import { toolService } from '../services/toolService';
import { analytics } from '../services/analytics';
import { ToastMessage } from '../components/common/Toast';

interface ToolDetailPageProps {
  tool: ToolDefinition;
  onNavigate: (path: string) => void;
  onAddRecentTool: (id: string) => void;
  onShowToast: (toast: Omit<ToastMessage, 'id'>) => void;
}

export const ToolDetailPage: React.FC<ToolDetailPageProps> = ({
  tool,
  onNavigate,
  onAddRecentTool,
  onShowToast,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | undefined>(undefined);
  const [status, setStatus] = useState<ProcessingStatus>('idle');
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<ProcessResult | null>(null);

  // Specific state for image tools
  const [compressQuality, setCompressQuality] = useState(80);
  const [compressFormat, setCompressFormat] = useState('original');
  const [imageDimensions, setImageDimensions] = useState<{ width: number; height: number }>({ width: 0, height: 0 });

  useEffect(() => {
    // Record recently visited
    onAddRecentTool(tool.id);

    // Dynamic SEO
    const schema = generateToolStructuredData(tool);
    updatePageMeta({
      title: tool.seoTitle,
      description: tool.seoDescription,
      canonicalUrl: `${getBaseUrl()}${tool.route}`,
      keywords: tool.keywords,
      structuredData: schema,
    });

    analytics.trackPageView(tool.route, tool.name);

    if (tool.id === 'compress-signature-to-10kb') setCompressQuality(25);
    else if (tool.id === 'compress-image-to-20kb') setCompressQuality(35);
    else if (tool.id === 'compress-image-to-50kb') setCompressQuality(55);
    else if (tool.id === 'compress-image-to-100kb') setCompressQuality(75);
    else setCompressQuality(80);

    // Reset workspace state on tool change
    handleReset();
  }, [tool.id]);

  // Load preview URL and image dimensions when file is selected
  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setStatus('ready');

    if (file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);

      const img = new Image();
      img.onload = () => {
        setImageDimensions({ width: img.naturalWidth, height: img.naturalHeight });
      };
      img.src = url;
    }
  };

  const handleReset = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPreviewUrl(undefined);
    setStatus('idle');
    setProgress(0);
    setResult(null);
  };

  // Execution dispatch
  const executeProcessing = async (options: Record<string, any> = {}) => {
    if (!selectedFile) return;

    setStatus('processing');
    setProgress(10);

    try {
      const startTime = Date.now();
      const res = await toolService.processTool(
        tool,
        selectedFile,
        options,
        (p) => setProgress(p)
      );

      setResult(res);
      setStatus('success');
      onShowToast({
        type: 'success',
        message: `${tool.name}: Your file is ready for download!`,
      });

      analytics.trackEvent({
        name: 'tool_used',
        properties: {
          toolId: tool.id,
          toolName: tool.name,
          fileSize: selectedFile.size,
          durationMs: Date.now() - startTime,
          success: true,
        },
      });
    } catch (err: any) {
      setStatus('ready');
      onShowToast({
        type: 'error',
        message: err.message || 'Something went wrong while processing your file.',
      });
      analytics.trackEvent({
        name: 'tool_used',
        properties: {
          toolId: tool.id,
          toolName: tool.name,
          success: false,
        },
      });
    }
  };

  // Check if standalone utility tool (Hash, Base64, Calculator, Video Downloader)
  const isHashTool = tool.id === 'hash-generator';
  const isBase64Tool = tool.id === 'base64-encoder-decoder';
  const isCalculatorTool = tool.id === 'file-size-calculator';
  const isVideoTrimmer = tool.id === 'video-trimmer';
  const isVideoToShorts = tool.id === 'video-to-shorts-splitter';
  const isMergePdf = tool.id === 'merge-pdf';
  const isPdfEditor = tool.id === 'pdf-editor';
  const isJpgToPdf = tool.id === 'jpg-to-pdf';
  const isQrMenuMaker = tool.id === 'qr-menu-maker';
  const isExifRemover = tool.id === 'exif-metadata-remover';
  const isObjectRemover = tool.id === 'object-remover';
  const isProtectPdf = tool.id === 'protect-pdf';
  const isStandaloneUtility = isHashTool || isBase64Tool || isCalculatorTool || isVideoTrimmer || isVideoToShorts || isMergePdf || isPdfEditor || isJpgToPdf || isQrMenuMaker || isExifRemover || isObjectRemover || isProtectPdf;

  return (
    <div className="py-8 sm:py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tool Header */}
        <ToolHeader
          tool={tool}
          onNavigate={onNavigate}
        />

        {/* Interactive Workspace (Protected from Auto Ads injection via google-anno-skip) */}
        <div className="space-y-6 google-anno-skip">
          {isHashTool && <HashToolWorkspace />}
          {isBase64Tool && <Base64ToolWorkspace />}
          {isCalculatorTool && <CalculatorWorkspace />}
          {isVideoTrimmer && <VideoTrimmerWorkspace onShowToast={onShowToast} />}
          {isVideoToShorts && <VideoToShortsWorkspace onShowToast={onShowToast} />}
          {isMergePdf && <MergePdfWorkspace onShowToast={onShowToast} />}
          {isPdfEditor && <PdfEditorWorkspace onShowToast={onShowToast} />}
          {isJpgToPdf && <JpgToPdfWorkspace onShowToast={onShowToast} />}
          {isQrMenuMaker && <QrMenuWorkspace onShowToast={onShowToast} />}
          {isExifRemover && <ExifRemoverWorkspace onShowToast={onShowToast} />}
          {isObjectRemover && <ObjectRemoverWorkspace onShowToast={onShowToast} />}
          {isProtectPdf && <ProtectPdfWorkspace onShowToast={onShowToast} />}


          {!isStandaloneUtility && (
            <>
              {/* Upload Dropzone */}
              {status === 'idle' && (
                <UploadArea
                  supportedFormats={tool.supportedFormats}
                  maxFileSizeMB={tool.maxFileSizeMB}
                  onFileSelect={handleFileSelect}
                  onError={(msg) => onShowToast({ type: 'error', message: msg })}
                />
              )}

              {/* Ready State: File Details + Settings */}
              {status === 'ready' && selectedFile && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <FilePreview
                    file={selectedFile}
                    previewUrl={previewUrl}
                    onRemove={handleReset}
                  />

                  {/* Tool Controls */}
                  {(tool.id === 'image-compressor' ||
                    tool.id === 'compress-signature-to-10kb' ||
                    tool.id === 'compress-image-to-20kb' ||
                    tool.id === 'compress-image-to-50kb' ||
                    tool.id === 'compress-image-to-100kb') && (
                    <ImageCompressorControls
                      quality={compressQuality}
                      setQuality={setCompressQuality}
                      format={compressFormat}
                      setFormat={setCompressFormat}
                      onCompress={() =>
                        executeProcessing({ quality: compressQuality, format: compressFormat })
                      }
                      isProcessing={false}
                    />
                  )}

                  {tool.id === 'image-resizer' && (
                    <ImageResizerControls
                      originalWidth={imageDimensions.width}
                      originalHeight={imageDimensions.height}
                      onResize={(opts) => executeProcessing(opts)}
                      isProcessing={false}
                    />
                  )}

                  {(tool.id === 'jpg-to-png' || tool.id === 'png-to-jpg' || tool.id === 'webp-converter' || tool.id === 'image-cropper') && (
                    <FormatConverterControls
                      sourceType={selectedFile.type}
                      defaultTarget={
                        tool.id === 'jpg-to-png'
                          ? 'image/png'
                          : tool.id === 'png-to-jpg'
                          ? 'image/jpeg'
                          : 'image/webp'
                      }
                      onConvert={(opts) => executeProcessing(opts)}
                      isProcessing={false}
                    />
                  )}

                  {tool.id === 'jpg-to-pdf' && (
                    <PdfControls
                      onConvert={(opts) => executeProcessing(opts)}
                      isProcessing={false}
                    />
                  )}

                  {tool.id === 'word-to-pdf' && (
                    <WordToPdfControls
                      onConvert={() => executeProcessing()}
                      isProcessing={false}
                    />
                  )}

                  {tool.id === 'excel-to-pdf' && (
                    <ExcelToPdfControls
                      onConvert={() => executeProcessing()}
                      isProcessing={false}
                    />
                  )}

                  {tool.id === 'pdf-to-word' && (
                    <PdfToWordControls
                      onConvert={() => executeProcessing()}
                      isProcessing={false}
                    />
                  )}

                  {tool.id === 'pdf-to-excel' && (
                    <PdfToExcelControls
                      onConvert={() => executeProcessing()}
                      isProcessing={false}
                    />
                  )}

                  {(tool.id === 'pdf-compressor' ||
                    tool.id === 'compress-pdf-to-100kb' ||
                    tool.id === 'compress-pdf-to-200kb' ||
                    tool.id === 'compress-pdf-to-500kb') && (
                    <PdfCompressorControls
                      onCompress={(opts) => executeProcessing(opts)}
                      isProcessing={false}
                      fileSize={selectedFile?.size}
                      toolId={tool.id}
                    />
                  )}

                  {tool.id === 'split-pdf' && (
                    <SplitPdfControls
                      file={selectedFile}
                      onSplit={(opts) => executeProcessing(opts)}
                      isProcessing={false}
                    />
                  )}

                  {tool.id === 'rotate-pdf' && (
                    <RotatePdfControls
                      file={selectedFile}
                      onRotate={(opts) => executeProcessing(opts)}
                      isProcessing={false}
                    />
                  )}

                  {tool.id === 'protect-pdf' && (
                    <ProtectPdfControls
                      onProtect={(opts) => executeProcessing(opts)}
                      isProcessing={false}
                    />
                  )}

                  {tool.id === 'unlock-pdf' && (
                    <UnlockPdfControls
                      onUnlock={(opts) => executeProcessing(opts)}
                      isProcessing={false}
                    />
                  )}

                  {tool.id === 'add-watermark-to-pdf' && (
                    <WatermarkPdfControls
                      onWatermark={(opts) => executeProcessing(opts)}
                      isProcessing={false}
                    />
                  )}

                  {tool.id === 'add-page-numbers-to-pdf' && (
                    <PageNumbersPdfControls
                      onAddPageNumbers={(opts) => executeProcessing(opts)}
                      isProcessing={false}
                    />
                  )}

                  {tool.id === 'remove-pdf-pages' && (
                    <RemovePdfPagesControls
                      file={selectedFile}
                      onRemovePages={(opts) => executeProcessing(opts)}
                      isProcessing={false}
                    />
                  )}

                  {tool.id === 'pdf-to-jpg' && (
                    <PdfToJpgControls
                      file={selectedFile}
                      onConvert={(opts) => executeProcessing(opts)}
                      isProcessing={false}
                    />
                  )}

                  {tool.id === 'audio-compressor' && (
                    <AudioCompressorControls
                      onCompress={(opts) => executeProcessing(opts)}
                      isProcessing={false}
                      fileSize={selectedFile.size}
                    />
                  )}

                  {(tool.id === 'audio-converter' || tool.id === 'wav-to-mp3' || tool.id === 'mp3-to-wav') && (
                    <AudioConverterControls
                      defaultFormat={tool.id === 'mp3-to-wav' ? 'wav' : 'mp3'}
                      onConvert={(opts) => executeProcessing(opts)}
                      isProcessing={false}
                    />
                  )}

                  {(tool.id === 'mp4-to-mp3' || tool.id === 'audio-extractor') && (
                    <Mp4ToMp3Controls
                      onConvert={(opts) => executeProcessing(opts)}
                      isProcessing={false}
                    />
                  )}

                  {tool.id === 'zip-creator' && (
                    <ZipCreatorControls
                      selectedFile={selectedFile}
                      onProcess={(opts) => executeProcessing(opts)}
                      isProcessing={false}
                    />
                  )}

                </div>
              )}

              {/* Processing State */}
              {status === 'processing' && (
                <div className="space-y-6">
                  {selectedFile && (
                    <FilePreview
                      file={selectedFile}
                      previewUrl={previewUrl}
                      onRemove={handleReset}
                      disabled
                    />
                  )}
                  <ProgressBar
                    progress={progress}
                    label={
                      progress < 75
                        ? `Uploading & reading file (${progress}%)...`
                        : progress < 98
                        ? `Converting with ${tool.name}...`
                        : 'Finalizing download...'
                    }
                  />
                </div>
              )}

              {/* Success Result State */}
              {status === 'success' && result && (
                <ResultArea result={result} onReset={handleReset} />
              )}
            </>
          )}
        </div>

        {/* SEO Editorial Content: Guides, Exam Specs, Tables & In-Depth FAQs */}
        <ToolContent tool={tool} />

        {/* Content-Compliant Monetization Placement: Only loaded after comprehensive editorial guide */}
        {tool.editorial && (
          <div className="mt-14 mb-8">
            <AdBanner format="leaderboard" />
          </div>
        )}
      </div>
    </div>
  );
};
