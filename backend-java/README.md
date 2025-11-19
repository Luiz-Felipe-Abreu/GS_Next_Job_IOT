# 🚀 NextJob Resume Analyzer API

Backend REST API desenvolvido em **Java Spring Boot** para análise inteligente de currículos usando **IA Generativa Groq (Llama 3.3 70B)**.

Esta API integra o aplicativo mobile React Native com um frontend web, cumprindo os requisitos de integração interdisciplinar do projeto.

---

## 📋 Sobre o Projeto

Este backend processa currículos enviados por clientes (mobile/web) e retorna análises detalhadas usando Deep Learning através da API Groq:

- **Score geral** (0-100)
- **Habilidades identificadas** com níveis (Básico, Intermediário, Avançado)
- **Pontos fortes** do candidato
- **Áreas de melhoria**
- **Recomendações personalizadas**

---

## 🛠️ Tecnologias

- **Java 17**
- **Spring Boot 3.2.0**
- **Maven** (gerenciador de dependências)
- **OkHttp** (cliente HTTP para Groq API)
- **Lombok** (redução de boilerplate)
- **Jackson** (processamento JSON)

---

## 📁 Estrutura do Projeto

```
backend-java/
├── src/main/java/com/nextjob/resumeanalyzer/
│   ├── ResumeAnalyzerApplication.java    # Classe principal
│   ├── config/
│   │   └── CorsConfig.java               # Configuração CORS
│   ├── controller/
│   │   └── ResumeAnalyzerController.java # Endpoints REST
│   ├── service/
│   │   └── GroqService.java              # Integração com IA Groq
│   ├── dto/
│   │   ├── ResumeAnalysisRequest.java    # Request DTO
│   │   ├── ResumeAnalysisResponse.java   # Response DTO
│   │   └── ErrorResponse.java            # Error DTO
│   └── model/
│       └── Skill.java                    # Modelo de habilidade
├── src/main/resources/
│   └── application.properties            # Configurações
├── pom.xml                               # Dependências Maven
├── test-api.html                         # 🆕 Testador visual da API
├── .env                                  # Variáveis de ambiente
└── README.md                             # Esta documentação
```

---

## 🔑 Pré-requisitos

### 1. Instalar Java 17+

**Windows:**
```powershell
# Verificar se Java está instalado
java -version

# Se não tiver, baixe em: https://adoptium.net/
```

**Verificação:**
```bash
java -version
# Deve mostrar: openjdk version "17.x.x" ou superior
```

### 2. Instalar Maven

**Windows:**
```powershell
# Verificar se Maven está instalado
mvn -version

# Se não tiver, baixe em: https://maven.apache.org/download.cgi
```

### 3. Obter API Key do Groq (Gratuita)

1. Acesse: https://console.groq.com/
2. Faça login/cadastro
3. Vá em **API Keys**
4. Clique em **Create API Key**
5. Copie a chave gerada

---

## ⚙️ Configuração

### 1. Clonar/Navegar para a pasta do backend

```powershell
cd backend-java
```

### 2. Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
GROQ_API_KEY=sua_chave_groq_aqui
```

⚠️ **IMPORTANTE:** 
- Substitua `sua_chave_groq_aqui` pela sua chave real
- Nunca commite o arquivo `.env` no Git!
- Adicione `.env` ao `.gitignore`

### 3. Instalar dependências

```powershell
mvn clean install
```

---

## 🚀 Como Rodar

### Opção 1: Maven (Recomendado)

```powershell
# Setar a variável de ambiente primeiro
$env:GROQ_API_KEY="sua_chave_groq_aqui"

# Rodar o servidor
mvn spring-boot:run
```

### Opção 2: Compilar e executar JAR

```powershell
# Compilar
mvn clean package

# Rodar
$env:GROQ_API_KEY="sua_chave_groq_aqui"
java -jar target/resume-analyzer-1.0.0.jar
```

**Servidor rodando em:** `http://localhost:8080`

---

## 📡 Endpoints da API

### 1. Health Check

```http
GET http://localhost:8080/api/health
```

**Resposta:**
```json
{
  "status": "UP",
  "timestamp": "2025-11-19T10:30:00",
  "service": "NextJob Resume Analyzer API",
  "version": "1.0.0"
}
```

---

### 2. Informações da API

```http
GET http://localhost:8080/api/info
```

**Resposta:**
```json
{
  "name": "NextJob Resume Analyzer API",
  "description": "Backend REST API para análise inteligente de currículos",
  "version": "1.0.0",
  "ai_model": "Groq Llama 3.3 70B Versatile",
  "endpoints": {
    "health": "GET /api/health",
    "analyze": "POST /api/analyze-resume",
    "info": "GET /api/info"
  }
}
```

---

### 3. Analisar Currículo (Principal)

```http
POST http://localhost:8080/api/analyze-resume
Content-Type: application/json

{
  "resumeText": "João Silva\nDesenvolvedor Full Stack\n...",
  "fileName": "curriculo.pdf",
  "fileSize": "2.5 KB"
}
```

