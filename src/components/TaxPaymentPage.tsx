'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { PixQrCode } from './PixQrCode';
import { gerarPix } from '../app/actions';

interface TaxPaymentPageProps {
  pixKey: string;
  pixType: string;
}

export const TaxPaymentPage = ({ pixKey, pixType }: TaxPaymentPageProps) => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showPixModal, setShowPixModal] = useState(false);
  const [timer, setTimer] = useState(900); // 15:00 in seconds
  const [isCopied, setIsCopied] = useState(false);
  const [pixCopyCode, setPixCopyCode] = useState<string>('');
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');

  useEffect(() => {
    let interval: any;
    if (showPixModal) { 
       if (timer > 0) {
          interval = setInterval(() => {
            setTimer((prev) => prev - 1);
          }, 1000);
       }
       
       if (!pixCopyCode) {
           gerarPix().then((result) => {
               if (result.success && result.data) {
                   setPixCopyCode(result.data.qrCode);
                   const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(result.data.qrCode)}`;
                   setQrCodeUrl(qrUrl);
               } 
           });
       }
    }
    return () => clearInterval(interval);
  }, [showPixModal, timer, pixCopyCode]);

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const copyToClipboard = () => {
    if (!pixCopyCode) return;
    navigator.clipboard.writeText(pixCopyCode);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const [showPaymentError, setShowPaymentError] = useState(false);

  const faqs = [
    { q: 'Por que preciso pagar essa taxa?', a: 'A taxa de confirmação de identidade é exigida pelo Banco Central para garantir a segurança da transação e evitar fraudes em contas recém-validadas.' },
    { q: 'Vou receber o reembolso da taxa?', a: 'Sim! O valor de R$ 39,51 é devolvido integralmente para a mesma chave PIX informada em até 1 minuto após a confirmação do pagamento.' },
    { q: 'Quanto tempo para o saque cair?', a: 'Após o pagamento da taxa de confirmação, o saldo total de R$ 2.834,72 é liberado instantaneamente via PIX.' },
    { q: 'É seguro pagar via PIX?', a: 'Sim, o pagamento é processado via Checkout Seguro e monitorado pela Receita Federal e pelo BACEN.' },
    { q: 'E se eu não receber o reembolso?', a: 'O estorno é garantido por lei. Caso não ocorra em 1 minuto, nosso suporte 24h fará a liberação manual imediatamente.' }
  ];

  const currentDate = new Date().toLocaleDateString('pt-BR');

  return (
    <div className="min-h-screen bg-[#F8F8F8] overflow-x-hidden w-full flex flex-col relative">
      {/* Header */}
      <div className="py-4 flex justify-center bg-white border-b border-gray-100">
        <Image 
          src="/images/tiktok-logo-small.png" 
          alt="TikTok" 
          width={100}
          height={24}
          className="h-6 w-auto" 
        />
      </div>

      <main className="px-3 py-2.5 space-y-2.5 max-w-md mx-auto pb-6 flex-1">
        {/* Balance Card Section */}
        <div className="bg-black rounded-xl p-4 shadow-lg">
          <p className="text-white/90 text-[10px] font-semibold tracking-wider mb-0.5">SALDO DISPONÍVEL</p>
          <p className="text-white text-[26px] font-extrabold tracking-tight leading-none">R$ 2.834,72</p>
          <p className="text-white/80 text-xs mt-1.5 font-medium">Aguardando confirmação para saque</p>
        </div>

        {/* Identity Confirmation Box */}
        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
          <p className="text-gray-500 text-[10px] font-bold tracking-wide mb-3">CONFIRMAÇÃO DE IDENTIDADE</p>
          <div className="flex items-center gap-2.5 mb-3">
            <span className="text-[#E53935] text-xl font-bold leading-none">R$ 39,51</span>
            <span className="bg-[#E8F5E9] text-[#4CAF50] text-[10px] font-bold px-2 py-1 rounded">VALOR REEMBOLSÁVEL</span>
          </div>
          <p className="text-gray-500 text-xs leading-relaxed">
            Taxa obrigatória para liberação do saque no valor de <span className="font-bold text-gray-800">R$ 2.834,72</span>. 
            O valor de <span className="font-bold text-gray-800">R$ 39,51</span> será reembolsado integralmente para você em 1 minuto.
          </p>
        </div>

        {/* Reimbursement Data */}
        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
          <p className="text-gray-400 text-[10px] font-bold tracking-wider mb-3">DADOS PARA REEMBOLSO</p>
          <div className="space-y-0">
            <div className="flex justify-between items-center border-b border-dashed border-gray-100 py-2.5">
              <span className="text-gray-500 text-xs">Data</span>
              <span className="text-gray-900 text-xs font-medium">{currentDate}</span>
            </div>
            <div className="flex justify-between items-center border-b border-dashed border-gray-100 py-2.5">
              <span className="text-gray-500 text-xs">Chave PIX</span>
              <span className="text-gray-900 text-xs font-medium">{pixType}</span>
            </div>
            <div className="flex justify-between items-center border-b border-dashed border-gray-100 py-2.5">
              <span className="text-gray-500 text-xs">Valor a receber</span>
              <span className="text-gray-900 text-xs font-bold">R$ 2.834,72</span>
            </div>
          </div>
          <div className="mt-3 bg-[#F5F5F5] rounded-lg py-3 text-center border border-gray-100">
            <span className="text-gray-600 text-xs font-medium">{pixKey}</span>
          </div>
        </div>

        {/* Liberation Process Steps */}
        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
          <p className="text-gray-500 text-[10px] font-bold tracking-wide mb-4">PROCESSO DE LIBERAÇÃO</p>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-full bg-[#FFEBEE] flex items-center justify-center shrink-0">
                <span className="text-[#E57373] text-xs font-bold">1</span>
              </div>
              <div className="pt-0.5">
                <p className="text-gray-800 text-[13px] font-bold leading-tight">Pagar taxa de confirmação</p>
                <p className="text-gray-400 text-[11px] mt-0.5">R$ 39,51 para verificação de identidade</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-full bg-[#E8F5E9] flex items-center justify-center shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check w-3.5 h-3.5 text-[#4CAF50]">
                  <path d="M20 6 9 17l-5-5"></path>
                </svg>
              </div>
              <div className="pt-0.5">
                <p className="text-[#4CAF50] text-[13px] font-bold leading-tight">Receber reembolso automático</p>
                <p className="text-gray-400 text-[11px] mt-0.5">Valor devolvido em 1 minuto</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                <span className="text-gray-400 text-xs font-bold">3</span>
              </div>
              <div className="pt-0.5">
                <p className="text-gray-800 text-[13px] font-bold leading-tight">Acessar saldo completo</p>
                <p className="text-gray-400 text-[11px] mt-0.5">R$ 2.834,72 liberado para saque</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main CTA Button Section */}
        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
          <button 
            onClick={() => {
              setShowPixModal(true);
            }}
            className="w-full py-3.5 rounded-lg bg-[#E8505B] text-white font-bold text-sm hover:brightness-105 transition-all shadow-md active:scale-[0.98] flex items-center justify-center gap-2"
          >
            Pagar taxa para Liberar Saque
          </button>
          <div className="flex items-center justify-center gap-1.5 mt-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-3.5 h-3.5 text-[#4CAF50]">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            <span className="text-[#4CAF50] text-xs font-bold italic">Reembolso automático em 1 minuto</span>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
          <p className="text-gray-400 text-[10px] font-bold tracking-wider mb-3">PERGUNTAS FREQUENTES</p>
          <div className="divide-y divide-gray-50">
            {faqs.map((faq, idx) => (
              <div key={idx}>
                <button 
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between py-3.5 text-left group"
                >
                  <span className="text-gray-800 text-[13px] font-bold pr-2 group-hover:text-[#E8505B] transition-colors">{faq.q}</span>
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="24" 
                    height="24" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className={`lucide lucide-chevron-down w-4 h-4 text-gray-300 shrink-0 transition-transform duration-300 ${openFaq === idx ? 'rotate-180 text-[#E8505B]' : ''}`}
                  >
                    <path d="m6 9 6 6 6-6"></path>
                  </svg>
                </button>
                {openFaq === idx && (
                  <div className="pb-4 animate-in fade-in slide-in-from-top-1 duration-200">
                    <p className="text-gray-500 text-[12px] leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Trust Seals */}
        <div className="flex items-center justify-center gap-6 py-4 opacity-70 grayscale">
          <Image src="/images/bacen-logo.png" alt="BACEN" width={80} height={32} className="h-8 object-contain" />
          <Image src="/images/govbr-logo.webp" alt="gov.br" width={60} height={16} className="h-4 object-contain" />
          <Image src="/images/receita-federal-logo.png" alt="Receita Federal" width={80} height={32} className="h-8 object-contain" />
        </div>

        {/* Footer Links */}
        <div className="text-center pb-8">
          <p className="text-gray-400 text-[11px] mb-1.5 font-medium flex items-center justify-center gap-1">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3 text-[#4CAF50]">
              <path d="M12 2L3 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z"/>
            </svg>
            Processo 100% seguro
          </p>
          <a href="#" className="text-[#E8505B] text-xs font-bold hover:underline">Precisa de ajuda?</a>
        </div>
      </main>

      {/* PIX Payment Modal */}
      {showPixModal && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={() => setShowPixModal(false)}></div>
          
          <div className="relative bg-white rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto shadow-2xl z-10 animate-in zoom-in duration-300">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white py-3 px-4 border-b border-gray-100 rounded-t-2xl z-20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-4 h-4 text-amber-600">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                  <span className="text-sm font-bold tabular-nums text-amber-700">{formatTimer(timer)}</span>
                </div>
                <Image src="/images/pix-logo.svg" alt="PIX" width={60} height={20} className="h-5 w-auto" />
                <button 
                  onClick={() => setShowPixModal(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl leading-none p-1 transition-colors"
                  aria-label="Fechar"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="p-5 space-y-4">
              <div className="text-center">
                <p className="text-gray-500 text-sm mb-3">Escaneie o QR Code ou copie o código PIX</p>
                
                {/* QR Code */}
                <div className="w-44 h-44 mx-auto mb-3 bg-white p-2 border-2 border-gray-200 rounded-xl flex items-center justify-center shadow-sm hover:scale-[1.02] transition-transform overflow-hidden relative">
                  <PixQrCode url={qrCodeUrl} />
                </div>

                <p className="text-2xl font-bold text-gray-800">R$ 29,68</p>
                <p className="text-gray-400 text-sm">Taxa de Confirmação</p>
              </div>

              {/* Waiting Status */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center justify-center gap-2">
                <div className="relative">
                  <div className="w-2.5 h-2.5 bg-amber-500 rounded-full"></div>
                  <div className="absolute inset-0 w-2.5 h-2.5 bg-amber-500 rounded-full animate-ping"></div>
                </div>
                <span className="text-amber-700 text-sm font-bold">Aguardando pagamento...</span>
              </div>

              {/* Pix Copy Code Box */}
              <div className="bg-gray-50 rounded-xl p-3 relative group">
                  <p className="text-gray-500 text-[10px] font-bold tracking-wide mb-2 uppercase">CÓDIGO PIX COPIA E COLA</p>
                  <div className="relative">
                    <p className="text-gray-600 text-[10px] break-all font-mono leading-relaxed line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                      {pixCopyCode || 'Gerando código PIX...'}
                    </p>
                    {!pixCopyCode && (
                       <div className="absolute inset-0 bg-gray-50/80 backdrop-blur-[1px] flex items-center justify-center">
                          <div className="animate-spin h-4 w-4 border-2 border-[#E8505B] border-t-transparent rounded-full"></div>
                       </div>
                    )}
                  </div>
              </div>

              {/* Action Buttons */}
              <button 
                onClick={copyToClipboard}
                disabled={!pixCopyCode}
                className="w-full py-3.5 rounded-xl bg-[#E8505B] text-white font-bold text-sm hover:brightness-105 transition-all shadow-md active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-copy w-4 h-4">
                  <rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect>
                  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>
                </svg>
                {isCopied ? 'Código copiado!' : 'Copiar código PIX'}
              </button>

              {showPaymentError && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-3 text-center animate-in fade-in slide-in-from-top-2 duration-300">
                  <span className="text-green-700 text-sm font-bold">Se foi pago, seu saque está sendo processado!</span>
                </div>
              )}

              <button 
                onClick={() => setShowPaymentError(true)}
                className="w-full py-3.5 rounded-xl bg-[#2A9D5C] text-white font-bold text-sm hover:brightness-105 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check w-4 h-4">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="m9 12 2 2 4-4"></path>
                </svg>
                Já paguei
              </button>

              {/* How to pay */}
              <div className="pt-2">
                <p className="text-gray-500 text-[10px] font-bold tracking-wide mb-3 uppercase">COMO PAGAR</p>
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-[#E8505B] flex items-center justify-center shrink-0">
                      <span className="text-white text-[10px] font-bold">1</span>
                    </div>
                    <p className="text-gray-600 text-[11px] font-medium">Abra o app do seu banco</p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-[#E8505B] flex items-center justify-center shrink-0">
                      <span className="text-white text-[10px] font-bold">2</span>
                    </div>
                    <p className="text-gray-600 text-[11px] font-medium">Escolha pagar com PIX Copia e Cola</p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-[#E8505B] flex items-center justify-center shrink-0">
                      <span className="text-white text-[10px] font-bold">3</span>
                    </div>
                    <p className="text-gray-600 text-[11px] font-medium">Cole o código e confirme o pagamento</p>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-center gap-2 pt-2 pb-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-4 h-4 text-[#4CAF50]">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                <span className="text-[#4CAF50] text-[11px] font-bold italic">Reembolso automático em 1 minuto</span>
              </div>

              <div className="flex items-center justify-center gap-6 pt-3 border-t border-gray-100 opacity-60 grayscale scale-90">
                <Image src="/images/bacen-logo.png" alt="BACEN" width={80} height={32} className="h-8 object-contain" />
                <Image src="/images/govbr-logo.webp" alt="gov.br" width={60} height={20} className="h-5 object-contain" />
                <Image src="/images/receita-federal-logo.png" alt="Receita Federal" width={80} height={32} className="h-8 object-contain" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
