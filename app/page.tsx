'use client';

import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, AlertTriangle, Target, Layers, MapPin, Box, EyeOff } from 'lucide-react';

// --- Assets ---
const GENERATED_HERO_IMAGE = "http://googleusercontent.com/image_generation_content/0";

// --- Data ---
const SLIDES = [
  {
    id: 'title',
    type: 'hero',
    title: 'NOT FOUND TOKYO 2026',
    subtitle: '検索圏外の「謎」を売る、仮説検証型アンテナショップ',
  },
  {
    id: 'problem',
    type: 'split',
    title: 'PROBLEM',
    headline: '現代の観光は「答え合わせ」',
    subhead: 'アルゴリズムによる「体験の均質化」と、地域資産の「静かな消滅」',
    points: [
      { label: 'The Boredom', text: 'GoogleとSNSによる「失敗しない正解」の選択。' },
      { label: 'The Crisis', text: '検索不能な「小さな文化」は、誰にも知られず消滅する。' },
      { label: 'Insight', text: '人々は今、予定調和ではない「未知との遭遇」に飢えている。' },
    ],
    icon: <AlertTriangle className="w-8 h-8 md:w-12 md:h-12 text-red-600" />
  },
  {
    id: 'concept',
    type: 'split',
    title: 'CONCEPT',
    headline: 'DESIGN THE ACCIDENT',
    subhead: '「偶発性」を設計する、3つの鉄の掟',
    points: [
      { label: '01. NO ALGORITHM', text: '検索禁止。現地人の「口コミ」だけで移動する。' },
      { label: '02. DEAD STOCK', text: '新品ではなく、倉庫に眠る「消失期限付きの遺産」を発掘。' },
      { label: '03. CLOSED INFO', text: 'Webで正解を見せない。現地に来た者だけが真相を知れる。' },
    ],
    icon: <EyeOff className="w-8 h-8 md:w-12 md:h-12 text-cyan-400" />
  },
  {
    id: 'process',
    type: 'process',
    title: 'PROCESS',
    headline: 'ダーツの旅 × 仮説検証',
    subhead: '「名産品」ではなく「違和感」をハックする4ステップ',
    steps: [
      { phase: '01', name: 'The Dart', desc: '行き先を偶然に委ねる' },
      { phase: '02', name: 'The Topic', desc: '地域特有の「違和感」をリサーチ' },
      { phase: '03', name: 'The Dive', desc: '検索禁止のフィールドワーク' },
      { phase: '04', name: 'The Drop', desc: '「KITTE丸の内」へ証拠品を持ち込む' },
    ],
    icon: <Target className="w-8 h-8 md:w-12 md:h-12 text-red-600" />
  },
  {
    id: 'content',
    type: 'split',
    title: 'CONTENT',
    headline: '絶滅危惧種の展示室',
    subhead: 'ゴミではない。「文脈」という付加価値を纏ったアートだ。',
    points: [
      { label: 'Archive Store', text: '倉庫から救出された「デッドストック」を展示販売。' },
      { label: 'Re-Context', text: 'タグにはスペックではなく「発見された物語」を記載。' },
      { label: 'Value', text: '原価はタダ同然でも、文脈の力で高単価ヴィンテージへ。' },
    ],
    icon: <Box className="w-8 h-8 md:w-12 md:h-12 text-cyan-400" />
  },
  {
    id: 'venue',
    type: 'split',
    title: 'VENUE',
    headline: 'KITTE丸の内への「異物混入」',
    subhead: '日本で最も完成された商業施設をハックする',
    points: [
      { label: 'Location', text: '東京駅前、KITTE丸の内 地下1階。' },
      { label: 'Contrast', text: '洗練された白い空間に、泥臭い「地域のリアル」を持ち込む。' },
      { label: 'Effect', text: 'その強烈な違和感（Glitch）が、足を止めさせ拡散を呼ぶ。' },
    ],
    icon: <MapPin className="w-8 h-8 md:w-12 md:h-12 text-red-600" />
  },
  {
    id: 'business',
    type: 'split',
    title: 'BUSINESS',
    headline: '持続可能な「3層の収益構造」',
    subhead: '偶発的な旅を、確実なビジネスで支える',
    points: [
      { label: 'Base Layer', text: '自治体・観光協会：若者視点の「地域資源リサーチ」業務。' },
      { label: 'Middle Layer', text: '企業スポンサー：Z世代への「HR/ブランディング枠」販売。' },
      { label: 'Top Layer', text: '展示販売 (LTV)：デッドストック品販売。高利益率で資金確保。' },
    ],
    icon: <Layers className="w-8 h-8 md:w-12 md:h-12 text-cyan-400" />
  },
  {
    id: 'cta',
    type: 'hero',
    title: 'JOIN THE GLITCH',
    subtitle: '検索では出てこない景色を見に行こう',
    extra: (
        <div className="mt-6 md:mt-8 space-y-3 md:space-y-4">
            <div className="text-sm md:text-xl font-mono text-gray-300">
                <span className="text-red-500 mr-2">Target:</span>Sponsors & Partners
            </div>
            <div className="text-sm md:text-xl font-mono text-gray-300">
                <span className="text-cyan-400 mr-2">Launch:</span>2026.08 @ KITTE MARUNOUCHI
            </div>
            <div className="mt-8 p-4 border border-white/20 inline-block bg-black/50 backdrop-blur w-full md:w-auto">
                <p className="font-mono text-xs md:text-sm text-gray-400 mb-2">// INITIATE CONTACT</p>
                <p className="text-lg md:text-2xl font-bold tracking-widest text-white break-all">hello@notfound.tokyo<span className="animate-pulse">_</span></p>
            </div>
        </div>
    )
  }
];

