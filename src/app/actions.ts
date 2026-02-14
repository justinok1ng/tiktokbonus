'use server';

interface PixResponse {
  success: boolean;
  data?: {
    qrCode: string; // O código copia e cola
    url: string;    // A URL do QR Code (imagem)
    amount: string;
  };
  error?: string;
}

export async function gerarPix(): Promise<PixResponse> {
  // Detalhes da Requisição (EJWook)
  const HOST = 'cdn.ejwook.com';
  // Usando os dados da requisição validada de 29.68
  const PATH_BASE = '/pay/paysubmit/5828';
  const AMOUNT = '29.68';

  const QUERY_PARAMS = new URLSearchParams({
    siteCode: '5828',
    token: '2062a4eea58c42c6a01a1771036637008329922',
    currency: 'BRL',
    language: 'pt',
    platformType: '5',
    amount: AMOUNT, // 29.68
    username: '577407288',
    time: '1771036646',
    currencyCode: 'BRL',
    source: 'web',
    version: '4',
    pnt: 'NORMAL',
    mr: '0',
    tk: '2062a4eea58c42c6a01a1771036637008329922',
    fp: 'GEE3-01-f81cfa5b0cf2709c541bdbb4f084be32c0c4acb49797cb2316a07b1f6e4574b8',
    xDevice: '2-1',
    ld: '6515f63a-9558-402d-bba7-a8c1c4f0c577',
    actRds: '',
    rn: '65676409',
    payplatformids: '360562,390562,180562,420562',
    id: '360562',
    merchCode: 'u2cpay,brlpay4zpay,brltransafepay,brlbxpay',
    sign: '978e209c2e2daed7ba95526a9c9d0d7a', // Assinatura válida para 29.68
    webUrl: 'www.ejcasino.com',
    signKey: 'c896',
    webVersion: '1770945768000'
  });

  const TARGET_URL = `https://${HOST}${PATH_BASE}?${QUERY_PARAMS.toString()}`;

  try {
    const response = await fetch(TARGET_URL, {
      method: 'GET',
      headers: {
        'Host': HOST,
        'User-Agent': 'Mozilla/5.0 (Linux; Android 6.0; Nexus 5 Build/MRA58N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Mobile Safari/537.36',
        'Referer': 'https://www.ejcasino.com/',
        'sign-key': 'c896',
        'x-custom-referer': 'https://www.ejcasino.com/',
        'x-device': '2-1',
        'x-version': '7.1.57',
        'platformtype': '5',
        'newjwt': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJleHAiOjE4MDI1NzI2MzcsImV4dEluZm8iOnsiYnJvd3NlcmZpbmdlcmlkIjoiR0VFMy0wMS1mODFjZmE1YjBjZjI3MDljNTQxYmRiYjRmMDg0YmUzMmMwYzRhY2I0OTc5N2NiMjMxNmEwN2IxZjZlNDU3NGI4IiwiY2xpZW50aXAiOiIxNzAuNzguMTU2LjIyOSIsImRldmljZSI6IjY1MTVmNjNhLTk1NTgtNDAyZC1iYmE3LWE4YzFjNGYwYzU3NyIsImRldmljZXR5cGUiOiIzIiwieC1kZXZpY2UiOiIyLTEifSwidSI6IjU3NzQwNzI4OCIsInYiOiIxNzcxMDM2NjM3In0.JRE0TwLoMj3ZKXJgObM2pMfyVNGPbps8JKrCHd97DAE',
        'token': '2062a4eea58c42c6a01a1771036637008329922',
        'x-request-id': '9bf0f125-5c61-4058-9646-c533e64fe2f8',
        'accept': 'application/json, text/plain, */*',
        'accept-language': 'pt',
        'cache-control': 'no-cache',
        'pragma': 'no-cache'
      }
    });

    if (!response.ok) {
        return { success: false, error: `Erro API: ${response.status}` };
    }

    const data = await response.json();

    if (data.code === 0 && data.success && data.data && data.data.qrCode) {
        return {
            success: true,
            data: {
                qrCode: data.data.qrCode,
                url: data.data.url, // URL para gerar o QR Code visualmente, ou usar biblioteca JS
                amount: AMOUNT
            }
        };
    } else {
        return { success: false, error: data.msg || 'Erro na geração do PIX' };
    }

  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erro inesperado na Action';
    return { success: false, error: message };
  }
}
