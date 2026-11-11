import os
import json
import csv
from PIL import Image, ImageDraw, ImageFont

OUTPUT_DIR = r"C:\Users\sshin\OneDrive\Desktop\QuickVero_Instagram_Automation"
POSTS_DIR = os.path.join(OUTPUT_DIR, "posts")
os.makedirs(POSTS_DIR, exist_ok=True)

FONT_BOLD_PATH = r"C:\Windows\Fonts\segoeuib.ttf"
FONT_REG_PATH = r"C:\Windows\Fonts\segoeui.ttf"
if not os.path.exists(FONT_BOLD_PATH):
    FONT_BOLD_PATH = r"C:\Windows\Fonts\arialbd.ttf"
if not os.path.exists(FONT_REG_PATH):
    FONT_REG_PATH = r"C:\Windows\Fonts\arial.ttf"

def get_font(size, bold=True):
    path = FONT_BOLD_PATH if bold else FONT_REG_PATH
    try:
        return ImageFont.truetype(path, size)
    except Exception:
        return ImageFont.load_default()

def wrap_text(text, font, max_width, draw):
    words = text.split()
    lines = []
    current_line = []
    for word in words:
        test_line = " ".join(current_line + [word])
        bbox = draw.textbbox((0, 0), test_line, font=font)
        w = bbox[2] - bbox[0]
        if w <= max_width:
            current_line.append(word)
        else:
            if current_line:
                lines.append(" ".join(current_line))
                current_line = [word]
            else:
                lines.append(word)
                current_line = []
    if current_line:
        lines.append(" ".join(current_line))
    return lines