// --- Components ---

const GlitchText = ({ text, className = "", color = "white" }: {text: string, className?: string, color?: string}) => {
  return (
    <div className={`relative inline-block group ${className}`}>
      <span className="relative z-10">{text}</span>
      <span className={`absolute top-0 left-0 -ml-0.5 translate-x-[1px] text-${color === 'red' ? 'cyan-400' : 'red-600'} opacity-70 mix-blend-screen animate-pulse`}>{text}</span>
      <span className={`absolute top-0 left-0 -ml-0.5 -translate-x-[1px] text-${color === 'red' ? 'white' : 'blue-600'} opacity-70 mix-blend-screen animate-pulse delay-75`}>{text}</span>
    </div>
  );
};

const NoiseOverlay = () => (
  <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden opacity-[0.08]">
    <svg className="h-full w-full">
      <filter id="noiseFilter">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter="url(#noiseFilter)" />
    </svg>
  </div>
);

const Scanlines = () => (
  <div className="pointer-events-none fixed inset-0 z-40 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] bg-repeat" />
);

// Visual Components for Slides (Abstract Representations)
const VisualRepresentation = ({ slide }: {slide: any}) => {
    if (slide.id === 'title') {
        return (
             <div className="absolute inset-0 z-0">
                {/* Image placeholder - normally you'd use next/image */}
                <img src={GENERATED_HERO_IMAGE} alt="Hero" className="w-full h-full object-cover opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
             </div>
        );
    }

    // Abstract Graphics for other slides
    const renderGraphic = () => {
        switch (slide.id) {
            case 'problem':
                return (
                    <div className="w-full h-full flex flex-col items-center justify-center border border-red-900 bg-red-900/10 relative overflow-hidden">
                         <div className="absolute top-0 left-0 w-full h-1 bg-red-600 animate-scan"></div>
                         <AlertTriangle className="w-16 h-16 md:w-32 md:h-32 text-red-600 mb-2 md:mb-4 opacity-80" />
                         <h3 className="text-2xl md:text-4xl font-mono font-bold text-red-600 tracking-widest">ERROR 404</h3>
                         <p className="font-mono text-xs md:text-base text-red-400 mt-2">CULTURE NOT FOUND</p>
                    </div>
                );
            case 'concept':
                return (
                    <div className="w-full h-full flex items-center justify-center border border-cyan-900 bg-cyan-900/10 relative">
                        <div className="w-32 h-32 md:w-64 md:h-64 border-2 border-cyan-500 rounded-full flex items-center justify-center relative animate-pulse">
                            <div className="w-24 h-24 md:w-48 md:h-48 border border-cyan-800 rounded-full flex items-center justify-center">
                                <div className="w-1 h-1 md:w-2 md:h-2 bg-cyan-400 rounded-full"></div>
                            </div>
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 text-cyan-400 font-mono text-[10px] md:text-xs bg-black px-2">TARGET LOCKED</div>
                        </div>
                    </div>
                );
            case 'process':
                return (
                    <div className="w-full h-full p-4 md:p-8 font-mono text-[10px] md:text-sm text-green-500 bg-black border border-gray-800 flex flex-col justify-center">
                        <div className="border-b border-gray-800 pb-2 mb-4 flex justify-between">
                            <span>TERMINAL</span>
                            <span>v.2.0.26</span>
                        </div>
                        <div className="space-y-2 md:space-y-4 opacity-80">
                            <p><span className="text-blue-500">root@tokyo:~$</span> ./throw_dart.sh</p>
                            <p className="text-white ml-2 md:ml-4">{'>'} Target acquired</p>
                            <p><span className="text-blue-500">root@tokyo:~$</span> run hypothesis</p>
                            <p className="text-white ml-2 md:ml-4">{'>'} Found 12 anomalies</p>
                            <p><span className="text-blue-500">root@tokyo:~$</span> export_to_kitte</p>
                            <p className="text-green-400 ml-2 md:ml-4">{'>'} SUCCESS</p>
                            <div className="w-2 h-4 md:w-4 md:h-6 bg-green-500 animate-pulse mt-2"></div>
                        </div>
                    </div>
                );
             case 'content':
                return (
                    <div className="w-full h-full relative border border-white/20 bg-gray-900/50 p-4 md:p-8 flex flex-col justify-center">
                        <div className="absolute top-0 left-0 bg-white text-black px-4 py-1 font-bold font-mono text-[10px] md:text-xs">ARCHIVE #09</div>
                        <div className="w-full aspect-square md:aspect-auto md:h-full border-2 border-dashed border-gray-600 flex items-center justify-center">
                            <div className="text-center">
                                <Box className="w-12 h-12 md:w-24 md:h-24 text-gray-500 mx-auto mb-2 md:mb-4" />
                                <p className="font-mono text-gray-400 text-xs md:text-sm">IMAGE REDACTED</p>
                            </div>
                        </div>
                        <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 text-right">
                             <div className="text-xl md:text-4xl font-bold text-white">$ 0.00</div>
                             <div className="h-px w-12 md:w-24 bg-red-600 my-1 ml-auto"></div>
                             <div className="text-xl md:text-4xl font-bold text-red-500">$ 8,500</div>
                        </div>
                    </div>
                );
             case 'venue':
                return (
                    <div className="w-full h-full relative overflow-hidden bg-white/5 border border-white/10">
                         <div className="absolute inset-0 flex items-center justify-center">
                             <div className="w-3/4 h-3/4 border border-white/30 relative backdrop-blur-sm bg-black/40">
                                 <div className="absolute top-0 left-0 p-2 text-[10px] md:text-xs font-mono text-white/50">KITTE_MAP</div>
                                 <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                                     <div className="w-24 h-24 md:w-32 md:h-32 bg-red-600/20 border border-red-500 animate-pulse flex items-center justify-center">
                                         <span className="text-red-500 font-bold font-mono text-[10px] md:text-xs tracking-widest text-center">GLITCH<br/>ZONE</span>
                                     </div>
                                 </div>
                             </div>
                         </div>
                    </div>
                );
             case 'business':
                return (
                    <div className="w-full h-full flex items-center justify-center relative py-8">
                        <div className="relative z-10 space-y-2 md:space-y-4 transform scale-75 md:scale-100">
                            <div className="w-48 md:w-64 h-16 md:h-24 bg-gradient-to-r from-blue-900 to-blue-800 border-l-4 border-cyan-400 flex items-center justify-center shadow-lg transform translate-x-2">
                                <span className="font-mono text-sm md:text-base font-bold text-cyan-100">SALES (LTV)</span>
                            </div>
                            <div className="w-48 md:w-64 h-16 md:h-24 bg-gradient-to-r from-gray-800 to-gray-700 border-l-4 border-gray-400 flex items-center justify-center shadow-lg transform translate-x-4">
                                <span className="font-mono text-sm md:text-base font-bold text-gray-200">SPONSORS</span>
                            </div>
                             <div className="w-48 md:w-64 h-16 md:h-24 bg-gradient-to-r from-red-900 to-red-800 border-l-4 border-red-500 flex items-center justify-center shadow-lg transform translate-x-6">
                                <span className="font-mono text-sm md:text-base font-bold text-red-100">LOCAL GOV</span>
                            </div>
                        </div>
                    </div>
                );
             case 'cta':
                 return (
                     <div className="absolute inset-0 z-0 bg-black flex items-center justify-center overflow-hidden">
                         <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-900/20 to-black"></div>
                         <div className="text-[100px] md:text-[200px] font-bold text-white/5 font-mono select-none">404</div>
                     </div>
                 );
            default:
                return null;
        }
    };

    return (
        <div className="relative w-full h-full overflow-hidden">
            {renderGraphic()}
        </div>
    )
};


