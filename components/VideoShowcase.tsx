"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, Pause, Volume2, VolumeX, Maximize, 
  ChevronLeft, ChevronRight, Monitor, 
  RotateCcw, PlayCircle
} from 'lucide-react';

const videos = [
  { id: 1, src: "/video/video1.mp4", title: "Admin Dashboard Tour", desc: "Manage everything from one place." },
  { id: 2, src: "/video/video2.mp4", title: "Attendance Tracking", desc: "Real-time AI based attendance." },
  { id: 3, src: "/video/video3.mp4", title: "Fee Management", desc: "Automated billing and collections." },
  { id: 4, src: "/video/video4.mp4", title: "Parent Communication", desc: "Keep parents updated instantly." },
];

export default function VideoShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Play/Pause Toggle
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  // Handle Progress
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateProgress = () => {
      const p = (video.currentTime / video.duration) * 100;
      setProgress(p);
    };

    video.addEventListener('timeupdate', updateProgress);
    return () => video.removeEventListener('timeupdate', updateProgress);
  }, [currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % videos.length);
    setIsPlaying(false);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + videos.length) % videos.length);
    setIsPlaying(false);
    setProgress(0);
  };

  return (
    <section className="py-12 lg:py-20 bg-[#fcfcff] relative overflow-hidden font-sans">
      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-3 text-[#6366f1] font-bold text-xs uppercase tracking-[0.2em] mb-4">
            <Monitor size={18} /> Product Showcase
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight">
            See how <span className="italic font-semibold text-[#6366f1]">ScholaVue</span> transforms your school.
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-stretch">
          
          {/* --- Main Video Player --- */}
          <div className="lg:w-3/4 w-full relative group">
            <div className="relative rounded-[2rem] bg-black shadow-2xl overflow-hidden aspect-video border-[6px] border-white shadow-indigo-100/50">
              
              <AnimatePresence mode="wait">
                <motion.video
                  key={currentIndex}
                  ref={videoRef}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full h-full object-cover"
                  onEnded={() => setIsPlaying(false)}
                >
                  <source src={videos[currentIndex].src} type="video/mp4" />
                </motion.video>
              </AnimatePresence>

              {/* Big Play Button Overlay */}
              {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-[2px] z-10">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={togglePlay}
                    className="w-20 h-20 bg-white/20 backdrop-blur-xl border border-white/30 text-white rounded-full flex items-center justify-center"
                  >
                    <Play fill="currentColor" size={32} className="ml-1" />
                  </motion.button>
                </div>
              )}

              {/* --- Custom Player Controls --- */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                
                {/* Progress Bar */}
                <div className="w-full h-1 bg-white/20 rounded-full mb-4 overflow-hidden">
                  <motion.div 
                    className="h-full bg-[#6366f1]" 
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6 text-white">
                    <button onClick={togglePlay}>
                      {isPlaying ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" />}
                    </button>
                    <button onClick={() => {
                        if(videoRef.current) videoRef.current.currentTime = 0;
                    }}>
                      <RotateCcw size={22} />
                    </button>
                    <button onClick={() => setIsMuted(!isMuted)}>
                      {isMuted ? <VolumeX size={22} /> : <Volume2 size={22} />}
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-white/80 text-xs font-bold uppercase tracking-widest">
                      Video {currentIndex + 1} / {videos.length}
                    </span>
                    <button className="text-white" onClick={() => videoRef.current?.requestFullscreen()}>
                      <Maximize size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Arrows */}
            <button 
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 shadow-xl rounded-full flex items-center justify-center text-slate-800 hover:bg-[#6366f1] hover:text-white transition-all z-30"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 shadow-xl rounded-full flex items-center justify-center text-slate-800 hover:bg-[#6366f1] hover:text-white transition-all z-30"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* --- Video Playlist/Sidebar --- */}
          <div className="lg:w-1/4 flex flex-col gap-4">
            {videos.map((video, index) => (
              <button
                key={video.id}
                onClick={() => {
                  setCurrentIndex(index);
                  setIsPlaying(false);
                }}
                className={`text-left p-5 rounded-[1.5rem] transition-all border ${
                  currentIndex === index 
                  ? "bg-white border-indigo-200 shadow-lg shadow-indigo-100/50" 
                  : "bg-slate-50/50 border-transparent hover:bg-white hover:border-slate-200"
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${currentIndex === index ? "bg-[#6366f1] text-white" : "bg-slate-200 text-slate-500"}`}>
                    <PlayCircle size={16} />
                  </div>
                  <span className={`text-[11px] font-black uppercase tracking-widest ${currentIndex === index ? "text-[#6366f1]" : "text-slate-400"}`}>
                    0{index + 1}
                  </span>
                </div>
                <h4 className={`font-bold text-sm mb-1 ${currentIndex === index ? "text-slate-900" : "text-slate-600"}`}>
                  {video.title}
                </h4>
                <p className="text-[11px] text-slate-400 font-medium leading-snug">
                  {video.desc}
                </p>
              </button>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}