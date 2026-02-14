import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Maximize2, Play, Pause } from 'lucide-react';

export default function PreziStylePresentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const canvasRef = useRef(null);

  // Sample presentation data - you can customize this
  const slides = [
    {
      id: 0,
      title: "Welcome",
      content: "Interactive Prezi-Style Presentation",
      position: { x: 0, y: 0 },
      scale: 1,
      color: "from-blue-500 to-purple-600",
      pointers: ["Click next to begin", "Use arrow keys to navigate"]
    },
    {
      id: 1,
      title: "Overview",
      content: "The Big Picture",
      position: { x: 800, y: -200 },
      scale: 0.8,
      color: "from-purple-500 to-pink-600",
      pointers: ["Main concept introduction", "Setting the context", "Understanding the framework"]
    },
    {
      id: 2,
      title: "Deep Dive",
      content: "Exploring the Details",
      position: { x: 400, y: 400 },
      scale: 1.2,
      color: "from-green-500 to-teal-600",
      pointers: ["Technical specifications", "Implementation details", "Best practices"]
    },
    {
      id: 3,
      title: "Key Points",
      content: "Critical Insights",
      position: { x: -600, y: 200 },
      scale: 0.9,
      color: "from-orange-500 to-red-600",
      pointers: ["Performance metrics", "Success indicators", "Growth opportunities"]
    },
    {
      id: 4,
      title: "Conclusion",
      content: "Bringing It Together",
      position: { x: 200, y: -600 },
      scale: 1.1,
      color: "from-indigo-500 to-blue-600",
      pointers: ["Summary of key takeaways", "Next steps", "Call to action"]
    }
  ];

  // Animate to slide
  const navigateToSlide = (index) => {
    if (index >= 0 && index < slides.length) {
      const slide = slides[index];
      setCurrentSlide(index);
      setPosition({ x: -slide.position.x, y: -slide.position.y });
      setScale(slide.scale);
    }
  };

  // Auto-play functionality
  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentSlide(prev => {
          const next = (prev + 1) % slides.length;
          navigateToSlide(next);
          return next;
        });
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isPlaying]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        navigateToSlide((currentSlide + 1) % slides.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        navigateToSlide(currentSlide - 1 < 0 ? slides.length - 1 : currentSlide - 1);
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentSlide]);

  const currentSlideData = slides[currentSlide];

  return (
    <div className="w-full h-screen bg-gray-900 overflow-hidden relative">
      {/* Canvas Container */}
      <div 
        ref={canvasRef}
        className="absolute inset-0 transition-transform duration-1000 ease-in-out"
        style={{
          transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
          transformOrigin: 'center center'
        }}
      >
        {/* Connection Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ minWidth: '200vw', minHeight: '200vh', left: '-50vw', top: '-50vh' }}>
          {slides.map((slide, i) => {
            if (i < slides.length - 1) {
              const next = slides[i + 1];
              return (
                <line
                  key={i}
                  x1={slide.position.x + window.innerWidth / 2}
                  y1={slide.position.y + window.innerHeight / 2}
                  x2={next.position.x + window.innerWidth / 2}
                  y2={next.position.y + window.innerHeight / 2}
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                />
              );
            }
            return null;
          })}
        </svg>

        {/* Slides */}
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className="absolute cursor-pointer"
            style={{
              left: `calc(50vw + ${slide.position.x}px)`,
              top: `calc(50vh + ${slide.position.y}px)`,
              transform: 'translate(-50%, -50%)',
            }}
            onClick={() => navigateToSlide(index)}
          >
            <div 
              className={`w-96 h-64 rounded-2xl bg-gradient-to-br ${slide.color} shadow-2xl p-8 transition-all duration-300 hover:scale-105 ${
                currentSlide === index ? 'ring-4 ring-white ring-opacity-50' : 'opacity-60'
              }`}
            >
              <h2 className="text-3xl font-bold text-white mb-4">{slide.title}</h2>
              <p className="text-xl text-white text-opacity-90 mb-4">{slide.content}</p>
              
              {/* Animated Pointers */}
              {currentSlide === index && (
                <div className="space-y-2 mt-6">
                  {slide.pointers.map((pointer, i) => (
                    <div 
                      key={i}
                      className="flex items-start space-x-2 animate-fadeInDown"
                      style={{
                        animation: `fadeInDown 0.5s ease-out ${i * 0.2}s both`
                      }}
                    >
                      <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-sm text-white text-opacity-80">{pointer}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Slide Number Badge */}
            <div className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center font-bold text-gray-900">
              {index + 1}
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center space-x-4 bg-black bg-opacity-50 backdrop-blur-md rounded-full px-6 py-4">
        <button
          onClick={() => navigateToSlide(currentSlide - 1 < 0 ? slides.length - 1 : currentSlide - 1)}
          className="p-2 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30 transition-all"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>

        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="p-3 rounded-full bg-blue-500 hover:bg-blue-600 transition-all"
        >
          {isPlaying ? <Pause className="w-6 h-6 text-white" /> : <Play className="w-6 h-6 text-white" />}
        </button>

        <button
          onClick={() => navigateToSlide((currentSlide + 1) % slides.length)}
          className="p-2 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30 transition-all"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>

        <div className="h-8 w-px bg-white bg-opacity-30 mx-2"></div>

        <div className="text-white text-sm font-medium">
          {currentSlide + 1} / {slides.length}
        </div>
      </div>

      {/* Zoom Controls */}
      <div className="absolute top-8 right-8 flex flex-col space-y-2">
        <button
          onClick={() => setScale(Math.min(scale + 0.2, 2))}
          className="p-3 rounded-full bg-black bg-opacity-50 backdrop-blur-md hover:bg-opacity-70 transition-all"
        >
          <ZoomIn className="w-5 h-5 text-white" />
        </button>
        <button
          onClick={() => setScale(Math.max(scale - 0.2, 0.5))}
          className="p-3 rounded-full bg-black bg-opacity-50 backdrop-blur-md hover:bg-opacity-70 transition-all"
        >
          <ZoomOut className="w-5 h-5 text-white" />
        </button>
        <button
          onClick={() => {
            setScale(1);
            setPosition({ x: 0, y: 0 });
            setCurrentSlide(0);
          }}
          className="p-3 rounded-full bg-black bg-opacity-50 backdrop-blur-md hover:bg-opacity-70 transition-all"
        >
          <Maximize2 className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Slide Preview/Overview */}
      <div className="absolute top-8 left-8 bg-black bg-opacity-50 backdrop-blur-md rounded-lg p-4 max-w-xs">
        <h3 className="text-white font-bold mb-3 text-sm uppercase tracking-wide">Navigation</h3>
        <div className="space-y-2">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => navigateToSlide(index)}
              className={`w-full text-left px-3 py-2 rounded-lg transition-all ${
                currentSlide === index 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-white bg-opacity-10 text-white text-opacity-70 hover:bg-opacity-20'
              }`}
            >
              <div className="flex items-center space-x-2">
                <span className="font-bold">{index + 1}.</span>
                <span className="text-sm">{slide.title}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Instructions */}
      <div className="absolute bottom-8 right-8 bg-black bg-opacity-50 backdrop-blur-md rounded-lg px-4 py-2 text-white text-xs">
        <p>Use ← → arrow keys or click slides to navigate</p>
      </div>

      <style jsx>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInDown {
          animation: fadeInDown 0.5s ease-out both;
        }
      `}</style>
    </div>
  );
}