**Resposta de Sucesso (200):**
```json
{
  "fileName": "curriculo.pdf",
  "fileSize": "2.5 KB",
  "overallScore": 85,
  "skills": [
    {
      "name": "Java",
      "level": "Avançado",
      "percentage": 90
    },
    {
      "name": "React",
      "level": "Intermediário",
      "percentage": 75
    }
  ],
  "strengths": [
    "Experiência sólida em desenvolvimento backend",
    "Boas práticas de código documentadas"
  ],
  "improvements": [
    "Adicionar mais detalhes sobre projetos específicos",
    "Incluir certificações relevantes"
  ],
  "recommendations": [
    "Participar de projetos open source",
    "Obter certificação em Cloud Computing"
  ]
}
```

**Resposta de Erro (400) - Não é um currículo:**
```json
{
  "timestamp": "2025-11-19T10:30:00",
  "status": 400,
  "error": "Bad Request",
  "message": "O texto enviado não parece ser um currículo profissional...",
  "path": "/api/analyze-resume"
}
```

---

## 🧪 Testar a API

### 🎨 Testador Visual (Recomendado)

Use o testador HTML interativo incluído no projeto:

```powershell
# Abrir o testador no navegador
start test-api.html
```

**Funcionalidades:**
- ✅ Testa os 3 endpoints (Health, Info, Analyze)
- ✅ Interface visual amigável
- ✅ Currículo exemplo pré-carregado
- ✅ Resultados formatados em JSON
- ✅ Indicador de status da API

---

### Usando cURL (PowerShell)

```powershell
# Health check
curl http://localhost:8080/api/health

# Analisar currículo
$body = @{
    resumeText = "João Silva`nDesenvolvedor Java Senior`nEmail: joao@email.com`n`nExperiência:`n- 5 anos com Spring Boot`n- 3 anos com React`n`nHabilidades:`n- Java, Python, JavaScript`n- SQL, MongoDB`n- Git, Docker"
    fileName = "curriculo.txt"
    fileSize = "1.2 KB"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:8080/api/analyze-resume" -Method POST -Body $body -ContentType "application/json"
```

### Usando Postman ou Insomnia

1. Método: `POST`
2. URL: `http://localhost:8080/api/analyze-resume`
3. Headers: `Content-Type: application/json`
4. Body (raw JSON):
```json
{
  "resumeText": "Seu currículo completo aqui...",
  "fileName": "curriculo.pdf",
  "fileSize": "2 KB"
}
```

💡 **Dica:** Use o `test-api.html` para testes mais rápidos e visuais!

---

## 🔗 Integração com Mobile

No seu app React Native, modifique o arquivo `src/services/groqService.ts`:

```typescript
// Trocar a URL da API Groq por:
const BACKEND_URL = 'http://localhost:8080/api/analyze-resume';
// ou use o IP da máquina: 'http://192.168.1.X:8080/api/analyze-resume'

export async function analyzeResumeWithGroq(
  resumeText: string,
  fileName: string,
  fileSize: string
): Promise<AnalysisResult> {
  const response = await axios.post(BACKEND_URL, {
    resumeText,
    fileName,
    fileSize
  });
  
  return response.data;
}
```

---

## 🌐 Deploy (Opcional)

### Railway (Gratuito)

1. Crie conta em: https://railway.app/
2. Conecte o GitHub
3. Deploy do backend
4. Adicione variável: `GROQ_API_KEY`

### Render (Gratuito)

1. Crie conta em: https://render.com/
2. New → Web Service
3. Conecte repositório
4. Build: `mvn clean package`
5. Start: `java -jar target/resume-analyzer-1.0.0.jar`
6. Adicione variável: `GROQ_API_KEY`

---

## 🐛 Troubleshooting

### Erro: "GROQ_API_KEY não encontrada"

```powershell
# Setar variável no PowerShell
$env:GROQ_API_KEY="sua_chave_aqui"
```

### Erro: "Port 8080 already in use"

```powershell
# Encontrar processo usando a porta
Get-Process -Id (Get-NetTCPConnection -LocalPort 8080).OwningProcess

# Matar o processo
Stop-Process -Id <PID> -Force

# Ou trocar a porta no application.properties
server.port=8081
```

### Erro de compilação Maven

```powershell
# Limpar e reinstalar
mvn clean
mvn install -U
```

---

## 📊 Arquitetura da Solução

```
┌─────────────┐         ┌──────────────────┐         ┌─────────────┐
│   Mobile    │────────▶│   Backend Java   │────────▶│  Groq API   │
│ React Native│  HTTP   │   Spring Boot    │  HTTPS  │ (Llama 3.3) │
└─────────────┘         └──────────────────┘         └─────────────┘
                                │
                                │ HTTP
                                ▼
                        ┌──────────────────┐
                        │   Web Frontend   │
                        │   HTML/React     │
                        └──────────────────┘
```

---

## 👨‍💻 Autor

NextJob Team - Global Solution 2025

---

## 📄 Licença

Este projeto faz parte do trabalho acadêmico da disciplina de IOT e Deep Learning.