POSTS_DATA = [
    {
        "id": "Day01_Morning",
        "day": 1,
        "time": "10:00 AM IST",
        "platform": "QuickVero",
        "theme": "quickvero",
        "category": "INSTANT AUDIO HACK",
        "brand": "QUICKVERO.IN",
        "hook": "Reel ya Video se Audio Extract karna hai?",
        "sub": "Bina kisi app download ke direct MP3 nikalo in 2 seconds",
        "prob_title": "COMMON PROBLEM",
        "prob": "Shady websites pe virus aate hain ya video compress ho jata hai",
        "sol_title": "QUICKVERO FIX",
        "sol": "320kbps High Bitrate MP3 • Zero Ads • 100% Free & Fast",
        "steps": [
            "Open quickvero.in/tools/audio-extractor",
            "Video file drag-and-drop karo (MP4, MKV, MOV)",
            "Click 'Extract Audio' & instantly MP3 download!"
        ],
        "badges": ["100% Browser Safe", "Zero Signup", "100% Free"],
        "url": "quickvero.in/tools/audio-extractor",
        "cta": "VISIT LINK IN BIO: @QUICKVERO.IN",
        "caption": """Reel ya kisi bhi video ka background sound/song chahiye? 🎵

Ab kisi shady app ya virus wali website pe jaane ki zaroorat nahi hai! QuickVero Audio Extractor se aap kisi bhi video se direct crystal clear MP3 audio extract kar sakte ho — wo bhi sirf 2 seconds me!

Kaise use karein:
1️⃣ quickvero.in/tools/audio-extractor open karo
2️⃣ Video file upload karo
3️⃣ 'Extract Audio' pe tap karo aur instantly download kar lo!

✨ Key Features:
✅ 100% Browser-based (Aapka video kisi server pe upload nahi hota)
✅ 320kbps High Quality Audio Output
✅ Zero Ads, No Watermark, No Signup

🔗 Link in Bio: @quickvero.in
📌 Post ko SAVE kar lo future ke liye aur dosto ke sath share karo!

#quickvero #techhacks #audioextractor #extractaudio #soundextractor #mp3converter #videoeditingtips #reelsaudio #freeonlinetools #techtools #productivityhack #editingtools"""
    },
    {
        "id": "Day01_Evening",
        "day": 1,
        "time": "06:30 PM IST",
        "platform": "SarkariFrame",
        "theme": "sarkari",
        "category": "GOVT EXAM ALERT",
        "brand": "SARKARIFRAME.QUICKVERO.IN",
        "hook": "RRB JE Signature bar-bar Reject ho raha hai?",
        "sub": "Official 140x60 Pixels & 10KB - 20KB me resize karo 1-click me",
        "prob_title": "WHY FORM REJECTS",
        "prob": "Invalid Dimensions ya file size 20KB se jyada hone par form cancel",
        "sol_title": "SARKARIFRAME FIX",
        "sol": "Exact 140x60 px & 15 KB Output — 100% Guaranteed Acceptance",
        "steps": [
            "Open sarkariframe.quickvero.in/signature-resizer",
            "Signature photo select karo",
            "'RRB JE / SSC' preset chuno aur Instant Download karo!"
        ],
        "badges": ["Official Exam Presets", "Private & Offline", "2-Second Export"],
        "url": "sarkariframe.quickvero.in/signature-resizer",
        "cta": "DIRECT TOOL LINK IN BIO: @QUICKVERO.IN",
        "caption": """RRB JE ya SSC me signature upload karte waqt 'Invalid dimensions' error aa raha hai? ⚠️

Har saal hazaron candidates ka online form sirf signature size mismatch ki wajah se reject ho jata hai!

SarkariFrame Signature Resizer se aap apne signature ko exact official standard me set kar sakte ho:
📌 Dimensions: 140 x 60 Pixels
📌 Size: 10 KB to 20 KB (Strict limit)
📌 Format: High Contrast JPG

Kaise karein:
1️⃣ Open sarkariframe.quickvero.in/signature-resizer
2️⃣ Apni signature photo select karo
3️⃣ 'RRB JE / SSC' preset choose karo aur download kar lo!

🔗 Direct Link Bio me hai: @quickvero.in
📌 Apne sabhi friends aur exam groups me share karo taaki kisi ka form reject na ho!

#sarkariframe #rrbje #rrbje2026 #ssccgl #sarkariexam #signatureresizer #photoresizer #sarkarinaukri #railwayexams #formfilling #sscje #sarkariupdate"""
    },
    {
        "id": "Day02_Morning",
        "day": 2,
        "time": "10:00 AM IST",
        "platform": "QuickVero",
        "theme": "quickvero",
        "category": "VIDEO UTILITY HACK",
        "brand": "QUICKVERO.IN",
        "hook": "WhatsApp pe 50MB Video send nahi ho raha?",
        "sub": "Compress any heavy video under 16MB without losing visible quality",
        "prob_title": "COMMON PROBLEM",
        "prob": "WhatsApp 16MB limit error ya poor quality blur compression",
        "sol_title": "QUICKVERO FIX",
        "sol": "Exact 15.8 MB Smart Fit • 100% Clear Audio & Video",
        "steps": [
            "Open quickvero.in/tools/video-compressor",
            "Apni heavy video drop karo",
            "'WhatsApp 16MB' preset select karke download karo!"
        ],
        "badges": ["Shrink upto 85%", "Client-side Privacy", "MP4 & MOV Support"],
        "url": "quickvero.in/tools/video-compressor",
        "cta": "VISIT LINK IN BIO: @QUICKVERO.IN",
        "caption": """WhatsApp pe 50MB ya 100MB ki video bhejne par 'File too large' error aata hai? 📱

Ab kisi ko video bhejte waqt quality compromise karne ki zaroorat nahi hai! QuickVero Video Compressor aapke heavy videos ko smart compression se under 16MB fit kar deta hai without ruining resolution!

Kaise karein:
1️⃣ quickvero.in/tools/video-compressor open karo
2️⃣ Video upload karo
3️⃣ 'WhatsApp 16MB' preset select karo aur 1-click me compress kar lo!

✨ Why QuickVero:
✅ 100% Private (Video aapke browser me hi process hota hai)
✅ No Watermark, No File Limits
✅ Ultra-fast WebAssembly processing

🔗 Link in Bio: @quickvero.in
📌 SAVE this post for your daily messaging workflow!

#quickvero #videocompressor #whatsapptips #techtricks #compressvideo #videoeditinghacks #freewebsite #productivitytool #androidhacks #iphonetips"""
    },
    {
        "id": "Day02_Evening",
        "day": 2,
        "time": "06:30 PM IST",
        "platform": "SarkariFrame",
        "theme": "sarkari",
        "category": "SARKARI PHOTO TOOL",
        "brand": "SARKARIFRAME.QUICKVERO.IN",
        "hook": "SSC CGL & CHSL Photo 20KB-50KB me convert karein!",
        "sub": "Exact 200x230 Pixels & Crisp Clear Face with No Blur",
        "prob_title": "WHY FORM REJECTS",
        "prob": "Cyber cafe me paise barbad ya phone photo 200KB+ hone se reject",
        "sol_title": "SARKARIFRAME FIX",
        "sol": "Exact 35 KB & 200x230 px — Accepted by SSC portal instantly",
        "steps": [
            "Open sarkariframe.quickvero.in/photo-resizer",
            "Passport photo upload karo",
            "'SSC CGL/CHSL' button dabao aur download!"
        ],
        "badges": ["20KB to 50KB Exact", "AI Face Clarity", "100% Free"],
        "url": "sarkariframe.quickvero.in/photo-resizer",
        "cta": "DIRECT TOOL LINK IN BIO: @QUICKVERO.IN",
        "caption": """Cyber cafe jakar photo resize karwane ke ₹50 barbad mat karo! ❌💸

SSC CGL, CHSL, MTS ya Railway form bhar rahe ho? Sarkari portals photo reject kar dete hain agar size 20KB se kam ya 50KB se jyada ho.

SarkariFrame Photo Resizer se ghar baithe phone se 10 second me official standard me convert karo:
📌 Dimensions: 200 x 230 Pixels (Exact SSC format)
📌 File Size: 20 KB to 50 KB strict auto-fit
📌 Clear Face: No pixelation or blurring

Steps:
1️⃣ Open sarkariframe.quickvero.in/photo-resizer
2️⃣ Photo upload karo
3️⃣ SSC preset choose karo aur single tap me download karo!

🔗 Link in Bio: @quickvero.in
📌 SAVE this post and share with candidate friends!

#sarkariframe #ssccgl2026 #sscchsl #sscgd #photoresizer #sarkariexam #formfilling #govtexams #railwayexam #upscexam #candidatehelp"""
    },
    {
        "id": "Day03_Morning",
        "day": 3,
        "time": "10:00 AM IST",
        "platform": "QuickVero",
        "theme": "quickvero",
        "category": "FAST PDF MERGER",
        "brand": "QUICKVERO.IN",
        "hook": "10 alag PDF files ko 1 single PDF me jodna hai?",
        "sub": "Fast & Unlimited PDF Merger in your browser — Zero Watermark",
        "prob_title": "COMMON PROBLEM",
        "prob": "Paid PDF websites 2 files ke baad subscription maangti hain",
        "sol_title": "QUICKVERO FIX",
        "sol": "100% Free & Unlimited • Client-side Privacy • Zero Watermark",
        "steps": [
            "Open quickvero.in/tools/merge-pdf",
            "Apne saare PDF select karo",
            "Drag karke page order set karo aur 'Merge PDF' dabao!"
        ],
        "badges": ["Unlimited Pages", "100% Private", "Instant Download"],
        "url": "quickvero.in/tools/merge-pdf",
        "cta": "VISIT LINK IN BIO: @QUICKVERO.IN",
        "caption": """Office, College ya Job Application ke liye multiple PDFs ko 1 file me merge karna hai? 📄📎

Zyadatar online PDF tools 2 files ke baad paise maangte hain ya unpe apna bada watermark laga dete hain. 

QuickVero Merge PDF 100% Free aur Unlimited hai!
✅ Jitni marzi PDF files merge karo
✅ Drag & Drop karke page order customize karo
✅ Zero Watermark aur Original PDF Quality intact!
✅ Client-side technology: Aapka document kisi server pe nahi jata

Kaise use karein:
1️⃣ quickvero.in/tools/merge-pdf open karo
2️⃣ PDF files upload karo aur arrange karo
3️⃣ 'Merge PDF' pe click karo aur combined file download kar lo!

🔗 Direct link bio me hai: @quickvero.in
📌 Post ko abhi SAVE kar lo!

#quickvero #mergepdf #pdftools #freepdf #collegelife #officehacks #productivitytools #studenttools #techupdates #onlinepdf"""
    },
    {
        "id": "Day03_Evening",
        "day": 3,
        "time": "06:30 PM IST",
        "platform": "SarkariFrame",
        "theme": "sarkari",
        "category": "EXAM TYPING TEST",
        "brand": "SARKARIFRAME.QUICKVERO.IN",
        "hook": "SSC & Court Exam Typing Speed Test karo Free me!",
        "sub": "Real Exam Interface me Live WPM, Accuracy & Backspace check",
        "prob_title": "COMMON MISTAKE",
        "prob": "Typing speed pata nahi hoti aur actual exam hall me fail ho jate hain",
        "sol_title": "SARKARIFRAME FIX",
        "sol": "Hindi & English Exam Mode with Real Official Scorecard",
        "steps": [
            "Open sarkariframe.quickvero.in/typing-test",
            "5-min ya 10-min exam time choose karo",
            "Real exam passage type karo aur live scorecard dekho!"
        ],
        "badges": ["Hindi & English", "Live WPM & Accuracy", "Real Exam Timer"],
        "url": "sarkariframe.quickvero.in/typing-test",
        "cta": "DIRECT TOOL LINK IN BIO: @QUICKVERO.IN",
        "caption": """SSC CGL Tier 2, CHSL, High Court ya Railway Clerk exam me Typing Test qualifying hota hai! ⌨️⚠️

Agar aapki accuracy 95%+ aur speed 35+ WPM nahi hai, to written clear karne ke baad bhi selection ruk sakta hai.

SarkariFrame Live Typing Test aapko exact official exam hall interface deta hai:
✅ Real Govt Exam Passages (Legal, Administrative & General)
✅ Live Net WPM, Gross Speed & Error Percentage
✅ Strict Backspace & Word Highlight toggle
✅ Hindi (Mangal Inscript / Remington) & English modes!

Practice daily at:
🌐 sarkariframe.quickvero.in/typing-test

🔗 Link in Bio: @quickvero.in
📌 Aaj hi apna speed test karo aur score comments me batao!

#sarkariframe #typingtest #ssctyping #ssccgl2026 #courtexam #typingspeed #sarkarinaukri #governmentjob #examtips #hindityping"""
    },
    {
        "id": "Day04_Morning",
        "day": 4,
        "time": "10:00 AM IST",
        "platform": "QuickVero",
        "theme": "quickvero",
        "category": "PRECISE IMAGE RESIZER",
        "brand": "QUICKVERO.IN",
        "hook": "Kisi bhi photo ka size exact KB aur Pixels me set karo!",
        "sub": "Passport size, Instagram square ya custom dimensions in 1-click",
        "prob_title": "COMMON PROBLEM",
        "prob": "Online resizers image ko pixelated aur dhundhla kar dete hain",
        "sol_title": "QUICKVERO FIX",
        "sol": "Smart Bicubic Smoothing • Exact Target File Size in KB",
        "steps": [
            "Open quickvero.in/tools/image-resizer",
            "Image upload karo",
            "Desired width/height/KB dalkar instant download karo!"
        ],
        "badges": ["Exact Dimensions", "File Size Limiter", "Fast Rendering"],
        "url": "quickvero.in/tools/image-resizer",
        "cta": "VISIT LINK IN BIO: @QUICKVERO.IN",
        "caption": """Photo upload karte waqt 'File must be under 100KB' ya 'Dimensions mismatch' ka message aa raha hai? 🖼️⚠️

QuickVero Image Resizer se aap kisi bhi image ka exact pixel dimensions (Width x Height) aur exact file size (KB / MB) manually control kar sakte ho!

✨ Why it's superior:
✅ Bicubic interpolation — No pixelation or blur
✅ Preset buttons for RRB JE, SSC, Passport, and Social Media
✅ 100% Client-side processing — No server upload

Kaise karein:
1️⃣ quickvero.in/tools/image-resizer open karo
2️⃣ Photo upload karo
3️⃣ Dimensions & target KB select karke download karo!

🔗 Link in Bio: @quickvero.in
📌 SAVE this post for future form filling & editing!

#quickvero #imageresizer #photoediting #techhacks #resizepicture #freewebsite #editingtricks #formfilling #utilities"""
    },
    {
        "id": "Day04_Evening",
        "day": 4,
        "time": "06:30 PM IST",
        "platform": "SarkariFrame",
        "theme": "sarkari",
        "category": "NAME & DATE ON PHOTO",
        "brand": "SARKARIFRAME.QUICKVERO.IN",
        "hook": "Govt Form me Photo pe Name & Date (DOP) lagana hai?",
        "sub": "Automatic Candidate Name & Date of Photo stamp in 5 seconds",
        "prob_title": "WHY FORM REJECTS",
        "prob": "Bina Name aur DOP Date ke photo upload karne par form reject",
        "sol_title": "SARKARIFRAME FIX",
        "sol": "Official White Strip with Crisp Bold Font & Custom Date",
        "steps": [
            "Open sarkariframe.quickvero.in/name-date-on-photo",
            "Photo upload karo aur apna Name & Date enter karo",
            "Perfect official stamped photo download karo!"
        ],
        "badges": ["Official White Strip", "Custom DOP Date", "100% Accurate"],
        "url": "sarkariframe.quickvero.in/name-date-on-photo",
        "cta": "DIRECT TOOL LINK IN BIO: @QUICKVERO.IN",
        "caption": """SSC, Police Bharti ya State PSC exams me photo ke neeche candidate ka Name aur Date of Photo (DOP) hona mandatory hota hai! ⚠️

Bina Name/Date wali photo upload karne se form turant REJECT ho jata hai!

Ab Photoshop sikhne ya Cyber cafe jane ki zaroorat nahi:
SarkariFrame Name & Date Generator se 5 seconds me official stamped photo ready karo:
✅ Crisp white nameplate banner at the bottom
✅ Official bold typography
✅ Real exam photo standards

Kaise banayein:
1️⃣ Open sarkariframe.quickvero.in/name-date-on-photo
2️⃣ Photo upload karo
3️⃣ Apna Name aur Photo lene ki Date type karo
4️⃣ 1-click me high quality photo download karo!

🔗 Link in Bio: @quickvero.in
📌 Apne groups me share karo taaki kisi ka form reject na ho!

#sarkariframe #namedatephoto #sarkarinaukri #ssccgl #policebharti #sarkariexam #formreject #candidatehelp #examtips"""
    },
    {
        "id": "Day05_Morning",
        "day": 5,
        "time": "10:00 AM IST",
        "platform": "QuickVero",
        "theme": "quickvero",
        "category": "AUDIO CONVERTER",
        "brand": "QUICKVERO.IN",
        "hook": "WAV, M4A, AAC ko high quality 320kbps MP3 me badlo!",
        "sub": "Fast audio conversion without losing crystal clear sound",
        "prob_title": "COMMON PROBLEM",
        "prob": "Apple M4A ya WhatsApp audio files PC aur car stereo pe play nahi hoti",
        "sol_title": "QUICKVERO FIX",
        "sol": "Universal MP3 format • High fidelity 320kbps crystal sound",
        "steps": [
            "Open quickvero.in/tools/audio-converter",
            "Audio file select karo",
            "Click 'Convert to MP3' aur turant download karo!"
        ],
        "badges": ["320kbps Studio Audio", "All Formats Supported", "Super Fast"],
        "url": "quickvero.in/tools/audio-converter",
        "cta": "VISIT LINK IN BIO: @QUICKVERO.IN",
        "caption": """iPhone Voice Memo ya WhatsApp audio file kisi device pe play nahi ho rahi? 🎵❌

Apple ka M4A format ya WhatsApp ka Opus audio format aksar PC ya car stereo me support nahi karta.

QuickVero Audio Converter se aap kisi bhi audio format ko universally playable 320kbps MP3 me convert kar sakte ho!
✅ Supports: M4A, WAV, AAC, OGG, FLAC to MP3
✅ Studio Quality: 320kbps crisp sound
✅ 100% Free & No File Size Limits

Kaise karein:
1️⃣ quickvero.in/tools/audio-converter open karo
2️⃣ Audio upload karo
3️⃣ 'Convert to MP3' click karo aur download kar lo!

🔗 Direct Link in Bio: @quickvero.in
📌 SAVE this post for future audio editing!

#quickvero #audioconverter #mp3converter #m4atomp3 #wavtomp3 #techhacks #soundediting #musichacks #freewebsite"""
    },
    {
        "id": "Day05_Evening",
        "day": 5,
        "time": "06:30 PM IST",
        "platform": "SarkariFrame",
        "theme": "sarkari",
        "category": "DOCUMENT SIGNER",
        "brand": "SARKARIFRAME.QUICKVERO.IN",
        "hook": "Aadhaar ya Marksheet pe 'Self Attested' & Signature lagana hai?",
        "sub": "Bina print nikaale phone se hi digital signature & date stamp karo",
        "prob_title": "TIME WASTAGE",
        "prob": "Print nikalo, pen se sign karo, fir scan karo — time aur paise barbad",
        "sol_title": "SARKARIFRAME FIX",
        "sol": "100% Paperless • Digital Blue/Black Pen Signature in 10s",
        "steps": [
            "Open sarkariframe.quickvero.in/self-attest",
            "PDF ya JPG document upload karo",
            "Screen pe sign karke 'Self Attested' stamp place karo!"
        ],
        "badges": ["Real Pen Signature", "PDF & Image Support", "100% Secure Offline"],
        "url": "sarkariframe.quickvero.in/self-attest",
        "cta": "DIRECT TOOL LINK IN BIO: @QUICKVERO.IN",
        "caption": """Document verify karwane ke liye bar-bar cyber cafe jakar print aur scan karwana padta hai? 📄🖨️

Sarkari jobs, bank KYC aur college verification me 'Self-Attested' documents upload karne hote hain.

Ab print nikaale bina direct mobile se document self-attest karo:
SarkariFrame Digital Document Signer se:
✅ Document (PDF/JPG) upload karo
✅ Screen par ungli se natural Blue/Black ink signature draw karo
✅ 'Self-Attested' stamp aur date add karo
✅ Download officially signed document ready for submission!

Try it free:
🌐 sarkariframe.quickvero.in/self-attest

🔗 Link in Bio: @quickvero.in
📌 Apne paas SAVE kar lo aur candidate dosto ko share karo!

#sarkariframe #selfattested #digitalsignature #sarkarinaukri #kychelp #pdfsigner #paperless #studenttips #govtexams"""
    },
    {
        "id": "Day06_Morning",
        "day": 6,
        "time": "10:00 AM IST",
        "platform": "QuickVero",
        "theme": "quickvero",
        "category": "WEBP TO JPG FIX",
        "brand": "QUICKVERO.IN",
        "hook": "WebP image download ho gayi jo kahi open nahi ho rahi?",
        "sub": "Convert tricky WebP files into universal JPG / PNG instantly",
        "prob_title": "COMMON PROBLEM",
        "prob": "Editing software aur upload portals WebP file accept nahi karte",
        "sol_title": "QUICKVERO FIX",
        "sol": "Clean JPG output with original clarity & vivid colors",
        "steps": [
            "Open quickvero.in/tools/webp-to-jpg",
            "WebP images upload karo (Batch supported)",
            "Click 'Convert All to JPG' aur turant download karo!"
        ],
        "badges": ["Batch Conversion", "Zero Quality Loss", "Universal JPG"],
        "url": "quickvero.in/tools/webp-to-jpg",
        "cta": "VISIT LINK IN BIO: @QUICKVERO.IN",
        "caption": """Internet se photo download karo to .webp format me save ho jati hai jo Photoshop ya kisi portal me open hi nahi hoti! 😡

WebP modern web ke liye acha hai, lekin sharing aur printing ke liye JPG hi standard hai.

QuickVero WebP to JPG Converter se 1 second me convert karo:
✅ 100% Quality Preservation
✅ Batch Conversion (Ek sath 20+ photos convert karo)
✅ No Watermark, No Sign-up

Kaise karein:
1️⃣ quickvero.in/tools/webp-to-jpg open karo
2️⃣ WebP image drop karo
3️⃣ 'Convert to JPG' dabao aur turant download karo!

🔗 Link in Bio: @quickvero.in
📌 Is trick ko abhi SAVE kar lo!

#quickvero #webptojpg #phototips #graphicdesign #techhacks #converter #freeonlinetools #computertricks #editinglife"""
    },
    {
        "id": "Day06_Evening",
        "day": 6,
        "time": "06:30 PM IST",
        "platform": "SarkariFrame",
        "theme": "sarkari",
        "category": "PHOTO + SIGNATURE JOINER",
        "brand": "SARKARIFRAME.QUICKVERO.IN",
        "hook": "UPPSC / State Exam me Single Box Photo + Signature chahiye?",
        "sub": "Merge photo and signature vertically into 1 official image",
        "prob_title": "WHY FORM REJECTS",
        "prob": "State PSC exams me separate upload nahi hota, format galti se cancel",
        "sol_title": "SARKARIFRAME FIX",
        "sol": "Top Photo + Bottom Signature in exact official ratio & size",
        "steps": [
            "Open sarkariframe.quickvero.in/photo-signature-joiner",
            "Photo aur Signature dono choose karo",
            "Click 'Join Images' aur official combined image download karo!"
        ],
        "badges": ["Official Box Format", "Auto White Separation", "Under 50 KB"],
        "url": "sarkariframe.quickvero.in/photo-signature-joiner",
        "cta": "DIRECT TOOL LINK IN BIO: @QUICKVERO.IN",
        "caption": """UPPSC, UKPSC, BPSC aur kayi State Govt exams me photo aur signature alag-alag upload karne ka option nahi hota! ⚠️

Wahan ek single image upload karni hoti hai jisme upar photo aur neeche signature hota hai. Agar iska ratio galat hua, to form directly reject ho jata hai!

SarkariFrame Photo + Signature Joiner se:
✅ Upar Passport Photo aur Neeche Signature perfectly align ho jata hai
✅ Official white separation border auto-applied
✅ File size auto-compressed under 50KB

Kaise karein:
1️⃣ Open sarkariframe.quickvero.in/photo-signature-joiner
2️⃣ Photo aur Signature upload karo
3️⃣ 'Join' pe click karo aur combined photo download karo!

🔗 Link in Bio: @quickvero.in
📌 Sabhi state PSC aspirants ke sath share karo!

#sarkariframe #uppsc #bpsc #mppsc #sarkariexam #formfilling #photojoiner #sarkarinaukri #civilservices #stateexam"""
    },
    {
        "id": "Day07_Morning",
        "day": 7,
        "time": "10:00 AM IST",
        "platform": "QuickVero",
        "theme": "quickvero",
        "category": "FREE HD QR GENERATOR",
        "brand": "QUICKVERO.IN",
        "hook": "Free Custom HD QR Code banana hai WiFi, Link ya UPI ke liye?",
        "sub": "Vector quality QR code with custom colors & logo support",
        "prob_title": "COMMON TRAP",
        "prob": "Online QR generators 14 din ke baad expire ho jaate hain aur paise maangte hain",
        "sol_title": "QUICKVERO FIX",
        "sol": "100% Permanent • Never Expire • Print Ready HD PNG & SVG",
        "steps": [
            "Open quickvero.in/tools/qr-code-generator",
            "Apni link, WiFi details ya UPI ID daalo",
            "Custom styling choose karke HD me download karo!"
        ],
        "badges": ["Never Expires", "Custom Colors & Styles", "High-Res Print Ready"],
        "url": "quickvero.in/tools/qr-code-generator",
        "cta": "VISIT LINK IN BIO: @QUICKVERO.IN",
        "caption": """Internet pe QR code banate ho to 2 hafte baad wo expire ho jata hai aur company subscription mangne lagti hai? 😡❌

QuickVero QR Code Generator se 100% Permanent aur Static QR Codes banao jo ZINDAGI BHAR chalenge!

Banayein QR for:
🔗 Website URLs & Portfolio
📶 Home/Office WiFi (Bina password bole connect)
💳 Direct UPI Payment QR
📞 WhatsApp / Phone direct call

Features:
✅ Never Expire (100% Static & Permanent)
✅ HD Vector Print Quality (PNG & SVG)
✅ Zero Watermark, 100% Free Forever

Try it now:
🌐 quickvero.in/tools/qr-code-generator

🔗 Link in Bio: @quickvero.in
📌 Save this post for your shop, business or personal use!

#quickvero #qrcodegenerator #techhacks #businessgrowth #freeonlineqr #wifiqr #upiqr #smallbusinesstips #designhacks"""
    },
    {
        "id": "Day07_Evening",
        "day": 7,
        "time": "06:30 PM IST",
        "platform": "SarkariFrame",
        "theme": "sarkari",
        "category": "SARKARI AGE CALCULATOR",
        "brand": "SARKARIFRAME.QUICKVERO.IN",
        "hook": "Check karo: Kya aap Govt Exam ki Age Limit ke liye Eligible ho?",
        "sub": "Exact Age on Cutoff Date (Years, Months & Days) in 1-click",
        "prob_title": "CALCULATION ERROR",
        "prob": "Leap year aur month counting galti se form reject ho jata hai",
        "sol_title": "SARKARIFRAME FIX",
        "sol": "Exact Age Breakdown + Category-wise Age Relaxation check",
        "steps": [
            "Open sarkariframe.quickvero.in/age-calculator",
            "Date of Birth aur Exam Cutoff Date enter karo",
            "Instant eligibility report aur exact age dekho!"
        ],
        "badges": ["Exact Years, Months, Days", "Category Relaxation", "100% Accurate"],
        "url": "sarkariframe.quickvero.in/age-calculator",
        "cta": "DIRECT TOOL LINK IN BIO: @QUICKVERO.IN",
        "caption": """Govt exam notifications me likha hota hai: 'Candidate must be between 18 to 27 years as on 01-08-2026'. 📅❓

Kya aap leap years aur exact days calculate kar ke sure ho ki aap eligible ho ya overage?

Har saal log galat calculation ki wajah se exam fees bhar dete hain aur baad me document verification me bahar ho jate hain.

SarkariFrame Age Calculator se exact eligibility check karo:
✅ Exact Age breakdown (Years, Months, Days & Total Days)
✅ SC/ST/OBC/EWS category relaxation calculator
✅ Next exam attempt eligibility tracker

Kaise check karein:
1️⃣ Open sarkariframe.quickvero.in/age-calculator
2️⃣ Date of Birth aur Cutoff Date daalo
3️⃣ Instant result dekho!

🔗 Link in Bio: @quickvero.in
📌 Is post ko apne study group me zaroor share karo!

#sarkariframe #agecalculator #sarkarinaukri #ssccgl2026 #upsc #railwayjobs #eligibility #examguidance #candidatehelp"""
    }
]

