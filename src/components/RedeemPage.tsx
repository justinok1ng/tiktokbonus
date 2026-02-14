'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

type PixKeyType = 'CPF' | 'E-mail' | 'Celular' | 'Chave Aleatória';

export const RedeemPage = ({ onSubmit }: { onSubmit: (key: string, type: string) => void }) => {
  const [timeLeft, setTimeLeft] = useState({ m: 3, s: 56 });
  const [showMethodModal, setShowMethodModal] = useState(false);
  const [showLinkPixModal, setShowLinkPixModal] = useState(false);
  const [showPixKeyTypeModal, setShowPixKeyTypeModal] = useState(false);
  
  // Selection states
  const [pixKeyType, setPixKeyType] = useState<PixKeyType>('CPF');
  
  // Form states
  const [cpf, setCpf] = useState('');
  const [pixKey, setPixKey] = useState('');
  const [errors, setErrors] = useState<{ cpf?: string; pixKey?: string }>({});

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let total = prev.m * 60 + prev.s - 1;
        if (total < 0) return { m: 0, s: 0 };
        return {
          m: Math.floor(total / 60),
          s: total % 60
        };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const validateCPF = (cpf: string) => {
    const cleanCpf = cpf.replace(/\D/g, '');
    if (cleanCpf.length !== 11) return false;
    
    // Check for repetitive digits
    if (/^(\d)\1+$/.test(cleanCpf)) return false;

    let sum = 0;
    let remainder;

    for (let i = 1; i <= 9; i++) sum += parseInt(cleanCpf.substring(i - 1, i)) * (11 - i);
    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(cleanCpf.substring(9, 10))) return false;

    sum = 0;
    for (let i = 1; i <= 10; i++) sum += parseInt(cleanCpf.substring(i - 1, i)) * (12 - i);
    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(cleanCpf.substring(10, 11))) return false;

    return true;
  };

  const validatePixKey = (key: string, type: PixKeyType) => {
    if (!key) return false;
    switch (type) {
      case 'E-mail':
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(key);
      case 'Celular':
        const cleanPhone = key.replace(/\D/g, '');
        return cleanPhone.length >= 10 && cleanPhone.length <= 11;
      case 'CPF':
        return validateCPF(key);
      case 'Chave Aleatória':
        return key.length >= 32;
      default:
        return key.length > 5;
    }
  };

  const formatCPF = (value: string) => {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})/, '$1-$2')
      .replace(/(-\d{2})\d+?$/, '$1');
  };

  const handleCpfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = formatCPF(e.target.value);
    setCpf(value);
    
    if (value.length === 14) {
      if (!validateCPF(value)) {
        setErrors(prev => ({ ...prev, cpf: 'CPF inválido' }));
      } else {
        setErrors(prev => ({ ...prev, cpf: undefined }));
      }
    } else if (value.length > 0) {
      setErrors(prev => ({ ...prev, cpf: undefined }));
    }
  };

  const handlePixKeyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPixKey(value);
    
    if (value.length > 0) {
      if (!validatePixKey(value, pixKeyType)) {
        const msg = pixKeyType === 'E-mail' ? 'E-mail inválido' : 
                    pixKeyType === 'Celular' ? 'Celular inválido' : 
                    pixKeyType === 'CPF' ? 'CPF inválido' : 'Chave inválida';
        setErrors(prev => ({ ...prev, pixKey: msg }));
      } else {
        setErrors(prev => ({ ...prev, pixKey: undefined }));
      }
    } else {
      setErrors(prev => ({ ...prev, pixKey: undefined }));
    }
  };

  const isFormValid = validateCPF(cpf) && validatePixKey(pixKey, pixKeyType);

  const keyTypes: PixKeyType[] = ['CPF', 'E-mail', 'Celular', 'Chave Aleatória'];

  const handleSubmit = () => {
    if (isFormValid) {
      onSubmit(pixKey, pixKeyType);
    }
  };

  return (
    <div className="min-h-screen bg-[#F2F2F2] font-['Inter',system-ui,sans-serif] w-full flex flex-col relative overflow-hidden">
      <header className="bg-[#F2F2F2] py-2.5 text-center border-b border-gray-200">
        <span className="text-gray-800 text-xs font-bold tracking-wide uppercase">
          O SEU SALDO EXPIRA EM: {String(timeLeft.m).padStart(2, '0')}:{String(timeLeft.s).padStart(2, '0')}
        </span>
      </header>

      <div className="text-center py-3">
        <h1 className="text-base font-bold text-gray-900">Resgatar recompensas</h1>
      </div>

      <main className="px-3 space-y-2.5 max-w-md mx-auto pb-6 flex-1">
        {/* Balance Card */}
        <div className="bg-[#000000] rounded-[16px] p-4 relative overflow-hidden">
          <div className="flex items-start justify-between">
            <div className="space-y-0.5">
              <p className="text-white/80 text-xs">Seu saldo</p>
              <p className="text-white text-2xl font-bold tracking-tight">R$ 2.834,72</p>
              <p className="text-gray-400 text-xs">= 28.347.200 pontos (s)</p>
            </div>
            <Image 
              src="/images/coin-icon.svg" 
              alt="Moeda" 
              width={48}
              height={48}
              className="w-12 h-12 object-contain" 
            />
          </div>
          <div className="border-t border-dashed border-gray-600 mt-3 pt-2">
            <p className="text-gray-400 text-xs">Última recompensa: R$ 646,43</p>
          </div>
        </div>

        {/* Withdraw Section */}
        <div className="bg-white rounded-xl p-3 space-y-3 shadow-sm">
          <h2 className="text-base font-bold text-gray-900">Sacar dinheiro</h2>
          <div className="flex items-center gap-1.5">
            <Image 
              src="/images/card-icon.png" 
              alt="Card" 
              width={16}
              height={16}
              className="w-4 h-4 object-contain opacity-50" 
            />
            <span className="text-gray-500 text-xs">Transferencia via /</span>
            <Image 
              src="/images/pix-logo.svg" 
              alt="PIX" 
              width={36}
              height={12}
              className="h-3 w-auto" 
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button className="py-2.5 px-3 rounded-lg text-center font-semibold text-sm transition-all border-2 border-transparent bg-[#F5F5F5] text-gray-700 hover:bg-gray-100">
              R$1,5
            </button>
            <button className="py-2.5 px-3 rounded-lg text-center font-semibold text-sm transition-all border-2 border-transparent bg-[#F5F5F5] text-gray-700 hover:bg-gray-100">
              R$5
            </button>
            <button className="py-2.5 px-3 rounded-lg text-center font-semibold text-sm transition-all border-2 border-transparent bg-[#F5F5F5] text-gray-700 hover:bg-gray-100">
              R$10
            </button>
          </div>

          <button className="w-full py-2.5 rounded-lg text-center font-bold text-sm transition-all border-2 border-[#FE2C55] text-[#FE2C55] bg-[#FFF0F3] shadow-sm">
            R$2.834,72
          </button>

          <button 
            onClick={() => setShowMethodModal(true)}
            className="w-full py-3 rounded-lg font-bold text-sm text-white transition-all bg-[#FE2C55] hover:bg-[#E52950] shadow-md shadow-[#FE2C55]/20"
          >
            Sacar dinheiro
          </button>

          <p className="text-gray-500 text-[10px] text-center leading-relaxed">
            Para sacar dinheiro, você precisa de um saldo mínimo de R$1,5. Os limites de saque para transações individuais e mensais podem variar conforme o país ou região.
          </p>
        </div>

        {/* LIVE Moedas Section */}
        <div className="bg-white rounded-xl p-3 shadow-sm">
          <div className="flex items-start justify-between">
            <div className="flex-1 pr-3">
              <h3 className="text-base font-bold text-gray-900 mb-0.5">Obtenha Moedas para a LIVE</h3>
              <p className="text-gray-500 text-xs">Use Moedas para enviar presentes virtuais para seus hosts de live Favoritos.</p>
            </div>
            <Image 
              src="/images/rose-icon.png" 
              alt="Rosa" 
              width={44}
              height={44}
              className="w-11 h-11 object-contain" 
            />
          </div>
          <button disabled className="w-full mt-3 py-2.5 rounded-lg bg-[#F5F5F5] text-gray-400 font-medium text-sm cursor-not-allowed">
            Indisponível
          </button>
        </div>

        {/* Mobile Recharge Section */}
        <div className="bg-white rounded-xl p-3 shadow-sm">
          <h3 className="text-base font-bold text-gray-900 mb-2">Recarga móvel</h3>
          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden mb-3">
            <span className="px-2.5 py-2.5 text-gray-500 text-sm bg-gray-50 border-r border-gray-200 font-medium">+55</span>
            <input 
              type="tel" 
              placeholder="12345678901" 
              disabled 
              className="flex-1 px-2.5 py-2.5 text-gray-400 text-sm bg-white outline-none cursor-not-allowed" 
            />
          </div>
          <button disabled className="w-full py-2.5 rounded-lg bg-[#F5F5F5] text-gray-400 font-medium text-sm cursor-not-allowed">
            Indisponível
          </button>
          <p className="text-gray-500 text-[10px] text-center mt-2">Voce precisa de um saldo mínimo de R$10 para recarga de celular</p>
        </div>
      </main>

      {/* Withdrawal Method Modal (Drawer Style) */}
      {showMethodModal && (
        <div className="fixed inset-0 z-[110] flex items-end justify-center">
          <div 
            className="absolute inset-0 bg-black/50 transition-opacity" 
            onClick={() => setShowMethodModal(false)}
          ></div>
          <div className="bg-white w-full max-w-md rounded-t-3xl shadow-2xl relative z-10 animate-slide-up">
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-10 h-1 bg-gray-300 rounded-full"></div>
            </div>
            
            <div className="py-4 text-center border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">Adicionar método de saque</h2>
            </div>

            <div className="p-4">
              <button 
                onClick={() => {
                  setShowMethodModal(false);
                  setShowLinkPixModal(true);
                }}
                className="w-full flex items-center justify-between py-4 px-2 hover:bg-gray-50 rounded-xl transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl border border-gray-100 flex items-center justify-center bg-white shadow-sm group-active:scale-95 transition-transform">
                    <Image src="/images/pix-logo.svg" alt="PIX" width={40} height={20} className="h-5 w-auto" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-gray-900">PIX</p>
                    <p className="text-sm text-gray-400">Recebimento Imediato</p>
                  </div>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right w-5 h-5 text-gray-300">
                  <path d="m9 18 6-6-6-6"></path>
                </svg>
              </button>
            </div>

            <div className="h-8"></div>
          </div>
        </div>
      )}

      {/* Link PIX Modal (Drawer Style) */}
      {showLinkPixModal && (
        <div className="fixed inset-0 z-[120] flex items-end justify-center">
          <div 
            className="absolute inset-0 bg-black/50 transition-opacity" 
            onClick={() => setShowLinkPixModal(false)}
          ></div>
          <div className="bg-white w-full max-w-md rounded-t-3xl shadow-2xl relative z-10 animate-slide-up pb-8">
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-10 h-1 bg-gray-300 rounded-full"></div>
            </div>
            
            <div className="py-4 text-center border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">Vincular PIX</h2>
            </div>

            <div className="p-4 space-y-6">
              {/* Type of Key */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">Tipo de Chave PIX</label>
                <button 
                  onClick={() => {
                    setShowLinkPixModal(false);
                    setShowPixKeyTypeModal(true);
                  }}
                  className="w-full flex items-center justify-between py-3 border-b border-gray-200 group text-left"
                >
                  <span className="text-gray-900 font-medium">{pixKeyType}</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right w-5 h-5 text-gray-300 transition-transform group-active:translate-x-1">
                    <path d="m9 18 6-6-6-6"></path>
                  </svg>
                </button>
              </div>

              {/* CPF Input */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">CPF</label>
                <input 
                  type="text" 
                  inputMode="numeric" 
                  placeholder="000.000.000-00" 
                  className={`w-full py-3 border-b outline-none text-gray-900 font-medium placeholder:text-gray-300 transition-colors ${
                    errors.cpf ? 'border-red-500' : 'border-gray-200 focus:border-[#FE2C55]'
                  }`}
                  value={cpf}
                  onChange={handleCpfChange}
                />
                {errors.cpf && <p className="text-red-500 text-xs mt-1 animate-in fade-in slide-in-from-top-1">{errors.cpf}</p>}
              </div>

              {/* PIX Key Input */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">Chave PIX</label>
                <input 
                  type={pixKeyType === 'E-mail' ? 'email' : 'text'} 
                  placeholder={
                    pixKeyType === 'E-mail' ? 'exemplo@email.com' : 
                    pixKeyType === 'Celular' ? '(00) 00000-0000' : 
                    'Digite sua chave PIX'
                  }
                  className={`w-full py-3 border-b outline-none text-gray-900 font-medium placeholder:text-gray-300 transition-colors ${
                    errors.pixKey ? 'border-red-500' : 'border-gray-200 focus:border-[#FE2C55]'
                  }`}
                  value={pixKey}
                  onChange={handlePixKeyChange}
                />
                {errors.pixKey && <p className="text-red-500 text-xs mt-1 animate-in fade-in slide-in-from-top-1">{errors.pixKey}</p>}
              </div>

              <button 
                onClick={handleSubmit}
                disabled={!isFormValid}
                className={`w-full py-4 rounded-xl font-bold text-white transition-all shadow-lg ${
                  isFormValid
                  ? 'bg-[#FE2C55] shadow-[#FE2C55]/20 hover:brightness-105 active:scale-[0.98]' 
                  : 'bg-gray-300 cursor-not-allowed shadow-none'
                }`}
              >
                Enviar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pix Key Type Selection Modal (Drawer Style) */}
      {showPixKeyTypeModal && (
        <div className="fixed inset-0 z-[130] flex items-end justify-center">
          <div 
            className="absolute inset-0 bg-black/50 transition-opacity" 
            onClick={() => setShowPixKeyTypeModal(false)}
          ></div>
          <div className="bg-white w-full max-w-md rounded-t-3xl shadow-2xl relative z-10 animate-slide-up">
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-10 h-1 bg-gray-300 rounded-full"></div>
            </div>
            
            <div className="py-4 text-center border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">Chave PIX</h2>
            </div>

            <div className="p-4">
              {keyTypes.map((type) => (
                <button 
                  key={type}
                  onClick={() => {
                    setPixKeyType(type);
                    setPixKey(''); // Clear pixKey on type change to avoid validation issues
                    setErrors({}); // Clear errors
                    setShowPixKeyTypeModal(false);
                    setShowLinkPixModal(true);
                  }}
                  className="w-full flex items-center justify-between py-4 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors px-2 rounded-lg"
                >
                  <span className="text-gray-900 font-medium">{type}</span>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                    pixKeyType === type ? 'border-[#FE2C55]' : 'border-gray-300'
                  }`}>
                    {pixKeyType === type && (
                      <div className="w-3 h-3 rounded-full bg-[#FE2C55]"></div>
                    )}
                  </div>
                </button>
              ))}
            </div>

            <div className="h-8"></div>
          </div>
        </div>
      )}
    </div>
  );
};
