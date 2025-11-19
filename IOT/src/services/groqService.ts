import axios, { AxiosError } from 'axios';

// URL do backend Java Spring Boot
// PRODUÇÃO: Trocar para URL do deploy (Railway, Render, etc.)
// DESENVOLVIMENTO LOCAL: Use o IP da sua máquina (encontre com ipconfig)
const BACKEND_API_URL = 'http://localhost:8080/api/analyze-resume';

// ⚠️ IMPORTANTE: Para testar no mobile físico/emulador, use o IP da sua máquina:
// Exemplo: const BACKEND_API_URL = 'http://192.168.1.10:8080/api/analyze-resume';
// Para encontrar seu IP: rode "ipconfig" no PowerShell e procure "IPv4 Address"

interface BackendErrorResponse {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
}

export interface Skill {
  name: string;
  level: 'Básico' | 'Intermediário' | 'Avançado';
  percentage: number;
}

export interface AnalysisResult {
  fileName: string;
  fileSize: string;
  overallScore: number;
  skills: Skill[];
  strengths: string[];
  improvements: string[];
  recommendations: string[];
}

// Interfaces removidas - validação agora é feita no backend

/**
 * Analisa um currículo usando o Backend Java Spring Boot
 * O backend processa a IA Groq e retorna os resultados
 */
export async function analyzeResumeWithGroq(
  resumeText: string,
  fileName: string,
  fileSize: string
): Promise<AnalysisResult> {
  try {
    console.log('🔍 Iniciando análise via backend...');
    console.log('📡 URL do backend:', BACKEND_API_URL);
    console.log('📝 Texto extraído (primeiros 200 chars):', resumeText.substring(0, 200));
    
    // Enviar requisição para o backend Java
    const response = await axios.post<AnalysisResult>(
      BACKEND_API_URL,
      {
        resumeText,
        fileName,
        fileSize
      },
      {
        headers: {
          'Content-Type': 'application/json',
        },
        timeout: 60000, // 60 segundos
      }
    );

    console.log('✅ Análise recebida do backend!');
    console.log('📊 Score:', response.data.overallScore);
    
    return response.data;

  } catch (error) {
    const axiosError = error as AxiosError<BackendErrorResponse>;
    
    console.error('❌ Erro ao chamar backend:', axiosError.response?.data || axiosError.message);
    
    // Tratar erro específico de "não é um currículo"
    if (axiosError.response?.data?.message?.includes('não parece ser um currículo')) {
      throw new Error('NOT_A_RESUME');
    }

    // Tratar erro de conexão
    if (axiosError.code === 'ECONNREFUSED' || axiosError.code === 'ERR_NETWORK') {
      throw new Error(
        'Não foi possível conectar ao backend. Verifique se o servidor está rodando em ' + BACKEND_API_URL
      );
    }
    
    const errorMessage = axiosError.response?.data?.message || 
      'Falha ao analisar currículo. Verifique a conexão com o backend.';
    
    throw new Error(errorMessage);
  }
}

// Funções de prompt e parse removidas - agora são feitas no backend Java