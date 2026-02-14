'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const CoinIcon = ({ className = "h-4 w-4" }: { className?: string }) => (
  <Image 
    src="/images/coin-icon.svg" 
    alt="Moeda" 
    width={16}
    height={16}
    className={className} 
  />
);

const CheckIcon = () => (
  <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.17505 16.9615C5.91036 16.9616 5.64825 16.9095 5.40372 16.8081C5.1592 16.7068 4.93707 16.5582 4.75005 16.3709L0.347595 11.9708L2.02751 10.2917L6.17505 14.4392L16.9726 3.64168L18.6525 5.3208L7.60005 16.3709C7.41304 16.5582 7.19091 16.7068 6.94639 16.8081C6.70186 16.9095 6.43975 16.9616 6.17505 16.9615V16.9615Z" fill="#FE2B54"/>
  </svg>
);

const AnimatedMoney = ({ target, startValue = 0, duration = 1500 }: { target: number, startValue?: number, duration?: number }) => {
  const [displayValue, setDisplayValue] = useState(startValue);

  useEffect(() => {
    let startTime: number | null = null;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easedProgress = progress * (2 - progress);
      const current = startValue + (target - startValue) * easedProgress;
      setDisplayValue(current);
      if (progress < 1) requestAnimationFrame(animate);
      else setDisplayValue(target);
    };
    requestAnimationFrame(animate);
  }, [target, startValue, duration]);

  return (
    <span>
      R$ {displayValue.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
    </span>
  );
};

