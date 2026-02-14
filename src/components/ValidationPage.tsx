'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const FloatingCircle = ({ style, animationDuration, delay }: { style: React.CSSProperties, animationDuration: string, delay: string }) => (
  <div 
    className="absolute rounded-full" 
    style={{ 
      ...style, 
      animation: `${animationDuration} ease-in-out ${delay} infinite normal none running float` 
    }} 
  />
);

const AnimatedNumber = ({ target, duration }: { target: number, duration: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = target;
    if (start === end) return;

    let totalMiliseconds = duration;
    let incrementTime = (totalMiliseconds / end);

    let timer = setInterval(() => {
      start += Math.ceil(target / 100); 
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, Math.max(incrementTime, 20));

    return () => clearInterval(timer);
  }, [target, duration]);

  return <span>{count}</span>;
}

export const ValidationPage = ({ onComplete }: { onComplete: () => void }) => {
  const [showProgress, setShowProgress] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowProgress(true), 800);
    return () => clearTimeout(timer);
  }, []);

  const circles = [
    { width: '9.55973px', height: '4.17348px', color: 'rgb(254, 44, 85)', opacity: 0.640285, top: '68.0341%', left: '2.89727%', duration: '9.71253s', delay: '1.81842s' },
    { width: '5.68211px', height: '4.11321px', color: 'rgb(105, 201, 208)', opacity: 0.413504, top: '71.633%', left: '40.8998%', duration: '8.33472s', delay: '2.38529s' },
    { width: '6.32915px', height: '7.62144px', color: 'rgb(255, 168, 184)', opacity: 0.551503, top: '96.8253%', left: '25.7105%', duration: '11.4691s', delay: '1.39357s' },
    { width: '9.25027px', height: '4.66683px', color: 'rgb(184, 184, 255)', opacity: 0.565348, top: '16.2507%', left: '82.7741%', duration: '11.6046s', delay: '2.1467s' },
    { width: '8.85807px', height: '9.37972px', color: 'rgb(254, 44, 85)', opacity: 0.542998, top: '28.751%', left: '65.2798%', duration: '9.09357s', delay: '1.55026s' },
    { width: '5.91268px', height: '5.9642px', color: 'rgb(105, 201, 208)', opacity: 0.468427, top: '85.8081%', left: '27.5515%', duration: '8.356s', delay: '2.78732s' },
    { width: '8.19971px', height: '7.69687px', color: 'rgb(255, 168, 184)', opacity: 0.693216, top: '94.8117%', left: '99.7087%', duration: '11.3775s', delay: '1.89338s' },
    { width: '8.87426px', height: '8.16651px', color: 'rgb(184, 184, 255)', opacity: 0.616459, top: '96.0183%', left: '80.9036%', duration: '11.241s', delay: '1.82155s' },
    { width: '4.13364px', height: '9.85902px', color: 'rgb(254, 44, 85)', opacity: 0.562503, top: '64.8382%', left: '74.4828%', duration: '10.3201s', delay: '2.52538s' },
    { width: '5.39373px', height: '9.49407px', color: 'rgb(105, 201, 208)', opacity: 0.542186, top: '21.5426%', left: '28.2289%', duration: '8.98351s', delay: '1.66231s' },
    { width: '6.52456px', height: '5.25395px', color: 'rgb(255, 168, 184)', opacity: 0.626096, top: '1.23116%', left: '93.3503%', duration: '13.6798s', delay: '2.1037s' },
    { width: '7.09371px', height: '8.21307px', color: 'rgb(184, 184, 255)', opacity: 0.575466, top: '54.7228%', left: '10.411%', duration: '11.5278s', delay: '1.86424s' },
    { width: '7.25686px', height: '5.57426px', color: 'rgb(254, 44, 85)', opacity: 0.622355, top: '43.8252%', left: '23.8625%', duration: '6.90029s', delay: '2.30712s' },
    { width: '8.10619px', height: '4.82726px', color: 'rgb(105, 201, 208)', opacity: 0.551283, top: '23.2871%', left: '54.3888%', duration: '13.2711s', delay: '2.43986s' },
    { width: '8.74879px', height: '9.32057px', color: 'rgb(255, 168, 184)', opacity: 0.589613, top: '57.4706%', left: '8.35707%', duration: '13.5544s', delay: '1.05057s' },
    { width: '9.62028px', height: '8.11855px', color: 'rgb(184, 184, 255)', opacity: 0.533489, top: '97.0581%', left: '16.5126%', duration: '12.1196s', delay: '0.40464s' },
    { width: '7.17612px', height: '4.54709px', color: 'rgb(254, 44, 85)', opacity: 0.504582, top: '14.3291%', left: '36.2536%', duration: '12.8877s', delay: '2.62451s' },
    { width: '9.36365px', height: '5.56458px', color: 'rgb(105, 201, 208)', opacity: 0.648622, top: '90.4109%', left: '1.33835%', duration: '11.8347s', delay: '0.439788s' },
    { width: '7.43167px', height: '4.18795px', color: 'rgb(255, 168, 184)', opacity: 0.607339, top: '16.6277%', left: '37.9288%', duration: '10.4582s', delay: '2.05057s' },
    { width: '5.59999px', height: '8.52029px', color: 'rgb(184, 184, 255)', opacity: 0.661754, top: '52.665%', left: '15.8515%', duration: '13.5917s', delay: '0.999923s' },
  ];

  return (
    <div className="min-h-screen w-full relative overflow-hidden flex items-center justify-center px-4" style={{ background: 'linear-gradient(135deg, rgb(255, 240, 243) 0%, rgb(240, 230, 255) 50%, rgb(255, 240, 243) 100%)' }}>
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {circles.map((c, i) => (
          <FloatingCircle 
            key={i}
            style={{ width: c.width, height: c.height, backgroundColor: c.color, opacity: c.opacity, top: c.top, left: c.left }}
            animationDuration={c.duration}
            delay={c.delay}
          />
        ))}
      </div>

      {/* Main Validation Card */}
      <div className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-xl p-6 sm:p-8 animate-in fade-in zoom-in duration-500">
        {/* TikTok Logo */}
        <div className="flex justify-center mb-6">
          <Image 
            src="/images/tiktok-logo.png" 
            alt="TikTok" 
            width={120}
            height={40}
            className="h-10 w-auto" 
          />
        </div>

        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 leading-tight">
          Você atingiu todos os <span className="text-[#FE2C55]">critérios de atividade.</span>
        </h1>
        
        <p className="text-sm text-gray-500 mb-6 leading-relaxed">
          Confirmamos que sua conta cumpriu os requisitos mínimos de uso. Confira o resumo abaixo e toque para liberar o seu progresso.
        </p>

        {/* Activity Details Box */}
        <div className="border border-gray-100 rounded-xl p-4 mb-5">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            <span className="text-sm text-gray-600 font-medium">Detalhes da sua atividade</span>
          </div>

          <div className="space-y-4">
            {/* ProgressBar 1 */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-medium text-gray-800">Vídeos assistidos</span>
                <span className="text-sm font-bold text-[#FE2C55]">
                   {showProgress ? <AnimatedNumber target={50} duration={2000} /> : '0'}/50
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all duration-[2000ms] ease-out" 
                  style={{ width: showProgress ? '100%' : '0%', background: 'rgb(254, 44, 85)' }}
                />
              </div>
            </div>

            {/* ProgressBar 2 */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-medium text-gray-800">Tempo em uso na plataforma</span>
                <span className="text-sm font-bold text-[#FE2C55]">
                   {showProgress ? <AnimatedNumber target={1000} duration={2000} /> : '0'}/1000
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all duration-[2000ms] ease-out" 
                  style={{ width: showProgress ? '100%' : '0%', background: 'rgb(254, 44, 85)' }}
                />
              </div>
            </div>

            {/* ProgressBar 3 */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-medium text-gray-800">Vídeos curtidos</span>
                <span className="text-sm font-bold text-[#FE2C55]">
                   {showProgress ? <AnimatedNumber target={100} duration={2000} /> : '0'}/100
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all duration-[2000ms] ease-out" 
                  style={{ width: showProgress ? '100%' : '0%', background: 'rgb(254, 44, 85)' }}
                />
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 mb-5">
          Pronto! Seu uso foi validado. Toque para liberar o progresso.
        </p>

        {/* Action Button */}
        <div className={`transition-all duration-500 ${showProgress ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <button 
            onClick={onComplete}
            className="w-full py-3.5 rounded-full bg-[#FE2C55] text-white font-bold text-base flex items-center justify-center gap-2 shadow-lg shadow-[#FE2C55]/30 hover:brightness-110 active:scale-[0.98] transition-all animate-pulse"
          >
            <span>💰</span>
            Liberar meu progresso
          </button>
        </div>

        <p className="text-center text-[11px] text-gray-400 mt-4 leading-relaxed">
          Os dados acima são gerados automaticamente com base na sua interação recente na plataforma.
        </p>
      </div>
    </div>
  );
};
