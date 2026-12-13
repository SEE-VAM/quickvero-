import { ToolDefinition } from '../types/tool';
import { TOOL_EDITORIALS } from './toolEditorials';

export const TOOLS: ToolDefinition[] = [
  // ================= IMAGE TOOLS =================
  {
    id: 'image-compressor',
    name: 'Image Compressor',
    slug: 'image-compressor',
    category: 'image',
    route: '/tools/image-compressor',
    shortDescription: 'Reduce image file size while maintaining good quality.',
    description: 'Compress JPG, PNG, and WebP images online while maintaining high visual quality. 100% processed directly in your browser without uploading to any remote server.',
    icon: 'Minimize2',
    supportedFormats: ['image/jpeg', 'image/png', 'image/webp'],
    maxFileSizeMB: 30,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'Image Compressor Online - Compress JPG, PNG & WebP | QuickVero',
    seoDescription: 'Compress JPG, PNG, and WebP images online with QuickVero. Reduce image size by up to 80% while preserving crisp quality right in your browser.',
    keywords: ['image compressor', 'compress jpg', 'compress png', 'compress webp', 'reduce image size', 'photo optimizer'],
    features: [
      'Adjustable quality slider from 10% to 100%',
      'Lossy and lossless optimization algorithms',
      'Format cross-conversion (Keep original or export to JPG, PNG, WebP)',
      '100% client-side privacy — images never touch a server',
      'Real-time before and after size calculation'
    ],
    howToSteps: [
      { step: 1, title: 'Upload your image', description: 'Drag and drop your JPG, PNG, or WebP photo into the upload box or browse from your device.' },
      { step: 2, title: 'Adjust compression quality', description: 'Choose your desired compression balance between 10% and 100% to hit your target file size.' },
      { step: 3, title: 'Select output format', description: 'Keep the original image extension or convert to WebP/JPG for even greater savings.' },
      { step: 4, title: 'Download your compressed image', description: 'Click Download to instantly save your optimized image with zero watermarks.' }
    ],
    faqs: [
      {
        question: 'Will compressing my image reduce its visible quality?',
        answer: 'QuickVero utilizes smart canvas compression algorithms that strip out invisible metadata and optimize color quantization. At 75%-85% quality, human eyes typically cannot distinguish any difference from the original photo.'
      },
      {
        question: 'Are my private photos uploaded to your servers?',
        answer: 'No! QuickVero processes your images 100% locally inside your browser using HTML5 Canvas. Your photos never leave your device, ensuring complete privacy and security.'
      },
      {
        question: 'What is the maximum file size supported?',
        answer: 'You can compress images up to 30 MB per file directly in your browser without any sign-up or subscription.'
      },
      {
        question: 'Can I convert to WebP while compressing?',
        answer: 'Yes, you can easily change the output format dropdown to WebP to unlock an extra 25-35% compression compared to standard JPEG.'
      }
    ]
  },
  {
    id: 'compress-image-to-20kb',
    name: 'Compress Image to 20KB',
    slug: 'compress-image-to-20kb',
    category: 'image',
    route: '/tools/compress-image-to-20kb',
    shortDescription: 'Reduce photo and signature size to exactly 20KB or less online.',
    description: 'Compress JPG, PNG, and JPEG images to exact 20KB online for free. Ideal for online recruitment forms like SSC CGL, CHSL, MTS, UPSC, Railway RRB, and Police exams without losing visible quality.',
    icon: 'Minimize2',
    supportedFormats: ['image/jpeg', 'image/png', 'image/webp'],
    maxFileSizeMB: 30,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'Compress Image to 20KB Online Free - Exact Photo & Signature Reducer | QuickVero',
    seoDescription: 'Compress image to 20KB online free for SSC, UPSC, Govt exams, and job application forms. Reduce photo and signature file size to exact 20KB without quality loss.',
    keywords: ['compress image to 20kb', 'compress photo to 20kb', 'image compressor 20kb', 'reduce image size to 20kb', 'signature resizer 20kb', 'photo size reducer to 20kb for ssc'],
    features: [
      'Targeted 20KB compression algorithm',
      'Perfect for SSC, UPSC, Railway & Banking forms',
      'Lossless details retention with no blur',
      '100% Client-side privacy — photos never uploaded to a server',
      'Instant free download with zero watermarks'
    ],
    howToSteps: [
      { step: 1, title: 'Upload your photo', description: 'Drag and drop your JPG or PNG image.' },
      { step: 2, title: 'Apply 20KB optimization', description: 'QuickVero automatically calibrates the compression to achieve under 20KB.' },
      { step: 3, title: 'Download your 20KB image', description: 'Save your compressed photo instantly and upload directly to your exam portal.' }
    ],
    faqs: [
      { question: 'Will my photo be accepted on SSC and UPSC portals?', answer: 'Yes! The 20KB output strictly complies with official government exam portal size guidelines.' },
      { question: 'Is my photo private and secure?', answer: '100% yes! QuickVero processes your images directly in your browser. Your private pictures never touch our servers.' }
    ]
  },
  {
    id: 'compress-signature-to-10kb',
    name: 'Compress Signature to 10KB',
    slug: 'compress-signature-to-10kb',
    category: 'image',
    route: '/tools/compress-signature-to-10kb',
    shortDescription: 'Reduce signature image size to 10KB or less for online forms.',
    description: 'Compress and resize signature images to exactly 10KB online free. Complies with strict file size limits for SSC CGL, CHSL, MTS, UPSC, Railway RRB, State Police recruitment, and college admission portals.',
    icon: 'Minimize2',
    supportedFormats: ['image/jpeg', 'image/png', 'image/webp'],
    maxFileSizeMB: 20,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'Compress Signature to 10KB Online Free - Exact Size for Govt Forms | QuickVero',
    seoDescription: 'Compress signature to 10KB online free for SSC, UPSC, Railway, Police, and Govt exam application portals. Reduce signature image size under 10KB without blur.',
    keywords: ['compress signature to 10kb', 'signature compressor 10kb', 'reduce signature size to 10kb', 'resize signature to 10kb online free', 'signature 10 to 20 kb for ssc', 'online signature resizer 10kb', 'signature size reducer to 10kb free', 'how to compress signature to 10kb'],
    features: [
      'Tailored 10KB signature compression algorithm',
      'High-contrast ink clarity retention for official validation',
      'Exact size compliance for SSC, UPSC & Railway recruitment',
      '100% Client-side privacy — signature never uploaded to any server',
      'Fast 1-click free download with zero watermarks'
    ],
    howToSteps: [
      { step: 1, title: 'Upload Signature Image', description: 'Take a clear photo of your signature on white paper or select an existing scan.' },
      { step: 2, title: 'Calibrate to 10KB', description: 'Our precision algorithm automatically balances dimensions and compression under 10KB.' },
      { step: 3, title: 'Download & Upload', description: 'Save your 10KB signature and submit directly to your exam form.' }
    ],
    faqs: [
      { question: 'Will my signature remain sharp and clear under 10KB?', answer: 'Yes! QuickVero optimizes contrast and removes redundant background noise so your signature strokes stay clean and legible.' },
      { question: 'Is my signature safe from being copied or stored?', answer: '100% safe. Processing takes place exclusively inside your device browser using HTML5 Canvas. We never store or upload your signature.' }
    ]
  },
  {
    id: 'compress-image-to-50kb',
    name: 'Compress Image to 50KB',
    slug: 'compress-image-to-50kb',
    category: 'image',
    route: '/tools/compress-image-to-50kb',
    shortDescription: 'Compress photos and documents to under 50KB online with crisp clarity.',
    description: 'Compress JPG, PNG, and JPEG images to exactly 50KB or below online for free. Designed for state PSC, High Court, police recruitment, and university admission portals.',
    icon: 'Minimize2',
    supportedFormats: ['image/jpeg', 'image/png', 'image/webp'],
    maxFileSizeMB: 30,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'Compress Image to 50KB Online Free - Photo & Document Size Reducer | QuickVero',
    seoDescription: 'Compress JPG and PNG images to 50KB online free. Ideal for passport photos, exam forms, and document upload requirements on QuickVero.',
    keywords: ['compress image to 50kb', 'compress photo to 50kb', 'reduce image size to 50kb', 'image compressor 50kb', 'photo size reducer to 50kb'],
    features: [
      'Optimized 50KB output for state exams & police recruitment',
      'Preserves facial sharpness and clarity',
      '100% Safe client-side execution',
      'Supports JPG, JPEG, and PNG formats',
      'No registration, watermarks, or fees'
    ],
    howToSteps: [
      { step: 1, title: 'Select Image', description: 'Choose any picture from your mobile or PC.' },
      { step: 2, title: 'Optimize to 50KB', description: 'Fine-tune quality slider to hit your target 50KB size.' },
      { step: 3, title: 'Download Image', description: 'Save your compressed image file.' }
    ],
    faqs: [
      { question: 'Can I compress my signature to 50KB?', answer: 'Yes, both photos and scanned signatures can be easily compressed to under 50KB.' }
    ]
  },
  {
    id: 'compress-image-to-100kb',
    name: 'Compress Image to 100KB',
    slug: 'compress-image-to-100kb',
    category: 'image',
    route: '/tools/compress-image-to-100kb',
    shortDescription: 'Reduce photo and document file size to 100KB without quality loss.',
    description: 'Compress JPG, PNG, and WebP images to 100KB online for free. Maintain high resolution while staying within strict government and educational upload limits.',
    icon: 'Minimize2',
    supportedFormats: ['image/jpeg', 'image/png', 'image/webp'],
    maxFileSizeMB: 30,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'Compress Image to 100KB Online Free - Fast Photo Optimizer | QuickVero',
    seoDescription: 'Compress images to 100KB online free without losing clarity. Instant in-browser photo optimizer for JPG, PNG, and WebP on QuickVero.',
    keywords: ['compress image to 100kb', 'reduce image size to 100kb', 'image compressor 100kb', 'photo compressor 100kb', 'image reducer 100kb'],
    features: [
      'Smart 100KB compression balance',
      'High DPI resolution preserved',
      'Universal browser support',
      'Zero wait time & no signup',
      'Private on-device execution'
    ],
    howToSteps: [
      { step: 1, title: 'Upload image', description: 'Select your photo or scanned document.' },
      { step: 2, title: 'Compress to 100KB', description: 'Automatic optimization to match the 100KB ceiling.' },
      { step: 3, title: 'Download file', description: 'Save and upload anywhere.' }
    ],
    faqs: [
      { question: 'Will the image become blurry at 100KB?', answer: 'No, 100KB is generous for standard photos and documents. Text and images remain sharp.' }
    ]
  },
  {
    id: 'image-resizer',
    name: 'Photo & Signature Resizer (Exact Pixels & KB)',
    slug: 'image-resizer',
    category: 'image',
    route: '/tools/image-resizer',
    shortDescription: 'Resize photos to exact pixel dimensions or percentage scaling.',
    description: 'Easily resize images by pixels or percentage while maintaining original aspect ratios. Ideal for social media headers, thumbnails, and website optimization.',
    icon: 'Maximize2',
    supportedFormats: ['image/jpeg', 'image/png', 'image/webp'],
    maxFileSizeMB: 30,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'Photo & Signature Resizer Online (Exact Pixels & KB) - RRB JE, SSC & Forms | QuickVero',
    seoDescription: 'Resize photo and signature for RRB JE, SSC, UPSC, and online job forms to exact pixels (140x60, 200x230) and KB (20KB - 50KB). 100% free, sharp quality on QuickVero.',
    keywords: ['rrb je signature size', 'photo resizer', 'signature resizer', 'rrb je photo size', 'ssc signature resizer', 'resize photo to 20kb', 'resize signature to 50kb', 'job form photo resizer', 'photo resizer by pixels', 'photo resize online', 'rrb je signature resize', 'passport photo resizer'],
    features: [
      'Scale by exact width and height pixels',
      'Percentage scaling (25%, 50%, 75%, 200%)',
      'One-click aspect ratio lock to prevent image distortion',
      'Smooth bicubic image resampling filter',
      'Export to JPG, PNG, or WebP'
    ],
    howToSteps: [
      { step: 1, title: 'Upload image', description: 'Select or drag your image into the workspace.' },
      { step: 2, title: 'Set dimensions', description: 'Enter your target width and height in pixels, or choose a scaling percentage.' },
      { step: 3, title: 'Toggle aspect ratio', description: 'Keep the aspect ratio lock enabled to prevent stretching or distortion.' },
      { step: 4, title: 'Download resized photo', description: 'Click Resize Image and download your newly scaled image file immediately.' }
    ],
    faqs: [
      {
        question: 'How do I resize signature for RRB JE to exact 140x60 pixels and under 20KB?',
        answer: 'Select your signature photo, click the one-click RRB JE / SSC Sign (140x60 px) preset button, and QuickVero will automatically set dimensions to 140x60 pixels and compress the file size strictly between 10 KB and 20 KB.'
      },
      {
        question: 'How do I resize photo for SSC CGL, CHSL, and MTS forms to 20KB - 50KB?',
        answer: 'Upload your passport photo, click the Govt Exam Photo (200x230 px) preset, and download an official sharp photo fitted strictly within the 20KB to 50KB limit required by the SSC application portal.'
      },
      {
        question: 'Can I resize photos by exact pixels, millimeters, and file size in KB?',
        answer: 'Yes! You can enter custom pixel dimensions, millimeter scales for print passport applications, and set maximum KB thresholds with bicubic smoothing.'
      },
      {
        question: 'Does enlarging an image make it blurry?',
        answer: 'Enlarging a low-resolution image beyond its native dimensions can introduce softness. However, scaling down produces ultra-crisp, sharp results.'
      }
    ]
  },
  {
    id: 'jpg-to-png',
    name: 'JPG to PNG',
    slug: 'jpg-to-png',
    category: 'image',
    route: '/tools/jpg-to-png',
    shortDescription: 'Convert JPG images to lossless PNG format in seconds.',
    description: 'Convert standard JPG/JPEG images into high-definition PNG format with lossless compression and clean raster rendering.',
    icon: 'Repeat',
    supportedFormats: ['image/jpeg'],
    maxFileSizeMB: 30,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'JPG to PNG Converter Online - Fast & Free | QuickVero',
    seoDescription: 'Convert JPG to PNG online with QuickVero. Fast, 100% free, browser-based conversion with zero data uploads and no file limits.',
    keywords: ['jpg to png', 'jpeg to png', 'convert jpg to png', 'image format converter'],
    features: [
      'Lossless 24-bit PNG conversion',
      'Batch-capable client-side architecture',
      'No quality degradation',
      'Safe local processing in your browser'
    ],
    howToSteps: [
      { step: 1, title: 'Choose JPG File', description: 'Select a JPG or JPEG photo from your computer or smartphone.' },
      { step: 2, title: 'Inspect Preview', description: 'Review file metadata, original dimensions, and color space.' },
      { step: 3, title: 'Convert to PNG', description: 'Click the Convert button to rasterize the file into PNG.' },
      { step: 4, title: 'Download PNG', description: 'Save your clean PNG file directly to your downloads folder.' }
    ],
    faqs: [
      {
        question: 'Why convert JPG to PNG?',
        answer: 'PNG is a lossless format, making it ideal for images that need repeated editing, graphics with crisp text, screenshots, and logos.'
      },
      {
        question: 'Does converting JPG to PNG automatically make transparent backgrounds?',
        answer: 'No. JPG files do not store alpha transparency channels. To create transparency, background cutout tools are needed.'
      }
    ]
  },
  {
    id: 'png-to-jpg',
    name: 'PNG to JPG',
    slug: 'png-to-jpg',
    category: 'image',
    route: '/tools/png-to-jpg',
    shortDescription: 'Convert heavy PNG images to compact JPG format.',
    description: 'Transform transparent or heavy PNG graphics into lightweight JPG files. Perfect for decreasing website load times and email attachment sizes.',
    icon: 'RefreshCw',
    supportedFormats: ['image/png'],
    maxFileSizeMB: 30,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'PNG to JPG Converter Online - Compact File Size | QuickVero',
    seoDescription: 'Convert PNG to JPG online for free. Compress transparent or solid PNGs into compact JPGs with custom background color fill.',
    keywords: ['png to jpg', 'png to jpeg', 'convert png to jpg', 'reduce png size'],
    features: [
      'Automatic white background fill for transparent pixels',
      'Adjustable JPG compression quality level',
      'Dramatic file size reduction (often 70%+ smaller)',
      'Instant browser-based processing'
    ],
    howToSteps: [
      { step: 1, title: 'Upload PNG', description: 'Select your PNG file with or without transparency.' },
      { step: 2, title: 'Configure Quality', description: 'Select your preferred JPG output quality (default 90%).' },
      { step: 3, title: 'Convert', description: 'Process the image into a JPEG stream.' },
      { step: 4, title: 'Download', description: 'Save your optimized JPG.' }
    ],
    faqs: [
      {
        question: 'What happens to transparent backgrounds when converting to JPG?',
        answer: 'Because the JPG standard does not support transparency, transparent areas are automatically blended with a clean white matte.'
      },
      {
        question: 'How much smaller will the JPG be compared to PNG?',
        answer: 'For photographs and complex artwork, converting PNG to JPG often reduces the file size by 60% to 85%!'
      }
    ]
  },
  {
    id: 'webp-converter',
    name: 'WebP Converter',
    slug: 'webp-converter',
    category: 'image',
    route: '/tools/webp-converter',
    shortDescription: 'Convert any image to modern WebP format for fast web speed.',
    description: 'Transform PNG, JPG, or GIF into next-generation Google WebP format. Drastically improve your website PageSpeed and Core Web Vitals.',
    icon: 'Sparkles',
    supportedFormats: ['image/jpeg', 'image/png', 'image/gif'],
    maxFileSizeMB: 30,
    engine: 'browser',
    isPopular: false,
    seoTitle: 'WebP Converter Online - Convert JPG & PNG to WebP | QuickVero',
    seoDescription: 'Convert JPG, PNG, and GIF images to WebP online for free. Boost SEO and site speed with next-gen image compression in your browser.',
    keywords: ['webp converter', 'convert to webp', 'jpg to webp', 'png to webp', 'next-gen image format'],
    features: [
      'Next-generation WebP encoder',
      'Preserves alpha transparency',
      'Up to 35% smaller than comparable JPEG',
      'Browser native conversion'
    ],
    howToSteps: [
      { step: 1, title: 'Upload your image', description: 'Drop your JPG or PNG image into the box.' },
      { step: 2, title: 'Select quality', description: 'Choose between 10% and 100% WebP quality.' },
      { step: 3, title: 'Generate WebP', description: 'Render the WebP blob in real-time.' },
      { step: 4, title: 'Download', description: 'Download your modern WebP image.' }
    ],
    faqs: [
      {
        question: 'Do all modern browsers support WebP?',
        answer: 'Yes! Chrome, Firefox, Safari, Edge, and mobile browsers on iOS and Android have full 100% native support for WebP.'
      }
    ]
  },
  {
    id: 'image-cropper',
    name: 'Image Cropper',
    slug: 'image-cropper',
    category: 'image',
    route: '/tools/image-cropper',
    shortDescription: 'Crop photos to custom dimensions or social aspect ratios.',
    description: 'Crop images to standard aspect ratios (1:1 Square, 16:9 Landscape, 9:16 Story/Reel, 4:3) or freely defined dimensions directly in your browser.',
    icon: 'Crop',
    supportedFormats: ['image/jpeg', 'image/png', 'image/webp'],
    maxFileSizeMB: 30,
    engine: 'browser',
    isPopular: false,
    seoTitle: 'Image Cropper Online - Crop Photos with Aspect Ratios | QuickVero',
    seoDescription: 'Crop JPG, PNG, and WebP images online for free. Use preset social media aspect ratios or custom pixel bounding boxes.',
    keywords: ['image cropper', 'crop photo', 'square image', '16:9 crop', 'avatar crop'],
    features: [
      'Standard aspect ratio presets (Square 1:1, Vertical 9:16, Widescreen 16:9)',
      'Custom pixel coordinate selection',
      'Live visual crop frame preview',
      'Preserves original color profile'
    ],
    howToSteps: [
      { step: 1, title: 'Upload Photo', description: 'Select an image from your library.' },
      { step: 2, title: 'Select Aspect Ratio', description: 'Pick a preset ratio or define custom coordinates.' },
      { step: 3, title: 'Crop & Export', description: 'Render the cropped selection and download.' }
    ],
    faqs: [
      {
        question: 'Can I crop avatars for Instagram or Discord?',
        answer: 'Yes, select the 1:1 Square preset to export perfectly centered avatars.'
      }
    ]
  },
  {
    id: 'exif-metadata-remover',
    name: 'EXIF & Metadata Stripper',
    slug: 'exif-metadata-remover',
    category: 'image',
    route: '/tools/exif-metadata-remover',
    shortDescription: 'Strip GPS location, camera model, date timestamps, and hidden metadata from photos in 1 click.',
    description: 'Sanitize your photos before sharing on social media or forums. Remove GPS coordinates, camera hardware details, shutter parameters, and personal timestamps directly in your browser with zero server uploads.',
    icon: 'ShieldCheck',
    supportedFormats: ['image/jpeg', 'image/png', 'image/webp'],
    maxFileSizeMB: 30,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'EXIF Remover Online - Strip GPS & Photo Metadata Free | QuickVero',
    seoDescription: 'Remove EXIF data, GPS location tags, camera models, and hidden timestamps from JPEG, PNG, and WebP photos online for free. Protect personal privacy with 100% browser-based sanitization.',
    keywords: [
      'exif remover',
      'remove exif data online',
      'strip photo metadata',
      'remove gps from photo',
      'metadata stripper online free',
      'photo location remover',
      'remove photo geotag',
      'clean image metadata',
      'privacy photo cleaner',
      'delete exif tags'
    ],
    features: [
      '1-click removal of all EXIF, IPTC, and XMP metadata blocks',
      'Strips precise GPS latitude, longitude, and altitude coordinates',
      'Removes device model, camera manufacturer, and serial numbers',
      'Cleans creation date, timestamps, and editing software tags',
      '100% client-side privacy — images are never uploaded to any remote server',
      'Export to clean JPEG, PNG, or WebP with pristine visual fidelity'
    ],
    howToSteps: [
      { step: 1, title: 'Upload your photo', description: 'Select or drag any JPG, PNG, or WebP photo into the upload box.' },
      { step: 2, title: 'Inspect detected metadata', description: 'Review detected camera details, GPS coordinates, and timestamp tags.' },
      { step: 3, title: 'Strip metadata & re-encode', description: 'Click Strip & Clean Metadata to sanitize the binary headers.' },
      { step: 4, title: 'Download clean photo', description: 'Download your privacy-safe photo ready to share publicly anywhere.' }
    ],
    faqs: [
      {
        question: 'What is EXIF data and why is it dangerous to share publicly?',
        answer: 'EXIF (Exchangeable Image File Format) contains embedded information such as your exact GPS home or vacation coordinates, smartphone model, date, and time the photo was captured. Sharing raw photos on forums, Reddit, or Craigslist can expose your personal location to strangers.'
      },
      {
        question: 'Does stripping EXIF data lower the visual quality of my photo?',
        answer: 'Not at all. EXIF data is merely text metadata stored in the file header (APP1 marker). Stripping it leaves 100% of the visible pixels intact while saving 15KB to 60KB per image.'
      },
      {
        question: 'Does WhatsApp, Twitter or Instagram remove EXIF data automatically?',
        answer: 'While some major platforms strip GPS data upon upload, email attachments, Discord uncompressed files, cloud drives, SMS, and forums frequently preserve full EXIF data intact. Sanitizing photos before sending ensures your privacy is protected everywhere.'
      },
      {
        question: 'Are my private photos uploaded to QuickVero servers?',
        answer: 'Never. QuickVero runs 100% locally on your computer or phone using browser HTML5 canvas and Web APIs. Your images never touch an external server.'
      }
    ]
  },
  {
    id: 'object-remover',
    name: 'Object & Date Stamp Remover',
    slug: 'object-remover',
    category: 'image',
    route: '/tools/object-remover',
    shortDescription: 'Erase camera date stamps, unwanted objects, and text watermarks with an interactive brush.',
    description: 'Brush over orange camera date stamps, power lines, tourist photobombers, or unwanted text on any photo. QuickVero uses smart canvas inpainting to seamlessly blend surrounding pixels directly in your browser.',
    icon: 'Paintbrush',
    supportedFormats: ['image/jpeg', 'image/png', 'image/webp', 'image/bmp'],
    maxFileSizeMB: 30,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'Object & Date Stamp Remover Online - Erase Watermarks & Stamps | QuickVero',
    seoDescription: 'Remove date stamps, unwanted objects, tourists, and text from photos online for free. Interactive brush with seamless pixel inpainting directly in your browser with zero uploads.',
    keywords: [
      'object remover from photo',
      'remove date stamp from photo',
      'photo inpainting online',
      'erase unwanted object from photo',
      'watermark remover from image',
      'remove text from photo online free',
      'clean photo stamp',
      'erase photobomb',
      'brush object eraser',
      'photo cleanup tool'
    ],
    features: [
      'Interactive brush with customizable pixel radius and eraser mode',
      'Fast multi-pass canvas inpainting algorithm that fills pixels seamlessly',
      'Erases orange camera date stamps ("YYYY/MM/DD") without leaving blurry halos',
      'Removes unwanted photobombers, tourists, power lines, and spots',
      'Hold-to-compare original vs cleaned image preview',
      '100% browser-based processing with zero server uploads and zero watermarks'
    ],
    howToSteps: [
      { step: 1, title: 'Upload image', description: 'Choose any photo with a date stamp, watermark, or unwanted object.' },
      { step: 2, title: 'Paint over the object', description: 'Adjust brush size and paint a red mask over the object or text.' },
      { step: 3, title: 'Click Erase Selected Object', description: 'Our browser inpainting engine synthesizes surrounding pixels to fill the area.' },
      { step: 4, title: 'Compare & Download', description: 'Hold the "Original" button to review results, then download your cleaned photo.' }
    ],
    faqs: [
      {
        question: 'How does the object remover erase date stamps without leaving a blank hole?',
        answer: 'QuickVero uses an advanced client-side inpainting algorithm. It analyzes surrounding clean pixels around the red mask boundary and diffuses color and gradient textures inward using inverse-distance weighted interpolation.'
      },
      {
        question: 'What types of objects can I erase?',
        answer: 'It works exceptionally well on camera date stamps (e.g., orange or yellow text), timestamps, logos, small power lines, skin blemishes, sensor dust spots, and background tourists on beaches or monuments.'
      },
      {
        question: 'Can I erase multiple objects in one photo?',
        answer: 'Yes! You can paint multiple objects at once, or erase one object, inspect the result, and paint over another object in successive passes.'
      },
      {
        question: 'Is this tool free and does it add a watermark to my downloaded photo?',
        answer: 'QuickVero is 100% free with no watermarks, no registration, and no download limits.'
      }
    ]
  },

  // ================= VIDEO TOOLS =================
  // Note: Social media and video downloaders deactivated for AdSense compliance review
  {
    id: 'video-trimmer',
    name: 'Video Trimmer',
    slug: 'video-trimmer',
    category: 'video',
    route: '/tools/video-trimmer',
    shortDescription: 'Cut and trim video clips with frame-accurate precision.',
    description: 'Trim MP4, WebM, and MOV videos directly in your browser. Set start and end points with interactive slider controls and export the cut clip instantly.',
    icon: 'Scissors',
    supportedFormats: ['video/mp4', 'video/webm', 'video/quicktime'],
    maxFileSizeMB: 200,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'Video Trimmer Online - Cut Video Clips Fast | QuickVero',
    seoDescription: 'Cut and trim video clips online for free with QuickVero. Set start and end points with interactive preview directly in your browser.',
    keywords: ['video trimmer', 'cut video', 'trim mp4', 'clip video online'],
    features: ['Interactive video scrubber and timeline', 'Precise start and end timestamp sliders', '100% in-browser video processing'],
    howToSteps: [
      { step: 1, title: 'Upload video', description: 'Select an MP4, WebM, or MOV video.' },
      { step: 2, title: 'Set cut markers', description: 'Drag the start and end sliders to choose your segment.' },
      { step: 3, title: 'Download cut video', description: 'Click Cut & Download Video to save your trimmed clip.' }
    ],
    faqs: [
      { question: 'Is my video uploaded to a server?', answer: 'No, QuickVero trims your video locally inside your browser using HTML5 Canvas and MediaRecorder APIs.' }
    ]
  },
  {
    id: 'video-to-shorts-splitter',
    name: 'Video to Shorts & Reels Splitter',
    slug: 'video-to-shorts-splitter',
    category: 'video',
    route: '/tools/video-to-shorts-splitter',
    shortDescription: 'Split long videos into 30s, 60s, or custom duration parts for Instagram Reels, YouTube Shorts, and WhatsApp Status.',
    description: 'Convert long podcasts, gameplay, webinars, and vlogs into 30s, 60s, 90s, or custom duration clips formatted in 9:16 vertical ratio with aesthetic blurred backgrounds or native ratio. 100% private in-browser video processing.',
    icon: 'Smartphone',
    supportedFormats: ['video/mp4', 'video/webm', 'video/quicktime', 'video/x-matroska'],
    maxFileSizeMB: 500,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'Long Video to Shorts & Reels Splitter Online Free - 9:16 Auto Cutter | QuickVero',
    seoDescription: 'Split long videos into 30s, 60s, or custom duration clips for YouTube Shorts, Instagram Reels, and WhatsApp Status online for free. Auto 9:16 vertical blur format with zero server uploads.',
    keywords: [
      'video to shorts splitter',
      'long video to reels converter',
      'split video into 60 seconds online',
      'youtube shorts cutter',
      'instagram reels splitter',
      'split video for whatsapp status',
      'video chunker online free',
      'cut long video into parts',
      '9 16 video converter'
    ],
    features: [
      'Automatic clip breakdown (Part 1, Part 2, Part 3...)',
      'Presets for 30s (WhatsApp), 60s (Shorts/Reels), 90s, and Custom Seconds',
      'Aesthetic 9:16 Vertical background blur mode',
      '100% Client-side execution in local browser RAM'
    ],
    howToSteps: [
      { step: 1, title: 'Upload video', description: 'Select any long video (MP4, WebM, or MOV) from your phone or PC.' },
      { step: 2, title: 'Choose duration & ratio', description: 'Select 30s, 60s, 90s, or enter your custom seconds, and choose 9:16 vertical mode.' },
      { step: 3, title: 'Download clips', description: 'Preview any part and download Part 1, Part 2, etc. individually with one click.' }
    ],
    faqs: [
      { question: 'Can I choose a custom duration for each clip?', answer: 'Yes! In addition to 30s, 60s, and 90s presets, you can select Custom and enter any duration in seconds (e.g. 15s, 45s, 120s).' },
      { question: 'Does it format videos into 9:16 vertical for Instagram Reels?', answer: 'Yes! Selecting 9:16 Vertical mode automatically places your video in a 1080x1920 frame with a stylish blurred background and Part number tag.' },
      { question: 'Are my videos uploaded to any external server?', answer: 'Never. QuickVero splits and encodes clips entirely in your browser memory using HTML5 Canvas and MediaRecorder APIs. Your files stay 100% private.' }
    ]
  },
  {
    id: 'video-compressor',
    name: 'Video Compressor',
    slug: 'video-compressor',
    category: 'video',
    route: '/tools/video-compressor',
    shortDescription: 'Compress MP4 and WebM videos without ruining quality.',
    description: 'Reduce video file sizes to make them easy to email, message on Discord or WhatsApp, and upload to social channels. Cloud-processing architecture ready for high-efficiency H.264/H.265 transcode.',
    icon: 'Film',
    supportedFormats: ['video/mp4', 'video/webm', 'video/quicktime'],
    maxFileSizeMB: 250,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'Video Compressor Online - Reduce Video File Size (MB to KB Free) | QuickVero',
    seoDescription: 'Compress MP4, MOV, and WebM videos online for free. Reduce video file size without visible quality loss directly in your browser with QuickVero.',
    keywords: ['video compressor', 'compress video', 'reduce video size', 'compress mp4', 'compress video size online free', 'video file size reducer'],
    features: [
      'Target file size preset (Discord 8MB, WhatsApp 16MB, Email 25MB)',
      'Constant Rate Factor (CRF) video quality tuning',
      'Resolution downscaling (1080p, 720p, 480p)',
      'Audio bitrate adjustment'
    ],
    howToSteps: [
      { step: 1, title: 'Upload video', description: 'Drag and drop your MP4, MOV, or WebM video file.' },
      { step: 2, title: 'Choose compression mode', description: 'Select a target size preset or custom CRF slider.' },
      { step: 3, title: 'Process Video', description: 'Submit job to the processing engine.' },
      { step: 4, title: 'Download Video', description: 'Download your lightweight, high-compatibility MP4.' }
    ],
    faqs: [
      {
        question: 'What video formats are accepted?',
        answer: 'We accept MP4, WebM, MOV, and MKV files up to 250 MB.'
      },
      {
        question: 'Will audio remain in sync after compression?',
        answer: 'Yes, the transcode pipeline retains timestamps and syncs audio tracks with frame-accurate precision.'
      }
    ]
  },
  {
    id: 'video-to-gif',
    name: 'Video to GIF',
    slug: 'video-to-gif',
    category: 'video',
    route: '/tools/video-to-gif',
    shortDescription: 'Convert short video clips into smooth animated GIFs.',
    description: 'Transform MP4 and WebM videos into animated GIFs. Set frame rate, loop count, and output resolution for discord reactions and documentation.',
    icon: 'PlaySquare',
    supportedFormats: ['video/mp4', 'video/webm'],
    maxFileSizeMB: 100,
    engine: 'browser',
    isPopular: false,
    seoTitle: 'Video to GIF Converter Online - High Quality Animated GIFs | QuickVero',
    seoDescription: 'Convert MP4 and WebM videos to animated GIFs online. Adjust frame rate, speed, and size with QuickVero.',
    keywords: ['video to gif', 'mp4 to gif', 'gif maker', 'animated gif converter'],
    features: [
      'FPS settings (10, 15, 24 fps)',
      'Palette generation for smooth color gradients',
      'Start and end timestamp trimming'
    ],
    howToSteps: [
      { step: 1, title: 'Upload video clip', description: 'Select a video under 60 seconds.' },
      { step: 2, title: 'Configure GIF', description: 'Choose frame rate and resolution.' },
      { step: 3, title: 'Export GIF', description: 'Generate palette and download your GIF.' }
    ],
    faqs: [
      {
        question: 'Why are GIFs larger than MP4 videos?',
        answer: 'GIF is an older uncompressed frame-by-frame format. For smaller sizes, choose 15 fps and 480p width.'
      }
    ]
  },
  {
    id: 'video-resizer',
    name: 'Video Resizer',
    slug: 'video-resizer',
    category: 'video',
    route: '/tools/video-resizer',
    shortDescription: 'Change video resolution and crop for vertical or widescreen.',
    description: 'Resize video dimensions for vertical video, widescreen displays, or standard 1:1 square format.',
    icon: 'Tv',
    supportedFormats: ['video/mp4', 'video/webm'],
    maxFileSizeMB: 200,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'Resize Video Online Free — 9:16 Reels, 16:9 YouTube & Custom Size | QuickVero',
    seoDescription: 'Resize video online for free without quality loss. Convert MP4 and WebM to 9:16 Reels/Shorts, 16:9 YouTube, or 1:1 Square in seconds directly in your browser — zero uploads.',
    keywords: ['resize video online', 'video resizer', 'resize mp4 online free', '9:16 video converter', 'resize video for instagram reels', 'change video aspect ratio online', 'scale video resolution'],
    features: ['Preset aspect ratios', 'Smart cropping or letterboxing', 'Clean resolution downscaling'],
    howToSteps: [
      { step: 1, title: 'Select video', description: 'Upload your video file.' },
      { step: 2, title: 'Choose target format', description: 'Pick Vertical (9:16), Widescreen (16:9), or Square (1:1).' },
      { step: 3, title: 'Download resized clip', description: 'Export and download the processed video.' }
    ],
    faqs: [
      { question: 'Can I add black padding instead of cropping?', answer: 'Yes, you can choose between center crop and letterbox padding.' }
    ]
  },
  {
    id: 'video-converter',
    name: 'Video Converter',
    slug: 'video-converter',
    category: 'video',
    route: '/tools/video-converter',
    shortDescription: 'Convert between MP4, WebM, MOV, and MKV.',
    description: 'Easily convert videos from Apple QuickTime MOV, WebM, or MKV to universal MP4 format with maximum device compatibility.',
    icon: 'FileVideo',
    supportedFormats: ['video/mp4', 'video/webm', 'video/quicktime', 'video/x-matroska'],
    maxFileSizeMB: 300,
    engine: 'browser',
    isPopular: false,
    seoTitle: 'Video Converter Online - Convert MOV, WebM to MP4 | QuickVero',
    seoDescription: 'Universal video converter. Convert MOV, MKV, and WebM to MP4 online with QuickVero.',
    keywords: ['video converter', 'mov to mp4', 'mkv to mp4', 'webm to mp4'],
    features: ['Universal device compatibility', 'Subtitles and audio track pass-through', 'Hardware-accelerated encoding'],
    howToSteps: [
      { step: 1, title: 'Upload file', description: 'Select any video file.' },
      { step: 2, title: 'Select target format', description: 'Choose MP4, WebM, or MOV.' },
      { step: 3, title: 'Convert & save', description: 'Download the converted video.' }
    ],
    faqs: [
      { question: 'Which format is best for iPhone and Android?', answer: 'MP4 with H.264 video and AAC audio plays natively on virtually every phone, TV, and browser.' }
    ]
  },
  {
    id: 'audio-extractor',
    name: 'Sound & Audio Extractor',
    slug: 'audio-extractor',
    category: 'video',
    route: '/tools/audio-extractor',
    shortDescription: 'Extract audio tracks and music from video files.',
    description: 'Pull sound, speech, voiceovers, and background music out of videos and save them as pristine MP3 or WAV audio tracks.',
    icon: 'Headphones',
    supportedFormats: ['video/mp4', 'video/webm', 'video/quicktime'],
    maxFileSizeMB: 200,
    engine: 'browser',
    isPopular: false,
    seoTitle: 'Sound Extractor Online (100% Free) - Extract Audio from Video in 2s (MP3) | QuickVero',
    seoDescription: 'Best free online sound extractor. Extract audio, speech, and background music from MP4, WebM, and MOV videos into 320kbps MP3 in 2 seconds. 100% free, private in-browser.',
    keywords: ['sound extractor', 'extract audio from video', 'audio extractor', 'audio extractor from video', 'extract audio from video online free', 'extract sound from video', 'extract audio from video link', 'sound extractor online', 'video to mp3 extractor', 'audio video extractor', 'extract mp3 from video', 'video sound ripper'],
    features: ['Direct audio stream copy with zero quality loss', 'Export to MP3, WAV, or AAC', 'Fast extraction'],
    howToSteps: [
      { step: 1, title: 'Upload video', description: 'Provide the video with the audio track you want.' },
      { step: 2, title: 'Select audio format', description: 'Pick MP3 (320kbps) or uncompressed WAV.' },
      { step: 3, title: 'Download audio', description: 'Save your extracted audio track.' }
    ],
    faqs: [
      {
        question: 'How to extract sound from video online for free?',
        answer: 'Upload your video file (MP4, WebM, MOV, or MKV) to QuickVero Sound Extractor. Click Extract Audio and download your crisp 320kbps MP3 file in 2 seconds without installing any apps or software.'
      },
      {
        question: 'Can I extract sound from Instagram Reels, TikTok, or YouTube clips?',
        answer: 'Yes! Simply save your reel or video clip on your device, upload it to QuickVero, and extract the background music or voiceover directly to pristine MP3.'
      },
      {
        question: 'What is the audio quality of the extracted sound file?',
        answer: 'QuickVero performs direct stream demuxing with high-bitrate 320kbps MP3 and uncompressed lossless WAV output, preserving 100% of the original audio fidelity with zero distortion.'
      },
      {
        question: 'Is this sound extractor free and private?',
        answer: 'Yes, 100% free with unlimited extractions. Your video never gets uploaded to any remote server; all extraction happens locally in your device browser for maximum privacy.'
      }
    ]
  },

  // ================= AUDIO TOOLS =================
  {
    id: 'mp4-to-mp3',
    name: 'MP4 to MP3',
    slug: 'mp4-to-mp3',
    category: 'audio',
    route: '/tools/mp4-to-mp3',
    shortDescription: 'Convert MP4 videos into high-quality MP3 audio files.',
    description: 'Convert MP4 video clips, lectures, podcasts, and recordings into standalone MP3 audio files with custom bitrate selection up to 320 kbps.',
    icon: 'Music',
    supportedFormats: ['video/mp4', 'video/x-m4v'],
    maxFileSizeMB: 150,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'MP4 to MP3 Converter Online - High Bitrate 320kbps | QuickVero',
    seoDescription: 'Convert MP4 videos to MP3 audio online for free with QuickVero. Choose 128k, 192k, or 320k bitrates with crystal clear sound quality.',
    keywords: ['mp4 to mp3', 'convert mp4 to mp3', 'video to audio converter', 'mp3 extractor'],
    features: ['Bitrate selection (128kbps, 192kbps, 256kbps, 320kbps)', 'ID3 tag preservation', 'Fast audio transcode'],
    howToSteps: [
      { step: 1, title: 'Upload MP4', description: 'Choose your MP4 video file.' },
      { step: 2, title: 'Select audio quality', description: 'Select 320 kbps for studio quality, or 128 kbps for compact podcast files.' },
      { step: 3, title: 'Convert to MP3', description: 'Start audio extraction.' },
      { step: 4, title: 'Download MP3', description: 'Save your audio file to your music library.' }
    ],
    faqs: [
      { question: 'What bitrate should I choose?', answer: 'For music and songs, 320 kbps provides the highest fidelity. For speech and audiobooks, 128 kbps is sufficient and produces smaller files.' }
    ]
  },
  {
    id: 'audio-converter',
    name: 'Audio Converter',
    slug: 'audio-converter',
    category: 'audio',
    route: '/tools/audio-converter',
    shortDescription: 'Convert audio files between MP3, WAV, AAC, and FLAC.',
    description: 'Versatile audio converter supporting all popular audio codecs. Convert lossless FLAC to MP3, or switch between M4A, OGG, and WAV.',
    icon: 'Radio',
    supportedFormats: ['audio/mpeg', 'audio/wav', 'audio/aac', 'audio/flac', 'audio/ogg'],
    maxFileSizeMB: 100,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'Audio Converter Online - Convert MP3, WAV, FLAC, AAC | QuickVero',
    seoDescription: 'Convert between all major audio formats online for free with QuickVero. Fast, clean audio conversion.',
    keywords: ['audio converter', 'convert audio', 'flac to mp3', 'm4a to mp3', 'audio format converter'],
    features: ['Supports MP3, WAV, FLAC, AAC, OGG', 'Audio sample rate customization (44.1kHz / 48kHz)', 'Stereo and Mono channel modes'],
    howToSteps: [
      { step: 1, title: 'Upload audio file', description: 'Choose your source audio track.' },
      { step: 2, title: 'Choose target codec', description: 'Select the desired audio format.' },
      { step: 3, title: 'Download', description: 'Download your converted sound track.' }
    ],
    faqs: [
      { question: 'Can I convert lossless FLAC to MP3?', answer: 'Yes! You can choose 320kbps MP3 to retain almost all audible frequency detail while shrinking the file size by 75%.' }
    ]
  },
  {
    id: 'audio-compressor',
    name: 'Audio Compressor',
    slug: 'audio-compressor',
    category: 'audio',
    route: '/tools/audio-compressor',
    shortDescription: 'Reduce audio file sizes for email and web streaming.',
    description: 'Compress large voice recordings, voice notes, and podcast episodes to send over email or speed up web page streaming.',
    icon: 'Sliders',
    supportedFormats: ['audio/mpeg', 'audio/wav', 'audio/aac'],
    maxFileSizeMB: 100,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'Audio Compressor Online Free — Compress MP3, WAV & M4A Under 16MB | QuickVero',
    seoDescription: 'Compress MP3, WAV, M4A, and voice recordings online for free. Shrink audio files under 16MB for WhatsApp, Discord, and Email without losing voice clarity — 100% private in-browser.',
    keywords: ['audio compressor', 'audio compressor online free', 'compress mp3 online', 'compress wav file', 'compress audio for whatsapp under 16mb', 'reduce audio file size online', 'shrink m4a voice recording'],
    features: ['Smart variable bitrate (VBR) compression', 'High-pass voice filter option', 'Size reduction estimator'],
    howToSteps: [
      { step: 1, title: 'Upload audio', description: 'Upload your MP3 or audio recording.' },
      { step: 2, title: 'Set compression level', description: 'Choose low, medium, or aggressive compression.' },
      { step: 3, title: 'Download compressed audio', description: 'Save your compact audio file.' }
    ],
    faqs: [
      { question: 'Can I compress voice notes without making voices sound metallic?', answer: 'Yes, QuickVero uses modern psychoacoustic models that prioritize human vocal frequencies.' }
    ]
  },
  {
    id: 'wav-to-mp3',
    name: 'WAV to MP3',
    slug: 'wav-to-mp3',
    category: 'audio',
    route: '/tools/wav-to-mp3',
    shortDescription: 'Convert uncompressed WAV audio into compact MP3s.',
    description: 'Turn huge uncompressed studio WAV files into lightweight MP3 tracks that take up 90% less disk space.',
    icon: 'FileAudio',
    supportedFormats: ['audio/wav', 'audio/x-wav'],
    maxFileSizeMB: 150,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'WAV to MP3 Converter Online - Free & Fast | QuickVero',
    seoDescription: 'Convert WAV to MP3 online. Shrink uncompressed audio files by 90% while keeping high fidelity sound with QuickVero.',
    keywords: ['wav to mp3', 'convert wav to mp3', 'compress wav file'],
    features: ['Up to 90% size reduction', 'Full frequency response', 'Batch conversion ready'],
    howToSteps: [
      { step: 1, title: 'Upload WAV', description: 'Select your WAV audio file.' },
      { step: 2, title: 'Select Bitrate', description: 'Select 192kbps or 320kbps.' },
      { step: 3, title: 'Download MP3', description: 'Save your lightweight MP3.' }
    ],
    faqs: [
      { question: 'Why is my WAV file so huge?', answer: 'WAV files store raw pulse-code modulation (PCM) audio without any compression. MP3 reduces this dramatically without noticeable loss in everyday listening.' }
    ]
  },
  {
    id: 'mp3-to-wav',
    name: 'MP3 to WAV',
    slug: 'mp3-to-wav',
    category: 'audio',
    route: '/tools/mp3-to-wav',
    shortDescription: 'Convert MP3 audio to uncompressed WAV format.',
    description: 'Decompress MP3 audio into standard PCM 16-bit or 24-bit WAV format for compatibility with digital audio workstations (DAWs) and audio editors.',
    icon: 'Disc',
    supportedFormats: ['audio/mpeg'],
    maxFileSizeMB: 100,
    engine: 'browser',
    isPopular: false,
    seoTitle: 'MP3 to WAV Converter Online - Uncompressed Audio | QuickVero',
    seoDescription: 'Convert MP3 to WAV format online with QuickVero. Prepare audio tracks for DAWs, CD burning, and editing software.',
    keywords: ['mp3 to wav', 'convert mp3 to wav', 'decompress audio'],
    features: ['16-bit and 24-bit PCM options', '44.1 kHz and 48 kHz standard sample rates', 'DAW compatible'],
    howToSteps: [
      { step: 1, title: 'Upload MP3', description: 'Select your MP3 file.' },
      { step: 2, title: 'Configure WAV Bit Depth', description: 'Choose 16-bit (CD) or 24-bit (Studio).' },
      { step: 3, title: 'Download WAV', description: 'Export your uncompressed WAV file.' }
    ],
    faqs: [
      { question: 'Does converting MP3 to WAV restore lost audio quality?', answer: 'No lossy compression can be reversed, but converting to WAV ensures compatibility with audio software that requires uncompressed input.' }
    ]
  },

  // ================= PDF TOOLS =================
  {
    id: 'pdf-editor',
    name: 'PDF Editor',
    slug: 'pdf-editor',
    category: 'pdf',
    route: '/tools/pdf-editor',
    shortDescription: 'Edit text, replace words, add text, and modify any PDF in matching font.',
    description: 'Edit any PDF document directly in your browser. Click on any line or word to change its text in the original matching font, add new text boxes, erase sections with whiteout, and export a clean PDF without uploading to external servers.',
    icon: 'Edit3',
    supportedFormats: ['application/pdf'],
    maxFileSizeMB: 80,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'PDF Editor Online - Edit PDF Text, Words & Font Free | QuickVero',
    seoDescription: 'Free online PDF Editor by QuickVero. Click any line or word to edit text in its matching font, add new text, erase mistakes, and download your edited PDF privately in your browser.',
    keywords: ['pdf editor', 'edit pdf text', 'change words in pdf', 'edit pdf online free', 'modify pdf text', 'pdf font editor', 'online pdf editor'],
    features: [
      'Click-to-edit any line or word in matching original font',
      'Automatic font family, weight, and size detection',
      'Add new custom text boxes anywhere on the document',
      'Whiteout and redaction eraser tool',
      'Multi-page PDF document editing and pagination',
      '100% private in-browser editing — files never leave your device'
    ],
    howToSteps: [
      { step: 1, title: 'Upload your PDF', description: 'Select or drag-and-drop the PDF document you want to edit.' },
      { step: 2, title: 'Click on text to edit', description: 'Click directly on any line or word on the document. An editable box will appear with the matching font.' },
      { step: 3, title: 'Add text or whiteout', description: 'Use the toolbar to drop new text boxes or whiteout unwanted information.' },
      { step: 4, title: 'Download edited PDF', description: 'Click Download Edited PDF to save your updated document instantly.' }
    ],
    faqs: [
      {
        question: 'Will the edited text match the original PDF font?',
        answer: 'Yes! QuickVero inspects the underlying typography and automatically applies the matching font family (Serif, Sans-serif, Monospace), font size, and bold/italic weight so your changes blend in naturally.'
      },
      {
        question: 'Can I add new text boxes anywhere on the page?',
        answer: 'Yes, select the "Add Text" tool from the top bar and click anywhere on the page to insert new text with customizable font size and colors.'
      },
      {
        question: 'Is my confidential document secure?',
        answer: 'Absolutely. All PDF rendering, editing, and saving happens 100% client-side inside your browser. No files are ever sent to any remote server.'
      }
    ]
  },
  {
    id: 'pdf-compressor',
    name: 'PDF Compressor',
    slug: 'pdf-compressor',
    category: 'pdf',
    route: '/tools/pdf-compressor',
    shortDescription: 'Reduce PDF file size while keeping text and graphics readable.',
    description: 'Compress heavy PDF documents, contracts, scan reports, and eBooks to easily attach them to emails and government portal submissions.',
    icon: 'FileCheck',
    supportedFormats: ['application/pdf'],
    maxFileSizeMB: 100,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'PDF Compressor Online - Reduce PDF File Size | QuickVero',
    seoDescription: 'Compress PDF files online for free with QuickVero. Reduce PDF file size for email attachments and online forms without losing readability.',
    keywords: ['pdf compressor', 'compress pdf', 'reduce pdf size', 'shrink pdf', 'pdf optimizer'],
    features: [
      'Preset compression levels (Extreme, Recommended, High Quality)',
      'Image DPI downsampling',
      'Removal of duplicate font descriptors and metadata',
      'Clean text and vector retention'
    ],
    howToSteps: [
      { step: 1, title: 'Upload PDF', description: 'Drag and drop your PDF document.' },
      { step: 2, title: 'Select compression mode', description: 'Choose between Maximum compression (smallest size) or High quality.' },
      { step: 3, title: 'Compress PDF', description: 'Execute the optimization algorithm.' },
      { step: 4, title: 'Download Document', description: 'Download your compact, email-ready PDF.' }
    ],
    faqs: [
      { question: 'Will text inside the PDF stay clear and searchable?', answer: 'Yes! Vector text and fonts are preserved intact; the compression focuses on downsampling embedded images and unneeded structural objects.' },
      { question: 'Can I compress password-protected PDFs?', answer: 'You must first remove the password before uploading for compression.' }
    ]
  },
  {
    id: 'compress-pdf-to-100kb',
    name: 'Compress PDF to 100KB',
    slug: 'compress-pdf-to-100kb',
    category: 'pdf',
    route: '/tools/compress-pdf-to-100kb',
    shortDescription: 'Reduce PDF document size to 100KB or less for online portal upload.',
    description: 'Compress PDF documents to under 100KB online for free. Ideal for 10th/12th marksheets, caste certificates, domicile, income certificates, and job application uploads.',
    icon: 'FileText',
    supportedFormats: ['application/pdf'],
    maxFileSizeMB: 50,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'Compress PDF to 100KB Online Free - PDF Document Reducer | QuickVero',
    seoDescription: 'Compress PDF to 100KB online for free with QuickVero. Reduce marksheet, certificate, and document PDF size below 100KB for government portals.',
    keywords: ['compress pdf to 100kb', 'reduce pdf size to 100kb', 'pdf compressor 100kb online', 'compress pdf below 100kb for ssc', 'reduce marksheet pdf size'],
    features: [
      'Document clarity preserved with clean text',
      'Perfect for marksheets, caste certificates & diplomas',
      '100% In-browser security — documents never uploaded to any server',
      'Instant download with no watermarks or fees'
    ],
    howToSteps: [
      { step: 1, title: 'Upload PDF', description: 'Select your PDF document or certificate.' },
      { step: 2, title: 'Choose 100KB Compression', description: 'Our smart algorithm optimizes images and fonts to stay below 100KB.' },
      { step: 3, title: 'Download File', description: 'Download and upload to your portal.' }
    ],
    faqs: [
      { question: 'Will my marksheet details still be legible?', answer: 'Yes! Text, roll numbers, and official signatures remain crisp and readable.' }
    ]
  },
  {
    id: 'compress-pdf-to-200kb',
    name: 'Compress PDF to 200KB',
    slug: 'compress-pdf-to-200kb',
    category: 'pdf',
    route: '/tools/compress-pdf-to-200kb',
    shortDescription: 'Compress PDF files to 200KB or below with sharp text.',
    description: 'Compress PDF files to 200KB online for free. Keep text crisp and readable while fitting under college admission and job application file size caps.',
    icon: 'FileText',
    supportedFormats: ['application/pdf'],
    maxFileSizeMB: 50,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'Compress PDF to 200KB Online Free - Fast Document Compressor | QuickVero',
    seoDescription: 'Compress PDF to 200KB online for free with QuickVero. Optimize large PDF documents to under 200KB without software installation.',
    keywords: ['compress pdf to 200kb', 'reduce pdf size to 200kb', 'pdf compressor 200kb', 'compress pdf under 200kb online'],
    features: [
      'Balanced 200KB document compression',
      'Crisp text rendering and multi-page support',
      '100% Private local processing on your device',
      'Free unlimited usage'
    ],
    howToSteps: [
      { step: 1, title: 'Select PDF', description: 'Upload multi-page or single-page PDF.' },
      { step: 2, title: 'Optimize to 200KB', description: 'Execute fast client-side compression.' },
      { step: 3, title: 'Download PDF', description: 'Instant download.' }
    ],
    faqs: [
      { question: 'Can I compress multi-page documents to 200KB?', answer: 'Yes, multi-page PDFs are fully supported and compressed evenly.' }
    ]
  },
  {
    id: 'compress-pdf-to-500kb',
    name: 'Compress PDF to 500KB',
    slug: 'compress-pdf-to-500kb',
    category: 'pdf',
    route: '/tools/compress-pdf-to-500kb',
    shortDescription: 'Compress large PDF files to 500KB or less for official uploads.',
    description: 'Compress PDF files to 500KB online for free. Tailored for EPFO claim document uploads, High Court court cases, Income Tax portal attachments, Passport Seva documents, and university thesis filings.',
    icon: 'FileText',
    supportedFormats: ['application/pdf'],
    maxFileSizeMB: 80,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'Compress PDF to 500KB Online Free - For EPFO, Passport & Legal Portals | QuickVero',
    seoDescription: 'Compress PDF to 500KB online free with QuickVero. Reduce document PDF size under 500KB for EPFO, Passport Seva, Income Tax, and official government portals.',
    keywords: ['compress pdf to 500kb', 'reduce pdf size to 500kb', 'pdf compressor 500kb online free', 'compress pdf under 500kb for epfo', 'compress pdf to 500kb for passport', 'resize pdf to 500kb without losing quality', 'compress pdf to 500kb free online'],
    features: [
      'Engineered for EPFO, Passport & High Court 500KB upload caps',
      'Lossless font embedding and multi-page integrity',
      '100% In-browser security — confidential documents never leave your PC',
      'No email, registration, watermarks, or daily quotas'
    ],
    howToSteps: [
      { step: 1, title: 'Upload PDF Document', description: 'Select your scanned certificates, passbook, or legal paperwork.' },
      { step: 2, title: 'Compress to 500KB', description: 'Our engine compresses stream data and embedded pictures below 500KB.' },
      { step: 3, title: 'Download File', description: 'Download your optimized PDF and submit to EPFO or govt portal without errors.' }
    ],
    faqs: [
      { question: 'Is this 500KB tool compatible with EPFO claim portal uploads?', answer: 'Yes! EPFO requires member passbook and cheque scans to be strictly under 500KB. QuickVero produces files that pass EPFO checks seamlessly.' },
      { question: 'Will multi-page legal PDFs lose text clarity?', answer: 'No, vector text and stamp marks remain sharp and readable.' }
    ]
  },
  {
    id: 'jpg-to-pdf',
    name: 'JPG to PDF',
    slug: 'jpg-to-pdf',
    category: 'pdf',
    route: '/tools/jpg-to-pdf',
    shortDescription: 'Convert photos and scans into a clean PDF document.',
    description: 'Combine single or multiple JPG and PNG images into a clean, multi-page PDF document. 100% processed in your browser using jsPDF.',
    icon: 'FileSpreadsheet',
    supportedFormats: ['image/jpeg', 'image/png', 'image/webp'],
    maxFileSizeMB: 50,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'JPG to PDF Converter Online - Fast & In - Browser | QuickVero',
    seoDescription: 'Convert single or multiple JPG/PNG images to a multi-page PDF document online with QuickVero. 100% private in-browser conversion with zero server uploads.',
    keywords: ['jpg to pdf', 'convert jpg to pdf', 'images to pdf', 'multiple images to pdf', 'photo to pdf', 'picture to pdf'],
    features: [
      'Generates standard ISO-compliant PDF',
      'Supports single or multiple images (batch convert to multi-page PDF)',
      'Automatic page orientation detection (Portrait/Landscape)',
      'Reorder images before converting',
      '100% in-browser processing with zero server transmission',
      'High-resolution output'
    ],
    howToSteps: [
      { step: 1, title: 'Upload images', description: 'Select 1 or multiple JPG, PNG, or WebP images from your device.' },
      { step: 2, title: 'Organize & Orient', description: 'Rearrange page order and choose Auto, Portrait, or Landscape.' },
      { step: 3, title: 'Generate PDF', description: 'Package all selected photos into a unified PDF document.' },
      { step: 4, title: 'Download PDF', description: 'Save your PDF document immediately.' }
    ],
    faqs: [
      { question: 'Is my document private?', answer: 'Yes! The PDF is assembled 100% locally in your web browser via JavaScript. Not a single pixel is uploaded to any server.' }
    ]
  },
  {
    id: 'pdf-to-jpg',
    name: 'PDF to JPG',
    slug: 'pdf-to-jpg',
    category: 'pdf',
    route: '/tools/pdf-to-jpg',
    shortDescription: 'Extract PDF pages as high-resolution JPG images.',
    description: 'Convert each page of a PDF document into crisp JPG image files. Perfect for embedding slides into presentations or posting documents online.',
    icon: 'FileImage',
    supportedFormats: ['application/pdf'],
    maxFileSizeMB: 80,
    engine: 'browser',
    isPopular: false,
    seoTitle: 'PDF to JPG Converter Online - Extract PDF Pages | QuickVero',
    seoDescription: 'Convert PDF pages into high-resolution JPG images online with QuickVero. Clean, fast, and high DPI extraction.',
    keywords: ['pdf to jpg', 'convert pdf to image', 'extract pdf pages', 'pdf to picture'],
    features: ['High DPI rasterization (150 DPI / 300 DPI)', 'Export individual pages or ZIP bundle', 'Sharp font rendering'],
    howToSteps: [
      { step: 1, title: 'Upload PDF', description: 'Select your PDF document.' },
      { step: 2, title: 'Select DPI Quality', description: 'Choose standard or high-resolution extraction.' },
      { step: 3, title: 'Download JPGs', description: 'Download pages as individual images or a ZIP archive.' }
    ],
    faqs: [
      { question: 'What resolution are the extracted JPGs?', answer: 'Standard is 150 DPI (great for web and screens) and High is 300 DPI (suitable for printing).' }
    ]
  },
  {
    id: 'merge-pdf',
    name: 'Merge PDF',
    slug: 'merge-pdf',
    category: 'pdf',
    route: '/tools/merge-pdf',
    shortDescription: 'Combine multiple PDF documents into a single unified file.',
    description: 'Merge separate PDF reports, invoices, chapters, or receipts into one single well-ordered PDF document.',
    icon: 'Layers',
    supportedFormats: ['application/pdf'],
    maxFileSizeMB: 100,
    engine: 'browser',
    isPopular: false,
    seoTitle: 'Merge PDF Online - Combine Multiple PDFs into One | QuickVero',
    seoDescription: 'Combine multiple PDF files into one document online for free with QuickVero. Easy drag-and-drop reordering.',
    keywords: ['merge pdf', 'combine pdf', 'join pdf files', 'pdf merger'],
    features: ['Drag-and-drop file reordering', 'Combines multiple PDFs in your chosen order', 'Fast document stitching'],
    howToSteps: [
      { step: 1, title: 'Upload PDFs', description: 'Select two or more PDF files.' },
      { step: 2, title: 'Reorder pages', description: 'Arrange files in the exact order you want them merged.' },
      { step: 3, title: 'Download Combined PDF', description: 'Save your merged document.' }
    ],
    faqs: [
      { question: 'Is there a limit on how many PDFs I can merge?', answer: 'You can merge up to 20 PDF files simultaneously.' }
    ]
  },
  {
    id: 'split-pdf',
    name: 'Split PDF',
    slug: 'split-pdf',
    category: 'pdf',
    route: '/tools/split-pdf',
    shortDescription: 'Extract specific pages or page ranges from a PDF.',
    description: 'Split a large PDF document into separate single-page files or extract a custom range of pages (e.g. pages 3–7) into a new document.',
    icon: 'Scissors',
    supportedFormats: ['application/pdf'],
    maxFileSizeMB: 100,
    engine: 'browser',
    isPopular: false,
    seoTitle: 'Split PDF Online - Extract Pages from PDF | QuickVero',
    seoDescription: 'Split PDF files and extract individual pages or custom page ranges online with QuickVero.',
    keywords: ['split pdf', 'extract pdf pages', 'separate pdf', 'cut pdf'],
    features: ['Custom page range extraction (e.g., 1-5, 8, 11-14)', 'Split every single page into separate files', 'Visual thumbnail page selector'],
    howToSteps: [
      { step: 1, title: 'Upload PDF', description: 'Upload the PDF document you want to split.' },
      { step: 2, title: 'Specify Page Range', description: 'Enter the page numbers you wish to extract.' },
      { step: 3, title: 'Download Split PDF', description: 'Save your new targeted PDF file.' }
    ],
    faqs: [
      { question: 'Can I extract non-consecutive pages?', answer: 'Yes, you can enter comma-separated ranges like "1-3, 5, 8-10".' }
    ]
  },

  {
    id: 'word-to-pdf',
    name: 'Word to PDF',
    slug: 'word-to-pdf',
    category: 'pdf',
    route: '/tools/word-to-pdf',
    shortDescription: 'Convert .docx Word documents to PDF in one click.',
    description: 'Convert Microsoft Word (.docx) documents to clean, share-ready PDF files instantly. Text, headings, tables, and basic formatting are preserved. 100% in-browser — your documents are never uploaded to any server.',
    icon: 'FileText',
    supportedFormats: ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', '.docx'],
    maxFileSizeMB: 30,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'Word to PDF Converter Online Free - Convert DOCX to PDF | QuickVero',
    seoDescription: 'Convert Word documents (.docx) to PDF online for free with QuickVero. Fast, private in-browser conversion — no sign-up, no upload required.',
    keywords: ['word to pdf', 'docx to pdf', 'convert word to pdf online free', 'microsoft word to pdf', 'docx converter'],
    features: [
      'Supports .docx (Microsoft Word 2007+)',
      'Preserves headings, paragraphs, tables, and bold/italic formatting',
      '100% Client-Side — documents never leave your browser',
      'No watermark, no sign-up, instant download',
      'Works on mobile, tablet, and desktop'
    ],
    howToSteps: [
      { step: 1, title: 'Upload Word File', description: 'Click to upload or drag & drop your .docx file.' },
      { step: 2, title: 'Click Convert', description: 'Our in-browser engine renders your document instantly.' },
      { step: 3, title: 'Download PDF', description: 'Save your clean, formatted PDF file.' }
    ],
    faqs: [
      { question: 'Is my Word document safe?', answer: 'Yes! Your document is processed 100% locally in your browser. It is never sent to any external server.' },
      { question: 'What Word formats are supported?', answer: 'Currently .docx (Office Open XML) files are supported. This covers all Microsoft Word 2007 and later versions.' }
    ]
  },

  {
    id: 'excel-to-pdf',
    name: 'Excel to PDF',
    slug: 'excel-to-pdf',
    category: 'pdf',
    route: '/tools/excel-to-pdf',
    shortDescription: 'Convert Excel spreadsheets to clean, printable PDF documents.',
    description: 'Convert Microsoft Excel (.xlsx, .xls) spreadsheets to PDF in your browser. All sheets are rendered as clean, styled tables in a single PDF — no data ever leaves your device.',
    icon: 'Table',
    supportedFormats: [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel',
      '.xlsx',
      '.xls'
    ],
    maxFileSizeMB: 20,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'Excel to PDF Converter Online Free - Convert XLSX to PDF | QuickVero',
    seoDescription: 'Convert Excel spreadsheets (.xlsx, .xls) to PDF online for free with QuickVero. All sheets preserved as clean tables — 100% private, in-browser conversion.',
    keywords: ['excel to pdf', 'xlsx to pdf', 'xls to pdf', 'convert excel to pdf online free', 'spreadsheet to pdf'],
    features: [
      'Supports .xlsx and .xls (all Excel versions)',
      'All worksheets converted — each sheet on its own section',
      'Clean striped table design for easy reading',
      '100% Client-Side — your data never leaves your browser',
      'No watermark, no sign-up, instant download'
    ],
    howToSteps: [
      { step: 1, title: 'Upload Excel File', description: 'Click to upload or drag & drop your .xlsx or .xls file.' },
      { step: 2, title: 'Click Convert', description: 'Your spreadsheet is read and rendered as tables in your browser.' },
      { step: 3, title: 'Download PDF', description: 'Save the clean PDF with all your sheets.' }
    ],
    faqs: [
      { question: 'Is my spreadsheet data safe?', answer: 'Absolutely. Your Excel file is processed entirely locally in your browser. No data is ever sent to any server.' },
      { question: 'What if my Excel file has multiple sheets?', answer: 'All sheets are included! Each sheet appears as a clearly labelled section with its data in a clean table.' }
    ]
  },

  {
    id: 'pdf-to-word',
    name: 'PDF to Word',
    slug: 'pdf-to-word',
    category: 'pdf',
    route: '/tools/pdf-to-word',
    shortDescription: 'Convert PDF files to editable Microsoft Word (.docx) documents.',
    description: 'Convert PDF documents to editable Microsoft Word (.docx) files online for free. Extracts text, tables, fonts, and headings accurately so you can edit your documents effortlessly.',
    icon: 'FileText',
    supportedFormats: ['application/pdf', '.pdf'],
    maxFileSizeMB: 50,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'PDF to Word Converter Online Free - Convert PDF to DOCX | QuickVero',
    seoDescription: 'Convert PDF to Word online for free with QuickVero. Turn any PDF into an editable Microsoft Word document (.docx) with original formatting preserved.',
    keywords: ['pdf to word', 'convert pdf to word', 'pdf to docx', 'pdf to word converter online free', 'edit pdf in word'],
    features: [
      'Extracts editable text, paragraphs, and headings',
      'Preserves tables, lists, and document structure',
      'Outputs clean .docx format compatible with all Word versions',
      'No watermark, no registration, instant download',
      'Secure & private document processing'
    ],
    howToSteps: [
      { step: 1, title: 'Upload PDF File', description: 'Select or drag & drop your PDF document.' },
      { step: 2, title: 'Convert', description: 'Click Convert to transform PDF pages into Word format.' },
      { step: 3, title: 'Download DOCX', description: 'Download and edit your Word file in Microsoft Office or Google Docs.' }
    ],
    faqs: [
      { question: 'Can I edit the converted Word document?', answer: 'Yes! The output is a standard Microsoft Word (.docx) file that you can edit, format, and save in MS Word, Google Docs, or LibreOffice.' },
      { question: 'Will my formatting and fonts stay intact?', answer: 'Yes, our high-fidelity engine reconstructs paragraphs, headings, bullet points, and tables to mirror the original PDF layout.' }
    ]
  },

  {
    id: 'pdf-to-excel',
    name: 'PDF to Excel',
    slug: 'pdf-to-excel',
    category: 'pdf',
    route: '/tools/pdf-to-excel',
    shortDescription: 'Extract tables and data from PDF into editable Excel (.xlsx) sheets.',
    description: 'Convert PDF bank statements, invoices, receipts, and tabular reports into editable Microsoft Excel spreadsheets (.xlsx) instantly. Formats rows, columns, and numbers accurately.',
    icon: 'FileSpreadsheet',
    supportedFormats: ['application/pdf', '.pdf'],
    maxFileSizeMB: 30,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'PDF to Excel Converter Online Free - Extract PDF to XLSX | QuickVero',
    seoDescription: 'Convert PDF tables and reports into editable Microsoft Excel spreadsheets (.xlsx) online for free with QuickVero. Clean row and column extraction.',
    keywords: ['pdf to excel', 'convert pdf to excel', 'pdf to xlsx', 'pdf to spreadsheet', 'extract table from pdf to excel'],
    features: [
      'Accurate table and column extraction',
      'Extracts numbers, financial statements, and receipts into cells',
      'Outputs standard .xlsx format compatible with Excel and Google Sheets',
      'No watermark, 100% free with instant download',
      'Preserves multi-page tables seamlessly'
    ],
    howToSteps: [
      { step: 1, title: 'Upload PDF Document', description: 'Upload your PDF containing tables, receipts, or data.' },
      { step: 2, title: 'Extract Data', description: 'Click Convert to automatically detect and extract tables.' },
      { step: 3, title: 'Download Excel File', description: 'Download your clean .xlsx spreadsheet ready for formulas and analysis.' }
    ],
    faqs: [
      { question: 'Can I convert multi-page PDF bank statements to Excel?', answer: 'Yes! Multi-page PDFs are extracted sequentially into your spreadsheet so all your transaction rows appear in order.' },
      { question: 'Are numbers formatted properly for Excel formulas?', answer: 'Yes, numeric values are parsed cleanly so you can immediately run SUM, AVERAGE, and other Excel formulas.' }
    ]
  },

  {
    id: 'rotate-pdf',
    name: 'Rotate PDF',
    slug: 'rotate-pdf',
    category: 'pdf',
    route: '/tools/rotate-pdf',
    shortDescription: 'Rotate PDF pages by 90, 180, or 270 degrees clockwise.',
    description: 'Rotate PDF pages permanently online for free. Fix upside-down scans, adjust orientation between portrait and landscape, and download a properly oriented PDF instantly in your browser.',
    icon: 'RotateCw',
    supportedFormats: ['application/pdf', '.pdf'],
    maxFileSizeMB: 100,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'Rotate PDF Online Free - Turn PDF Pages 90, 180, 270 Degrees | QuickVero',
    seoDescription: 'Rotate PDF pages online for free with QuickVero. Permanently rotate PDF 90 degrees clockwise, counterclockwise, or 180 degrees flip. 100% private, no sign-up.',
    keywords: ['rotate pdf', 'turn pdf pages', 'rotate pdf 90 degrees', 'fix upside down pdf', 'rotate pdf permanently online'],
    features: [
      'Rotate 90° clockwise, 180° flip, or 270° counterclockwise',
      'Rotates all pages permanently in high resolution',
      '100% Client-side processing — documents never leave your browser',
      'Instant download with zero watermarks',
      'Preserves original PDF quality, fonts, and hyperlinks'
    ],
    howToSteps: [
      { step: 1, title: 'Upload PDF', description: 'Select or drag & drop your PDF file.' },
      { step: 2, title: 'Choose Rotation Angle', description: 'Select 90° Right, 180° Flip, or 90° Left.' },
      { step: 3, title: 'Rotate & Download', description: 'Click Rotate PDF and instantly download your corrected document.' }
    ],
    faqs: [
      { question: 'Will rotating my PDF reduce text or photo quality?', answer: 'No! The rotation modifies page viewport orientation metadata without re-encoding or rasterizing your content. Everything remains crystal clear.' },
      { question: 'Is my document uploaded to any server?', answer: 'No, all rotation takes place 100% locally in your web browser.' }
    ]
  },

  {
    id: 'protect-pdf',
    name: 'Protect PDF',
    slug: 'protect-pdf',
    category: 'pdf',
    route: '/tools/protect-pdf',
    shortDescription: 'Encrypt PDF files with a secure password to prevent unauthorized access.',
    description: 'Protect sensitive PDF documents with robust password encryption online. Add a secure password to prevent unauthorized viewing, printing, or copying of contracts, financial statements, and confidential records.',
    icon: 'Lock',
    supportedFormats: ['application/pdf', '.pdf'],
    maxFileSizeMB: 50,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'Protect PDF Online Free - Password Protect PDF | QuickVero',
    seoDescription: 'Encrypt and password protect your PDF files online for free with QuickVero. Lock confidential documents, contracts, and financial records with secure encryption.',
    keywords: ['protect pdf', 'password protect pdf', 'encrypt pdf', 'lock pdf with password', 'secure pdf online'],
    features: [
      'Standard 128-bit / 256-bit AES PDF encryption',
      'Prevents unauthorized opening, printing, and copying',
      'Requires password prompt across all PDF viewers (Adobe Acrobat, Chrome, Preview)',
      'Free, fast, and simple to use',
      'No registration or personal details required'
    ],
    howToSteps: [
      { step: 1, title: 'Upload PDF Document', description: 'Upload the PDF you want to password protect.' },
      { step: 2, title: 'Enter Password', description: 'Type and confirm your desired confidential password.' },
      { step: 3, title: 'Download Protected PDF', description: 'Download your encrypted PDF file immediately.' }
    ],
    faqs: [
      { question: 'What happens if I forget the password?', answer: 'Because standard PDF encryption is secure, you will not be able to open the document without the password. Be sure to note it down safely!' },
      { question: 'Will this password work on mobile and Mac Preview?', answer: 'Yes, the encryption follows standard PDF specifications and will prompt for a password in Adobe Acrobat, Apple Preview, Google Chrome, and iOS/Android viewers.' }
    ]
  },

  {
    id: 'unlock-pdf',
    name: 'Unlock PDF',
    slug: 'unlock-pdf',
    category: 'pdf',
    route: '/tools/unlock-pdf',
    shortDescription: 'Remove password and restrictions from protected PDF documents.',
    description: 'Unlock password-protected PDF documents online for free. Remove view passwords and editing/printing restrictions so you can freely read, edit, print, and share your PDF without entering a password every time.',
    icon: 'Unlock',
    supportedFormats: ['application/pdf', '.pdf'],
    maxFileSizeMB: 50,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'Unlock PDF Online Free - Remove PDF Password & Restrictions | QuickVero',
    seoDescription: 'Unlock password protected PDF files online for free with QuickVero. Remove owner password and restrictions to view, edit, and print freely.',
    keywords: ['unlock pdf', 'remove pdf password', 'decrypt pdf', 'pdf password remover', 'unprotect pdf'],
    features: [
      'Removes passwords and permission locks permanently',
      'Enables printing, copying, and editing restrictions',
      'Produces clean, standard unencrypted PDF',
      'Fast online decryption',
      'Instant download without watermarks'
    ],
    howToSteps: [
      { step: 1, title: 'Upload Locked PDF', description: 'Select your encrypted or restricted PDF file.' },
      { step: 2, title: 'Provide Password', description: 'Enter the password to authenticate and remove encryption.' },
      { step: 3, title: 'Download Unlocked PDF', description: 'Save your open PDF file.' }
    ],
    faqs: [
      { question: 'Do I need to know the password to unlock the PDF?', answer: 'For standard user-password protected documents, entering the password once decrypts the file permanently so you never need to type it again.' }
    ]
  },

  {
    id: 'add-watermark-to-pdf',
    name: 'Add Watermark to PDF',
    slug: 'add-watermark-to-pdf',
    category: 'pdf',
    route: '/tools/add-watermark-to-pdf',
    shortDescription: 'Stamp custom text watermarks like CONFIDENTIAL or DRAFT onto PDF.',
    description: 'Add custom text watermarks to your PDF documents online for free. Choose custom text like CONFIDENTIAL, DRAFT, SAMPLE, or your brand name with adjustable opacity, angle, font size, and color across all pages.',
    icon: 'Stamp',
    supportedFormats: ['application/pdf', '.pdf'],
    maxFileSizeMB: 100,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'Add Watermark to PDF Online Free - Stamp Text on PDF | QuickVero',
    seoDescription: 'Add text watermark to PDF documents online for free with QuickVero. Stamp CONFIDENTIAL, DRAFT, or custom text with adjustable angle, opacity, and color in your browser.',
    keywords: ['add watermark to pdf', 'watermark pdf online', 'stamp pdf', 'confidential watermark pdf', 'draft watermark pdf'],
    features: [
      'Custom text stamping with one-click presets (CONFIDENTIAL, DRAFT, SAMPLE)',
      'Adjustable rotation angle (45° diagonal, horizontal, vertical)',
      'Opacity control from subtle 10% to prominent 90%',
      'Custom color picker for bold or delicate branding',
      '100% in-browser processing with zero server uploads'
    ],
    howToSteps: [
      { step: 1, title: 'Upload PDF', description: 'Select or drag & drop your PDF file.' },
      { step: 2, title: 'Customize Watermark', description: 'Enter text, pick angle, opacity, and color.' },
      { step: 3, title: 'Apply & Download', description: 'Download your stamped PDF document.' }
    ],
    faqs: [
      { question: 'Does the watermark appear on every page?', answer: 'Yes! The watermark is automatically stamped onto all pages in the document uniformly.' },
      { question: 'Can the watermark be removed easily by others?', answer: 'The watermark is embedded directly into the PDF content stream, making it permanent for regular viewers and printers.' }
    ]
  },

  {
    id: 'add-page-numbers-to-pdf',
    name: 'Add Page Numbers to PDF',
    slug: 'add-page-numbers-to-pdf',
    category: 'pdf',
    route: '/tools/add-page-numbers-to-pdf',
    shortDescription: 'Insert clean page numbers and headers/footers into PDF documents.',
    description: 'Add page numbers to PDF documents online for free. Choose numbering styles like "Page 1 of 12" or "1 of 12" and customize position (bottom-center, bottom-right, top-right) with clean typography.',
    icon: 'Hash',
    supportedFormats: ['application/pdf', '.pdf'],
    maxFileSizeMB: 100,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'Add Page Numbers to PDF Online Free - Number PDF Pages | QuickVero',
    seoDescription: 'Add page numbers to PDF documents online for free with QuickVero. Number pages easily with custom positions (bottom-center, bottom-right) and formats in your browser.',
    keywords: ['add page numbers to pdf', 'number pdf pages', 'pdf pagination', 'insert page numbers pdf online', 'pdf page numbering'],
    features: [
      'Flexible numbering styles: "Page X of Y", "X of Y", "Page X", "X"',
      '5 position presets (Bottom Center, Bottom Right, Bottom Left, Top Right, Top Center)',
      'Adjustable font size and professional margins',
      '100% Client-side processing — works completely offline in your browser',
      'Instant download with zero watermarks'
    ],
    howToSteps: [
      { step: 1, title: 'Upload PDF', description: 'Select the PDF document you want to number.' },
      { step: 2, title: 'Select Position & Style', description: 'Choose your desired placement and numbering format.' },
      { step: 3, title: 'Download Numbered PDF', description: 'Save your paginated PDF document instantly.' }
    ],
    faqs: [
      { question: 'Will page numbers overlap my document text?', answer: 'Page numbers are placed in standard margin areas (bottom or top edge) to keep your main body content clear.' },
      { question: 'Does it update the total page count automatically?', answer: 'Yes, if you choose "Page X of Y" or "X of Y", it calculates the exact total page count of your PDF.' }
    ]
  },

  {
    id: 'remove-pdf-pages',
    name: 'Remove PDF Pages',
    slug: 'remove-pdf-pages',
    category: 'pdf',
    route: '/tools/remove-pdf-pages',
    shortDescription: 'Delete unwanted pages or blank sheets from PDF files online.',
    description: 'Delete specific pages from a PDF document online for free. Remove blank pages, outdated sections, cover sheets, or confidential appendices by entering page numbers or ranges.',
    icon: 'Trash2',
    supportedFormats: ['application/pdf', '.pdf'],
    maxFileSizeMB: 100,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'Remove PDF Pages Online Free - Delete Pages from PDF | QuickVero',
    seoDescription: 'Delete pages from PDF documents online for free with QuickVero. Remove unwanted single pages or page ranges in your browser with zero server uploads.',
    keywords: ['remove pdf pages', 'delete pages from pdf', 'cut pages out of pdf', 'remove blank pages pdf', 'delete pdf page online'],
    features: [
      'Delete individual pages or ranges (e.g. 1, 3, 5-8)',
      'Quick presets to delete first or last page',
      '100% In-browser processing — maximum privacy',
      'Preserves resolution and vector typography of remaining pages',
      'Instant download with zero watermarks'
    ],
    howToSteps: [
      { step: 1, title: 'Upload PDF', description: 'Select the PDF you want to remove pages from.' },
      { step: 2, title: 'Specify Pages to Delete', description: 'Enter page numbers or ranges (e.g. 1, 4, 7-9).' },
      { step: 3, title: 'Download Clean PDF', description: 'Save your streamlined PDF document.' }
    ],
    faqs: [
      { question: 'Can I remove multiple non-consecutive pages at once?', answer: 'Yes! Simply separate page numbers with commas, such as "1, 3, 7-10".' },
      { question: 'Does removing pages alter the quality of the remaining document?', answer: 'No! The remaining pages are copied verbatim with identical quality and vector graphics.' }
    ]
  },

  // ================= FILE TOOLS =================
  {
    id: 'hash-generator',
    name: 'Hash Generator',
    slug: 'hash-generator',
    category: 'file',
    route: '/tools/hash-generator',
    shortDescription: 'Generate SHA-256, SHA-512, and MD5 cryptographic hashes.',
    description: 'Compute cryptographic checksums and hashes for any file or text string directly in your browser using the native Web Crypto API.',
    icon: 'ShieldCheck',
    supportedFormats: ['*/*'],
    maxFileSizeMB: 200,
    engine: 'browser',
    isPopular: false,
    seoTitle: 'Hash Generator Online - SHA-256, SHA-512, SHA-1 Checksums | QuickVero',
    seoDescription: 'Generate cryptographic hashes for files and text online with QuickVero. 100% in-browser calculation using the Web Crypto API.',
    keywords: ['hash generator', 'sha256 generator', 'sha512', 'md5 file checksum', 'file hash checker'],
    features: [
      'Supports SHA-256, SHA-512, SHA-384, and SHA-1',
      'Calculates directly from file stream or raw text',
      '100% client-side privacy using window.crypto.subtle',
      'One-click checksum copy to clipboard'
    ],
    howToSteps: [
      { step: 1, title: 'Select File or Enter Text', description: 'Choose any file from your computer or type input text.' },
      { step: 2, title: 'Select Hash Algorithm', description: 'Pick SHA-256 (recommended for security), SHA-512, or SHA-1.' },
      { step: 3, title: 'Copy Result', description: 'Click the copy icon to use the computed hexadecimal digest.' }
    ],
    faqs: [
      { question: 'Why should I verify a file hash?', answer: 'File hashes verify integrity. If a downloaded file matches the developer’s published SHA-256 hash, you know it was not corrupted or tampered with.' },
      { question: 'Can a hash be reversed into the original file?', answer: 'No. Cryptographic hash functions are one-way mathematical operations; it is computationally infeasible to recover the original content from a digest.' }
    ]
  },
  {
    id: 'base64-encoder-decoder',
    name: 'Base64 Encoder / Decoder',
    slug: 'base64-encoder-decoder',
    category: 'file',
    route: '/tools/base64-encoder-decoder',
    shortDescription: 'Encode files or text to Base64 and decode Base64 strings.',
    description: 'Encode images, documents, or raw text into standard RFC 4648 Base64 data URIs, or decode Base64 strings back to original binary files and text.',
    icon: 'Binary',
    supportedFormats: ['*/*'],
    maxFileSizeMB: 20,
    engine: 'browser',
    isPopular: false,
    seoTitle: 'Base64 Encoder & Decoder Online - Files & Text | QuickVero',
    seoDescription: 'Encode and decode Base64 strings and files online with QuickVero. Generates HTML/CSS data URIs in your browser.',
    keywords: ['base64 encoder', 'base64 decoder', 'image to base64', 'data uri generator', 'base64 convert'],
    features: [
      'Bidirectional encoding and decoding',
      'Generate CSS/HTML <img> data URIs',
      'Direct binary file download from decoded strings',
      'Zero server roundtrip'
    ],
    howToSteps: [
      { step: 1, title: 'Choose Mode', description: 'Select either Encode (File/Text -> Base64) or Decode (Base64 -> File/Text).' },
      { step: 2, title: 'Provide Input', description: 'Upload your file or paste your string.' },
      { step: 3, title: 'Copy or Download', description: 'Copy the resulting Base64 string or download the decoded file.' }
    ],
    faqs: [
      { question: 'What is Base64 used for?', answer: 'Base64 represents binary data in an ASCII string format, allowing files like icons to be embedded directly inside HTML, JSON, or CSS without extra HTTP requests.' }
    ]
  },
  {
    id: 'file-size-calculator',
    name: 'File Size Calculator',
    slug: 'file-size-calculator',
    category: 'file',
    route: '/tools/file-size-calculator',
    shortDescription: 'Convert between Bytes, KB, MB, GB, TB & transfer speeds.',
    description: 'Convert data units across binary (KiB, MiB, GiB) and decimal (KB, MB, GB) scales, and estimate exact download and upload times across 4G, 5G, Fiber, and DSL connections.',
    icon: 'Calculator',
    supportedFormats: ['*/*'],
    maxFileSizeMB: 1000,
    engine: 'browser',
    isPopular: false,
    seoTitle: 'File Size Calculator Online - Data Units & Transfer Speed | QuickVero',
    seoDescription: 'Convert between Bytes, KB, MB, GB, TB and calculate download times across internet connection speeds with QuickVero.',
    keywords: ['file size calculator', 'data unit converter', 'download time calculator', 'mb to gb', 'bandwidth speed test'],
    features: [
      'Converts between Bytes, Kilobytes, Megabytes, Gigabytes, and Terabytes',
      'Binary (1024) vs Decimal (1000) base toggle',
      'Estimated transfer times for Gigabit Fiber, 5G, 4G LTE, and broadband'
    ],
    howToSteps: [
      { step: 1, title: 'Enter File Size', description: 'Type an amount and select your starting unit (e.g. 500 MB).' },
      { step: 2, title: 'View Conversions', description: 'Instantly view equivalent values in Bytes, KB, GB, and TB.' },
      { step: 3, title: 'Check Transfer Times', description: 'See how long it will take to download over different networks.' }
    ],
    faqs: [
      { question: 'What is the difference between MB and MiB?', answer: 'Megabytes (MB) use base 10 (1 MB = 1,000,000 bytes) commonly used by storage manufacturers. Mebibytes (MiB) use base 2 (1 MiB = 1,048,576 bytes) used by Windows operating systems.' }
    ]
  },
  {
    id: 'zip-creator',
    name: 'ZIP Creator',
    slug: 'zip-creator',
    category: 'file',
    route: '/tools/zip-creator',
    shortDescription: 'Package multiple files into a single compressed ZIP archive.',
    description: 'Bundle documents, photos, and files into a standard ZIP archive to email them or keep files organized.',
    icon: 'Archive',
    supportedFormats: ['*/*'],
    maxFileSizeMB: 100,
    engine: 'browser',
    isPopular: false,
    seoTitle: 'ZIP Creator Online - Compress Files into ZIP Archive | QuickVero',
    seoDescription: 'Package multiple files into a compressed ZIP file online with QuickVero. Free, simple, and clean.',
    keywords: ['zip creator', 'make zip online', 'create zip archive', 'compress files to zip'],
    features: ['Multi-file selection', 'Zero software installation', 'Standard Deflate compression'],
    howToSteps: [
      { step: 1, title: 'Select Files', description: 'Add all files you want bundled.' },
      { step: 2, title: 'Name ZIP', description: 'Specify the archive name.' },
      { step: 3, title: 'Download Archive', description: 'Download your packaged .zip file.' }
    ],
    faqs: [
      { question: 'Can I unzip this on any computer?', answer: 'Yes, .zip files open natively on Windows, macOS, Linux, iOS, and Android without any extra software.' }
    ]
  },
  {
    id: 'qr-menu-maker',
    name: 'Digital QR Menu Maker',
    slug: 'qr-menu-maker',
    category: 'file',
    route: '/tools/qr-menu-maker',
    shortDescription: 'Create a free digital QR code food menu and printable table standee cards for restaurants and cafes.',
    description: 'Free Digital QR Menu Maker & Standee Generator for restaurants, cafes, food trucks, and hotels. Add dishes with categories, prices, and veg/non-veg tags, generate an instant high-resolution QR code, and download ready-to-print acrylic table standees with zero login required.',
    icon: 'QrCode',
    supportedFormats: ['*/*'],
    maxFileSizeMB: 20,
    engine: 'browser',
    isPopular: true,
    seoTitle: 'Free Digital QR Menu Maker & Table Standee Generator | QuickVero',
    seoDescription: 'Create a contactless digital QR code food menu and printable table standees for your restaurant, cafe, or hotel in 60 seconds. 100% free with QuickVero.',
    keywords: [
      'qr menu maker',
      'restaurant qr code menu',
      'digital food menu generator',
      'free qr menu creator',
      'cafe table standee maker',
      'contactless qr menu',
      'hotel qr menu',
      'print qr menu card'
    ],
    features: [
      'Instant QR code generation linking to a sleek mobile digital menu',
      'Ready-to-print table standee cards (PDF & PNG) for acrylic table holders',
      'Categorized dishes with veg/non-veg tags, prices, and custom badges',
      'Batch import menu from CSV or plain text in seconds',
      '100% Free with zero registration or monthly subscriptions',
      'Fast customer mobile menu with search bar and filter tabs'
    ],
    howToSteps: [
      { step: 1, title: 'Enter Restaurant Details', description: 'Fill in your restaurant name, tagline, address, and phone number.' },
      { step: 2, title: 'Add Dishes & Prices', description: 'Add your dishes with prices, categories, and veg/non-veg tags, or click "Load Sample Cafe" to test.' },
      { step: 3, title: 'Customize Standee Theme', description: 'Choose from Royal Gold, Fresh Emerald, Sapphire Blue, or Print-Friendly Minimal White.' },
      { step: 4, title: 'Download & Display', description: 'Download the print-ready PDF standee to place on tables or counters so customers can scan.' }
    ],
    faqs: [
      {
        question: 'Do customers need to install an app to view the menu?',
        answer: 'No! Customers simply open their regular phone camera or Google Lens, point it at the QR code on the table, and the digital menu opens instantly in their browser.'
      },
      {
        question: 'Is this digital QR menu maker completely free?',
        answer: 'Yes! QuickVero Digital QR Menu Maker is 100% free with no monthly subscription fees, hidden charges, or account login requirements.'
      },
      {
        question: 'Can I print the table standee card on normal paper or acrylic stands?',
        answer: 'Yes! You can download the ready-to-print A5 / 4x6" PDF or high-resolution PNG image and insert it directly into standard acrylic table tents or counter displays.'
      },
      {
        question: 'How do customers filter vegetarian or non-vegetarian dishes?',
        answer: 'The customer mobile menu includes an instant "Veg Only" toggle and category tabs (Starters, Main Course, Beverages, etc.) with real-time search.'
      }
    ]
  }
];

// Attach rich editorial content and expanded FAQs to major tools
for (const tool of TOOLS) {
  if (TOOL_EDITORIALS[tool.id]) {
    tool.editorial = TOOL_EDITORIALS[tool.id].editorial;
    if (TOOL_EDITORIALS[tool.id].faqs && TOOL_EDITORIALS[tool.id].faqs.length > 0) {
      tool.faqs = TOOL_EDITORIALS[tool.id].faqs;
    }
  }
}

export const POPULAR_TOOLS: ToolDefinition[] = TOOLS.filter(t => t.isPopular).slice(0, 8);