export const BonusCampaignPage = ({ onRedeem }: { onRedeem: () => void }) => {
  const [showModal, setShowModal] = useState(true);
  const [time, setTime] = useState({ h: 0, m: 10, s: 46 });
  const [prizeTime, setPrizeTime] = useState({ h: 0, m: 9, s: 51 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prev => {
        let total = prev.h * 3600 + prev.m * 60 + prev.s - 1;
        if (total < 0) return { h: 0, m: 0, s: 0 };
        return { h: Math.floor(total / 3600), m: Math.floor((total % 3600) / 60), s: total % 60 };
      });
      setPrizeTime(prev => {
        let total = prev.h * 3600 + prev.m * 60 + prev.s - 1;
        if (total < 0) return { h: 0, m: 0, s: 0 };
        return { h: Math.floor(total / 3600), m: Math.floor((total % 3600) / 60), s: total % 60 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F8F8] w-full relative flex flex-col">
      <header className="bg-white py-3 px-4 text-center shadow-sm relative z-10">
        <h1 className="text-base font-bold text-gray-900">TikTok Bônus</h1>
      </header>

      <div className="flex items-center justify-center gap-2 py-2.5 bg-white border-b border-gray-100 sticky top-0 z-10">
        <span className="text-[13px] text-gray-500">Expira em</span>
        <div className="flex items-center gap-1">
          <span className="bg-gray-100 px-1.5 py-0.5 rounded font-mono text-[13px] text-gray-500">{String(time.h).padStart(2, '0')}</span>
          <span className="text-gray-400">:</span>
          <span className="bg-gray-100 px-1.5 py-0.5 rounded font-mono text-[13px] text-gray-500">{String(time.m).padStart(2, '0')}</span>
          <span className="text-gray-400">:</span>
          <span className="bg-gray-100 px-1.5 py-0.5 rounded font-mono text-[13px] text-gray-500">{String(time.s).padStart(2, '0')}</span>
        </div>
      </div>

      <main className="px-3 py-3 space-y-3 flex-1 pb-24 max-w-md mx-auto">
        <div className="rounded-xl bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-xs text-gray-600 font-medium">Seu saldo</span>
                <CoinIcon className="h-4 w-4" />
              </div>
              <p className="text-[22px] font-bold text-gray-900 tracking-tight">
                <AnimatedMoney target={2834.72} startValue={0} duration={1200} />
              </p>
            </div>
            <button 
              onClick={onRedeem}
              className="relative rounded-full bg-[#FE2C55] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-105 active:scale-[0.98]"
            >
              <div className="absolute -top-1.5 right-1.5 bg-white rounded-md px-0.5 py-0.5 shadow-sm">
                 <Image src="/images/pix-logo.svg" alt="PIX" width={32} height={10} className="h-2.5 w-auto" />
              </div>
              Sacar
            </button>
          </div>
        </div>

        <div className="rounded-xl bg-white p-4 shadow-sm flex items-center justify-between">
          <div className="flex-1">
            <h2 className="text-base font-bold text-gray-900 leading-tight">Parabéns!</h2>
            <h2 className="text-base font-bold text-gray-900 leading-tight">Você concluiu</h2>
            <h2 className="text-base font-bold text-gray-900 leading-tight mb-0.5">todas as tarefas</h2>
            <p className="text-lg font-bold text-[#FE2C55] tracking-tight">
              <AnimatedMoney target={2834.72} startValue={0} duration={1200} />
            </p>
          </div>
          <div className="flex-shrink-0">
            <Image src="/images/parabens-calendar.png" alt="Calendário" width={100} height={96} className="h-24 w-auto object-contain" />
          </div>
        </div>

        <div className="rounded-xl bg-white p-4 shadow-sm">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900">Entre por 14 dias para ganhar <span className="text-[#FE2C55]">8.414 pontos</span></p>
              <p className="text-xs text-[#FE2C55] mt-0.5">• 12 de nov - 25 de nov</p>
            </div>
            <button className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-400">Concluído</button>
          </div>
          <div className="bg-gray-50 rounded-lg px-3 py-2 mb-3">
            <p className="text-xs text-gray-500">Você concluiu todos os dias de check-in.</p>
          </div>
          <div className="flex justify-between gap-1.5">
            {[50, 100, 150, 200, 250, 300].map((pts, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="relative w-11 h-11 rounded-xl flex flex-col items-center justify-center mb-1.5 bg-red-50 overflow-hidden">
                  <CoinIcon className="absolute h-5 w-5 opacity-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%]" />
                  <div className="relative z-10 flex items-center justify-center scale-75">
                    <CheckIcon />
                  </div>
                  <span className="absolute bottom-0.5 text-[8px] font-semibold text-[#FE2B54]/60">{pts}</span>
                </div>
                <span className="text-[10px] text-gray-500 font-medium">Dia {String(i + 1).padStart(2, '0')}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-white p-4 shadow-sm">
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900 leading-snug">Vê anúncios direcionados diariamente para ganhares até <span className="text-[#FE2C55]">2.730 pontos</span></p>
              <p className="text-[11px] text-[#FE2C55] mt-0.5 font-medium">• 30/30 anúncios assistidos</p>
            </div>
            <button className="flex-shrink-0 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-400">Concluído</button>
          </div>
        </div>

        <div className="rounded-xl bg-white p-4 shadow-sm">
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900 leading-snug">Assistir vídeos <span className="text-[#FE2C55]">500 pontos</span></p>
            </div>
            <button className="flex-shrink-0 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-400">Concluído</button>
          </div>
          <div className="inline-block bg-gray-100 rounded-full px-2.5 py-1 mb-2">
            <span className="text-[10px] font-medium text-gray-700">Assista por 10 min</span>
          </div>
          <div className="relative mt-2 pt-2">
            <div className="absolute top-5 left-6 right-6 border-t-2 border-dashed border-gray-300"></div>
            <div className="flex justify-between relative">
              {[50, 100, 150, 225].map((pts) => (
                <div key={pts} className="flex flex-col items-center">
                  <div className="relative z-10 bg-white p-0.5">
                    <CoinIcon className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] text-gray-500 mt-0.5">{pts} pontos</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-white p-4 shadow-sm">
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900 leading-snug">Resgate suas recompensas e ganhe <span className="text-[#FE2C55]">640 pontos</span></p>
              <p className="text-[11px] text-[#FE2C55] mt-0.5 font-medium">• 8/8 resgatados</p>
            </div>
            <button className="flex-shrink-0 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-400">Concluído</button>
          </div>
        </div>

        <div className="rounded-xl bg-white p-4 shadow-sm">
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900 leading-snug">Faça 60 pesquisas diárias para ganhar até <span className="text-[#FE2C55]">996 pontos</span></p>
              <p className="text-[11px] text-[#FE2C55] mt-0.5 font-medium">• 60 pesquisas feitas hoje</p>
            </div>
            <button className="flex-shrink-0 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-400">Concluído</button>
          </div>
          <div className="inline-block bg-gray-100 rounded-full px-2.5 py-1 mb-3">
            <span className="text-[10px] font-medium text-gray-700">Até 756 pontos</span>
          </div>
          <div className="relative mt-1.5">
            <div className="absolute top-2.5 left-0 right-0 h-0.5 bg-gray-200">
              <div className="h-full bg-[#FE2C55]" style={{ width: '100%' }}></div>
            </div>
            <div className="flex justify-between relative">
              <div className="flex flex-col items-center">
                <div className="relative z-10 bg-white px-1">
                  <CoinIcon className="h-5 w-5" />
                </div>
                <span className="text-[10px] text-gray-500 mt-0.5">36 pesquisas</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="relative z-10 bg-white px-1">
                  <CoinIcon className="h-5 w-5" />
                </div>
                <span className="text-[10px] text-gray-500 mt-0.5">60 pesquisas</span>
              </div>
            </div>
          </div>
          <p className="text-[10px] text-gray-500 mt-3 leading-relaxed">
            Obtém 21 pontos por escreveres uma consulta na barra de pesquisa, ou 0 ponto por tocares numa pesquisa sugerida, como em 'Podes gostar'.
          </p>
        </div>

        <div className="rounded-xl bg-white p-4 shadow-sm">
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900 leading-snug">Convide 1 amigo para se inscrever e ganhar <span className="text-[#FE2C55]">100.000 pontos - 200.000 pontos</span></p>
            </div>
            <button className="flex-shrink-0 rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-400">Concluído</button>
          </div>
        </div>
      </main>

      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowModal(false)}></div>
          <div className="relative z-10 w-full max-w-[300px] flex flex-col items-center animate-popup">
            <div className="relative z-20 -mb-10">
              <Image src="/images/gol-bola.png" alt="Gol de Prêmios" width={96} height={96} className="h-24 w-auto object-contain drop-shadow-lg" />
            </div>
            <div className="w-full overflow-hidden rounded-2xl border border-gray-100 shadow-xl prize-card">
              <div className="px-5 pb-5 pt-12 text-center">
                <h2 className="mb-1.5 text-lg font-bold text-gray-900">Gol de Prêmios</h2>
                <p className="mb-3 text-[13px] leading-snug text-gray-500">Parabéns! Como parte de uma<br/>campanha de recompensas exclusiva.</p>
                <p className="mb-3 text-3xl font-bold tracking-tight text-gray-900">
                  <AnimatedMoney target={2834.72} startValue={0} duration={800} />
                </p>
                <div className="mb-4 flex items-center justify-center gap-2 text-[13px] text-gray-500">
                  <span>Expira em</span>
                  <div className="flex items-center gap-1">
                    <span className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-xs font-medium text-gray-900">{String(prizeTime.h).padStart(2, '0')}</span>
                    <span className="text-gray-400">:</span>
                    <span className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-xs font-medium text-gray-900">{String(prizeTime.m).padStart(2, '0')}</span>
                    <span className="text-gray-400">:</span>
                    <span className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-xs font-medium text-gray-900">{String(prizeTime.s).padStart(2, '0')}</span>
                  </div>
                </div>
                <button 
                  onClick={() => setShowModal(false)}
                  className="prize-button w-full rounded-full py-3 text-base font-semibold text-white transition-all hover:brightness-105 active:scale-[0.98]"
                >
                  Obrigado
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