export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  // Constants
  const minSwipeDistance = 50; 

  const nextSlide = () => setCurrentSlide(prev => Math.min(prev + 1, SLIDES.length - 1));
  const prevSlide = () => setCurrentSlide(prev => Math.max(prev - 1, 0));

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Touch Handlers for Swipe
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null); 
    setTouchStart(e.targetTouches[0].clientX);
  }

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  }

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) {
      nextSlide();
    }
    if (isRightSwipe) {
      prevSlide();
    }
  }

  const slide = SLIDES[currentSlide];

  return (
    <div 
        className="w-full h-screen bg-black text-white font-sans overflow-hidden relative selection:bg-red-500 selection:text-white"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
    >
      <style jsx global>{`
        @keyframes scan {
          0% { top: 0%; }
          100% { top: 100%; }
        }
        .animate-scan {
          animation: scan 3s linear infinite;
        }
      `}</style>

      {/* FX Layers */}
      <NoiseOverlay />
      <Scanlines />

      {/* Main Container */}
      <div className="relative z-10 w-full h-full flex flex-col p-4 md:p-12">
        
        {/* Header / Nav Info */}
        <div className="flex justify-between items-end border-b border-white/20 pb-2 mb-4 md:pb-4 md:mb-8 shrink-0">
            <div>
                <h1 className="text-[10px] md:text-xs font-mono tracking-[0.2em] md:tracking-[0.3em] text-gray-500 mb-1">PROJECT: NOT FOUND</h1>
                <div className="flex space-x-1 md:space-x-2">
                    {SLIDES.map((_, idx) => (
                        <div key={idx} className={`h-1 w-4 md:w-8 ${idx === currentSlide ? 'bg-red-600' : 'bg-gray-800'}`} />
                    ))}
                </div>
            </div>
            <div className="text-right">
                <p className="text-[10px] md:text-xs font-mono text-cyan-400">{currentSlide + 1} / {SLIDES.length}</p>
                <p className="text-[10px] md:text-xs font-mono text-gray-600 hidden md:block">CONFIDENTIAL</p>
            </div>
        </div>

        {/* Content Area - Scrollable on mobile if needed, but flex-col ensures stack */}
        <div className="flex-1 relative overflow-y-auto overflow-x-hidden md:overflow-hidden">
            
            {/* Slide Type: HERO (Title & CTA) */}
            {slide.type === 'hero' && (
                <div className="w-full h-full flex items-center justify-center relative min-h-[400px]">
                    <VisualRepresentation slide={slide} />
                    
                    <div className="relative z-20 text-center max-w-4xl px-2 md:px-4">
                        <div className="border-l-4 border-red-600 pl-4 md:pl-6 py-2 text-left bg-black/60 backdrop-blur-md inline-block mb-4 md:mb-8">
                             <p className="font-mono text-cyan-400 text-[10px] md:text-sm mb-1 md:mb-2 tracking-widest">TOKYO_ANTENNA_SHOP_INIT</p>
                             <GlitchText text={slide.title} className="text-4xl md:text-8xl font-bold tracking-tighter" />
                        </div>
                        
                        <p className="text-sm md:text-2xl font-light text-gray-200 bg-black/40 inline-block px-2 py-1 md:px-4 md:py-2 mt-2 md:mt-4">
                            {slide.subtitle}
                        </p>

                        {slide.extra}
                    </div>
                </div>
            )}

            {/* Slide Type: SPLIT (Text Left, Graphic Right) */}
            {slide.type === 'split' && (
                <div className="w-full h-full grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-12 md:items-center">
                    {/* Visual is shown first on mobile for impact */}
                    <div className="h-48 md:h-full w-full relative order-1 md:order-2 shrink-0">
                        <VisualRepresentation slide={slide} />
                    </div>

                    <div className="space-y-4 md:space-y-8 animate-fadeIn order-2 md:order-1 pb-8 md:pb-0">
                        <div className="flex items-center space-x-2 md:space-x-4 mb-1 md:mb-2">
                            {slide.icon}
                            <h2 className="text-2xl md:text-5xl font-bold tracking-tight text-white border-b-2 border-red-600 pb-1 md:pb-2 inline-block">
                                {slide.title}
                            </h2>
                        </div>
                        
                        <div className="space-y-1 md:space-y-2">
                             <h3 className="text-lg md:text-2xl text-cyan-400 font-mono leading-tight">{slide.headline}</h3>
                             <p className="text-gray-400 text-sm md:text-lg">{slide.subhead}</p>
                        </div>

                        <ul className="space-y-3 md:space-y-6 mt-4 md:mt-8">
                            {slide.points?.map((point: any, i: number) => (
                                <li key={i} className="group">
                                    <div className="text-[10px] md:text-xs font-mono text-gray-500 mb-0.5 md:mb-1">
                                        {'//'} 0{i+1} : {point.label}
                                    </div>
                                    <p className="text-sm md:text-xl font-light border-l border-gray-700 pl-3 md:pl-4 group-hover:border-red-600 group-hover:pl-6 transition-all duration-300">
                                        {point.text}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}

            {/* Slide Type: PROCESS (Steps) */}
            {slide.type === 'process' && (
                <div className="w-full h-full flex flex-col">
                     <div className="mb-4 md:mb-8 flex items-center space-x-2 md:space-x-4 shrink-0">
                        {slide.icon}
                        <div>
                             <h2 className="text-2xl md:text-4xl font-bold text-white">{slide.title}</h2>
                             <p className="font-mono text-xs md:text-base text-cyan-400">{slide.headline}</p>
                        </div>
                     </div>

                     <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 relative pb-4">
                          {/* Visual for process on top mobile */}
                          <div className="col-span-1 h-32 md:h-full border border-gray-800 order-1 md:order-2 shrink-0">
                                <VisualRepresentation slide={slide} />
                          </div>

                          <div className="col-span-1 space-y-2 md:space-y-8 relative z-10 order-2 md:order-1 overflow-y-auto">
                              {slide.steps?.map((step: any, i: number) => (
                                  <div key={i} className="flex items-start space-x-2 md:space-x-4 p-2 md:p-4 border border-gray-800 hover:border-red-600 bg-black/80 transition-colors">
                                      <div className="text-xl md:text-3xl font-bold text-gray-700 font-mono">{step.phase}</div>
                                      <div>
                                          <h4 className="text-sm md:text-xl font-bold text-white mb-0.5 md:mb-1">{step.name}</h4>
                                          <p className="text-xs md:text-base text-gray-400">{step.desc}</p>
                                      </div>
                                  </div>
                              ))}
                          </div>
                     </div>
                </div>
            )}

        </div>

        {/* Footer Navigation */}
        <div className="mt-4 md:mt-8 flex justify-between items-center text-gray-500 font-mono text-[10px] md:text-xs shrink-0">
            <div className="flex items-center space-x-2">
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-red-600 rounded-full animate-ping"></div>
                <span>LIVE {currentSlide === SLIDES.length -1 ? 'END' : 'CONN'}</span>
            </div>
            
            {/* Mobile Swipe Hint */}
            <div className="md:hidden text-gray-600 animate-pulse">
                Swipe &larr; &rarr;
            </div>

            <div className="flex space-x-2 md:space-x-4">
                <button 
                    onClick={prevSlide} 
                    className="flex items-center border border-gray-800 md:border-transparent rounded md:rounded-none px-3 py-2 md:p-1 hover:text-white hover:bg-red-900/30 transition-colors disabled:opacity-30"
                    disabled={currentSlide === 0}
                >
                    <ChevronLeft size={12} className="mr-1 md:text-sm" /> <span className="hidden md:inline">PREV</span>
                </button>
                <button 
                    onClick={nextSlide} 
                    className="flex items-center border border-gray-800 md:border-transparent rounded md:rounded-none px-3 py-2 md:p-1 hover:text-white hover:bg-cyan-900/30 transition-colors disabled:opacity-30"
                    disabled={currentSlide === SLIDES.length - 1}
                >
                    <span className="hidden md:inline">NEXT</span> <ChevronRight size={12} className="ml-1 md:text-sm" />
                </button>
            </div>
        </div>
      </div>
    </div>
  );
}