def render_post_card(post, output_path):
    W, H = 1080, 1350
    img = Image.new("RGB", (W, H), color="#0B0F19")
    draw = ImageDraw.Draw(img)

    is_sarkari = post["theme"] == "sarkari"

    # 1. Background Gradient
    top_color = (7, 13, 30) if is_sarkari else (11, 15, 25)
    mid_color = (18, 34, 74) if is_sarkari else (17, 30, 56)
    bot_color = (11, 19, 43) if is_sarkari else (13, 21, 39)

    for y in range(H):
        ratio = y / float(H)
        if ratio < 0.5:
            local_ratio = ratio * 2.0
            r = int(top_color[0] + (mid_color[0] - top_color[0]) * local_ratio)
            g = int(top_color[1] + (mid_color[1] - top_color[1]) * local_ratio)
            b = int(top_color[2] + (mid_color[2] - top_color[2]) * local_ratio)
        else:
            local_ratio = (ratio - 0.5) * 2.0
            r = int(mid_color[0] + (bot_color[0] - mid_color[0]) * local_ratio)
            g = int(mid_color[1] + (bot_color[1] - mid_color[1]) * local_ratio)
            b = int(mid_color[2] + (bot_color[2] - mid_color[2]) * local_ratio)
        draw.line([(0, y), (W, y)], fill=(r, g, b))

    # Decorative Neon Circles / Ambient Light
    glow_color = (30, 58, 138) if is_sarkari else (14, 116, 144)
    for i in range(3):
        cx, cy = (900, 200 + i * 400)
        draw.ellipse([cx - 260, cy - 260, cx + 260, cy + 260], outline=glow_color, width=1)

    # 2. Header Bar
    # Brand Pill (Left)
    f_brand = get_font(24, bold=True)
    brand_text = post["brand"]
    brand_bbox = draw.textbbox((0, 0), brand_text, font=f_brand)
    bw = brand_bbox[2] - brand_bbox[0]
    pill_w = bw + 60
    pill_h = 46
    pill_x = 70
    pill_y = 65

    pill_bg = "#1E293B" if not is_sarkari else "#1E3A8A"
    pill_border = "#38BDF8" if not is_sarkari else "#60A5FA"
    draw.rounded_rectangle([(pill_x, pill_y), (pill_x + pill_w, pill_y + pill_h)], radius=23, fill=pill_bg, outline=pill_border, width=2)
    # Glowing dot
    dot_color = "#38BDF8" if not is_sarkari else "#34D399"
    draw.ellipse([(pill_x + 16, pill_y + 16), (pill_x + 28, pill_y + 28)], fill=dot_color)
    draw.text((pill_x + 38, pill_y + 10), brand_text, font=f_brand, fill="#FFFFFF")

    # Category Badge (Right)
    f_cat = get_font(22, bold=True)
    cat_text = post["category"]
    cat_bbox = draw.textbbox((0, 0), cat_text, font=f_cat)
    cw = cat_bbox[2] - cat_bbox[0]
    cat_x = W - 70 - cw - 36
    cat_y = 65
    cat_bg = "#047857" if is_sarkari else "#0284C7"
    draw.rounded_rectangle([(cat_x, cat_y), (cat_x + cw + 36, cat_y + pill_h)], radius=23, fill=cat_bg)
    draw.text((cat_x + 18, cat_y + 11), cat_text, font=f_cat, fill="#FFFFFF")

    # 3. Hero Hook Section
    f_hook = get_font(50, bold=True)
    hook_lines = wrap_text(post["hook"], f_hook, 940, draw)
    hook_y = 150
    for line in hook_lines:
        draw.text((70, hook_y), line, font=f_hook, fill="#FFFFFF")
        hook_y += 66

    # Subtitle
    f_sub = get_font(28, bold=False)
    sub_lines = wrap_text(post["sub"], f_sub, 940, draw)
    sub_color = "#94A3B8" if not is_sarkari else "#CBD5E1"
    for line in sub_lines:
        draw.text((70, hook_y + 4), line, font=f_sub, fill=sub_color)
        hook_y += 40

    # 4. Comparison Cards (Problem vs Solution)
    card_y = hook_y + 25
    card_h = 240
    card_w = 940
    card_x = 70

    # Main Card Box
    draw.rounded_rectangle([(card_x, card_y), (card_x + card_w, card_y + card_h)], radius=24, fill="#0F172A", outline="#334155", width=2)

    # Problem Box (Red tint)
    prob_box_w = card_w - 40
    prob_box_h = 92
    draw.rounded_rectangle([(card_x + 20, card_y + 20), (card_x + 20 + prob_box_w, card_y + 20 + prob_box_h)], radius=16, fill="#450A0A", outline="#DC2626", width=1)
    
    # Problem Badge Mini Pill
    f_mini = get_font(18, bold=True)
    draw.rounded_rectangle([(card_x + 36, card_y + 30), (card_x + 250, card_y + 58)], radius=8, fill="#7F1D1D")
    
    # Draw Red X Icon
    ix, iy = card_x + 48, card_y + 37
    draw.line([(ix, iy), (ix + 12, iy + 12)], fill="#FCA5A5", width=3)
    draw.line([(ix + 12, iy), (ix, iy + 12)], fill="#FCA5A5", width=3)
    draw.text((card_x + 68, card_y + 34), post['prob_title'], font=f_mini, fill="#FCA5A5")

    f_box = get_font(22, bold=False)
    prob_lines = wrap_text(post["prob"], f_box, prob_box_w - 40, draw)
    py = card_y + 64
    for pline in prob_lines[:1]:
        draw.text((card_x + 36, py), pline, font=f_box, fill="#FEE2E2")

    # Solution Box (Emerald tint)
    sol_y = card_y + 126
    draw.rounded_rectangle([(card_x + 20, sol_y), (card_x + 20 + prob_box_w, sol_y + prob_box_h)], radius=16, fill="#064E3B", outline="#10B981", width=1)
    
    # Solution Badge Mini Pill
    draw.rounded_rectangle([(card_x + 36, sol_y + 10), (card_x + 250, sol_y + 38)], radius=8, fill="#065F46")
    
    # Draw Green Checkmark Icon
    cx, cy = card_x + 48, sol_y + 16
    draw.line([(cx, cy + 6), (cx + 5, cy + 12)], fill="#A7F3D0", width=3)
    draw.line([(cx + 5, cy + 12), (cx + 13, cy)], fill="#A7F3D0", width=3)
    draw.text((card_x + 68, sol_y + 14), post['sol_title'], font=f_mini, fill="#A7F3D0")

    sol_lines = wrap_text(post["sol"], f_box, prob_box_w - 40, draw)
    sy = sol_y + 46
    for sline in sol_lines[:1]:
        draw.text((card_x + 36, sy), sline, font=f_box, fill="#ECFDF5")

    # 5. 3-Step Instant Action Box
    steps_y = card_y + card_h + 35
    steps_h = 280
    draw.rounded_rectangle([(card_x, steps_y), (card_x + card_w, steps_y + steps_h)], radius=24, fill="#1E293B", outline="#475569", width=2)

    # Title of Steps
    f_step_title = get_font(25, bold=True)
    draw.text((card_x + 30, steps_y + 24), "HOW TO FIX IN 3 SIMPLE STEPS:", font=f_step_title, fill="#38BDF8" if not is_sarkari else "#FBBF24")

    # Step rows
    f_step = get_font(24, bold=False)
    sy = steps_y + 75
    for i, step in enumerate(post["steps"]):
        # Step number badge
        draw.rounded_rectangle([(card_x + 30, sy), (card_x + 72, sy + 40)], radius=12, fill="#3B82F6" if not is_sarkari else "#2563EB")
        f_num = get_font(22, bold=True)
        draw.text((card_x + 44, sy + 7), str(i + 1), font=f_num, fill="#FFFFFF")
        
        # Step text
        draw.text((card_x + 90, sy + 7), step, font=f_step, fill="#F8FAFC")
        sy += 64

    # 6. Feature Trust Badges (3 horizontal pills)
    badges_y = steps_y + steps_h + 30
    badge_w = (card_w - 30) // 3
    f_badge = get_font(22, bold=True)
    for idx, badge in enumerate(post["badges"]):
        bx = card_x + idx * (badge_w + 15)
        draw.rounded_rectangle([(bx, badges_y), (bx + badge_w, badges_y + 54)], radius=16, fill="#0F172A", outline="#38BDF8" if not is_sarkari else "#10B981", width=1)
        
        # Dot indicator
        dot_c = "#38BDF8" if not is_sarkari else "#10B981"
        draw.ellipse([(bx + 18, badges_y + 22), (bx + 28, badges_y + 32)], fill=dot_c)
        
        draw.text((bx + 38, badges_y + 14), badge, font=f_badge, fill="#E2E8F0")

    # 7. Bottom Call to Action (CTA) Banner
    cta_y = 1175
    cta_h = 100
    cta_bg = "#2563EB" if not is_sarkari else "#059669"
    draw.rounded_rectangle([(card_x, cta_y), (card_x + card_w, cta_y + cta_h)], radius=26, fill=cta_bg)

    f_cta_main = get_font(30, bold=True)
    f_cta_sub = get_font(22, bold=False)

    cta_text = post["cta"]
    ctabb = draw.textbbox((0, 0), cta_text, font=f_cta_main)
    ctaw = ctabb[2] - ctabb[0]
    draw.text((card_x + (card_w - ctaw) // 2, cta_y + 18), cta_text, font=f_cta_main, fill="#FFFFFF")

    sub_cta = "Save This Post • Tap 3 Dots to Share with Friends"
    subbb = draw.textbbox((0, 0), sub_cta, font=f_cta_sub)
    subw = subbb[2] - subbb[0]
    draw.text((card_x + (card_w - subw) // 2, cta_y + 58), sub_cta, font=f_cta_sub, fill="#E0E7FF")

    img.save(output_path, "PNG", quality=95)

def main():
    print(f"Generating 14 automated Instagram posts into {POSTS_DIR}...")
    manifest = []

    for idx, post in enumerate(POSTS_DATA):
        filename = f"{post['id']}_{post['platform']}_{post['category'].replace(' ', '_')}.png"
        img_path = os.path.join(POSTS_DIR, filename)
        caption_path = os.path.join(POSTS_DIR, filename.replace(".png", ".caption.txt"))

        # Render Image
        render_post_card(post, img_path)

        # Write Caption
        with open(caption_path, "w", encoding="utf-8") as f:
            f.write(post["caption"])

        manifest.append({
            "slot_id": post["id"],
            "day": post["day"],
            "time": post["time"],
            "platform": post["platform"],
            "category": post["category"],
            "image_file": filename,
            "image_path": img_path,
            "caption_path": caption_path,
            "tool_url": post["url"]
        })
        print(f"[{idx+1}/14] Generated {filename}")

    # Write Manifest JSON
    manifest_path = os.path.join(OUTPUT_DIR, "schedule_plan.json")
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2)

    # Write Manifest CSV
    csv_path = os.path.join(OUTPUT_DIR, "schedule_plan.csv")
    with open(csv_path, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=["slot_id", "day", "time", "platform", "category", "image_file", "tool_url"])
        writer.writeheader()
        for item in manifest:
            writer.writerow({
                "slot_id": item["slot_id"],
                "day": item["day"],
                "time": item["time"],
                "platform": item["platform"],
                "category": item["category"],
                "image_file": item["image_file"],
                "tool_url": item["tool_url"]
            })

    print(f"\nAll 14 posts and schedules successfully generated in:\n{OUTPUT_DIR}")

if __name__ == "__main__":
    main()
