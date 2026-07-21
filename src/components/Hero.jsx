import React from 'react';
import Button from './Button';
import Metrics from './Metrics';
import heroIllustration from '../assets/hero-illustration.png';

export default function Hero({ analyticsData }) {
  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28 pb-16 flex flex-col items-center justify-center overflow-hidden w-full">
      
      {/* Fine Cyber Grid Graphic Layer */}
      <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_20%,#000_80%,transparent_100%)]"></div>
      
      {/* Layered High-End Ambient Lighting for smooth blending */}
      <div className="absolute top-[-5%] left-1/4 h-[350px] w-[350px] bg-brand-primary/15 blur-[100px] pointer-events-none"></div>
      <div className="absolute top-[15%] right-10 h-[300px] w-[300px] bg-purple-600/10 blur-[100px] pointer-events-none"></div>

      {/* Main Grid: Shifted Left Content with Proper Padding, Merged Image on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full relative z-10 py-4">
        
        {/* Left Column: Moved slightly right from the extreme edge */}
        <div className="lg:col-span-6 flex flex-col items-start text-left lg:pl-6">
          
          {/* Floating Glass Component Badge */}
          <div className="inline-flex items-center gap-2 bg-slate-950/40 backdrop-blur-md text-slate-300 px-3 py-1 rounded-full text-xs font-semibold mb-4 border border-slate-800/60 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary"></span>
            </span>
            <span className="bg-gradient-to-r from-slate-100 to-slate-400 bg-clip-text text-transparent">Nexus Platform Terminal</span>
            <span className="text-[10px] bg-brand-primary/20 text-brand-primary px-1.5 py-0.5 rounded-full font-mono">v4.2</span>
          </div>
          
          {/* Compact & Clean SaaS Heading */}
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight leading-[1.15] text-white">
            Architect your metrics in <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-indigo-400 to-purple-400">real-time</span> with AI nodes.
          </h1>
          
          <p className="mt-4 text-xs sm:text-sm md:text-base text-slate-400 max-w-lg leading-relaxed">
            Say goodbye to sluggish databases. Seamlessly link production servers and let automated intelligence construct clean data maps natively.
          </p>
          
          {/* Call to Actions - Smaller & Sleeker */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Button variant="primary" className="w-full sm:w-auto px-5 py-2.5 text-xs sm:text-sm shadow-md shadow-brand-primary/20">Initialize Core App</Button>
            <Button variant="secondary" className="w-full sm:w-auto px-5 py-2.5 text-xs sm:text-sm border-slate-800 bg-slate-900/30 text-slate-300 hover:bg-slate-900">Inspect API Blueprint</Button>
          </div>
        </div>

        {/* Right Column: Fully Blurred & Edge-Merged Image */}
        <div className="lg:col-span-6 relative flex items-center justify-center">
          {/* Ambient background wash behind image to completely wash out borders */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#030712] via-transparent to-[#030712] z-10 pointer-events-none"></div>
          <div className="absolute inset-0 bg-[#030712]/40 rounded-3xl blur-2xl pointer-events-none"></div>

          <div className="relative w-full overflow-hidden p-0 bg-transparent">
            {/* Strong Radial Mask and Blur to merge image edges seamlessly into dark background */}
            <img 
              src={heroIllustration} 
              alt="Nexus AI Architecture Network" 
              className="w-full h-auto object-contain opacity-90 hover:opacity-100 transition-opacity duration-500 [mask-image:radial-gradient(circle_at_center,black_45%,transparent_85%)] filter blur-[0.4px] saturate-125"
            />
          </div>
        </div>

      </div>

      {/* Metrics / Interactive Dashboard */}
      <div className="w-full mt-12 sm:mt-16">
        <Metrics analyticsData={analyticsData} />
      </div>
    </section>
  );
}