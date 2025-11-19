# NextJob - Análise Inteligente de Currículos com IA

<div align="center">
  <img src="https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white" />
  <img src="https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=spring&logoColor=white" />
  <img src="https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white" />
  <img src="https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" />
</div>

## 📋 Sobre o Projeto

O NextJob nasceu da necessidade de democratizar a análise profissional de currículos. Desenvolvi esta solução completa que integra mobile, backend e inteligência artificial para ajudar candidatos a melhorarem seus currículos de forma prática e acessível.

O sistema analisa currículos usando IA generativa (Groq Llama 3.3 70B) e retorna insights detalhados: pontuação geral, habilidades identificadas, pontos fortes, áreas de melhoria e recomendações personalizadas. Tudo isso em poucos segundos!

### 🎯 O que o NextJob faz

Este projeto foi desenvolvido como Global Solution e implementa uma arquitetura moderna com três camadas principais:

- **Mobile (React Native)**: Interface onde o usuário cola o texto do currículo e visualiza a análise
- **Backend (Java Spring Boot)**: API REST que processa as requisições e se comunica com a IA
- **IA (Groq API)**: Motor de análise usando modelo Llama 3.3 com 70 bilhões de parâmetros

A integração entre essas três camadas foi o grande desafio técnico do projeto, garantindo que mobile e backend conversem de forma segura e eficiente.

## 👥 Equipe

Pedro Gomes - RM 553907
Luiz Felipe Abreu - RM 555197
Matheus Munuera - RM 557812

**Design no Figma:** [Ver protótipo completo](https://www.figma.com/design/0quOFgfNiUSZooccz78VtJ/Sem-t%C3%ADtulo?node-id=0-1&p=f&t=KzGC9d7zhpeP6CXx-0)

## 🏗️ Arquitetura do Sistema

O projeto segue uma arquitetura em três camadas que garante separação de responsabilidades e facilita manutenção:

```
┌─────────────────────────────────────────────────────────────┐
│                     CAMADA MOBILE                           │
│                   (React Native + Expo)                     │
│  - Interface do usuário                                     │
│  - Gerenciamento de autenticação (Firebase Auth)           │
│  - Armazenamento de dados (Firestore)                      │
└──────────────────────┬──────────────────────────────────────┘
                       │ HTTP POST
                       │ /api/analyze-resume
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                    CAMADA BACKEND                           │
│                (Java Spring Boot + Maven)                   │
│  - Validação de requisições                                 │
│  - Gerenciamento de API Keys (segurança)                   │
│  - Processamento de prompts para IA                        │
│  - Formatação de respostas                                 │
└──────────────────────┬──────────────────────────────────────┘
                       │ HTTPS + Bearer Token
                       │ Groq API
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                  CAMADA DE IA                               │
│              (Groq API - Llama 3.3 70B)                     │
│  - Análise semântica do currículo                          │
│  - Identificação de habilidades e experiências             │
│  - Geração de insights e recomendações                     │
└─────────────────────────────────────────────────────────────┘
```

### Por que essa arquitetura?

Optei por essa separação porque:

1. **Segurança**: A API Key da Groq fica protegida no backend, nunca exposta no mobile
2. **Escalabilidade**: Posso adicionar web frontend sem duplicar código de IA
3. **Manutenção**: Se eu quiser trocar de modelo de IA, só mexo no backend
4. **Performance**: Backend pode implementar cache e otimizações

## ✨ Funcionalidades Implementadas

### 🔐 Sistema de Autenticação
- Login e cadastro com email/senha via Firebase Authentication
- Gerenciamento automático de sessões
- Proteção de rotas (só acessa quem está logado)

### 🤖 Análise Inteligente de Currículos
- Cole o texto do seu currículo direto no app
- IA analisa em menos de 10 segundos
- **Score de 0 a 100** baseado em critérios profissionais
- **Habilidades identificadas** com nível de proficiência (Básico, Intermediário, Avançado)
- **Pontos fortes** destacados automaticamente
- **Áreas de melhoria** para você trabalhar
- **Recomendações práticas** para melhorar seu perfil

### 📄 Gerenciamento de Currículos
- Crie múltiplos currículos
- Visualize histórico de análises
- Edite e atualize informações
- Delete currículos antigos

### 🎨 Interface Intuitiva
- Design moderno baseado no protótipo Figma
- Componentes reutilizáveis e consistentes
- Feedback visual em todas as ações
- Navegação fluida entre telas

## 🛠️ Stack Tecnológica

### Frontend Mobile
- **React Native 0.81** - Escolhi por ser multiplataforma e ter grande comunidade
- **Expo SDK 54** - Facilitou muito o desenvolvimento e testes
- **TypeScript** - Essencial para evitar bugs em produção
- **React Navigation 7** - Navegação entre telas
- **Firebase SDK** - Autenticação e banco de dados

### Backend
- **Java 17** - Linguagem robusta e amplamente usada na indústria
- **Spring Boot 3.2** - Framework que acelerou o desenvolvimento da API
- **Maven** - Gerenciamento de dependências
- **OkHttp** - Cliente HTTP para comunicação com Groq API
- **Lombok** - Reduziu bastante código boilerplate

### Inteligência Artificial
- **Groq API** - Plataforma de IA com baixa latência
- **Llama 3.3 70B** - Modelo de linguagem open-source escolhido pela qualidade das análises
- **Prompt Engineering** - Desenvolvi prompts específicos para análise de currículos

### Infraestrutura
- **Firebase Authentication** - Gerenciamento de usuários
- **Cloud Firestore** - Banco de dados NoSQL para armazenar currículos
- **Maven Repository** - Distribuição de dependências Java

## 📁 Estrutura do Projeto Mobile

```
IOT/
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── Logo.tsx
│   │   ├── Header.tsx
│   │   ├── Input.tsx
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── analysis/       # Componentes de análise
│   │       ├── ScoreCard.tsx
│   │       ├── SkillsCard.tsx
│   │       ├── ListCard.tsx
│   │       └── ActionButtons.tsx
│   ├── contexts/           # Gerenciamento de estado global
│   │   ├── AuthContext.tsx
│   │   └── ResumeContext.tsx
│   ├── screens/           # Telas principais
│   │   ├── LoginScreen.tsx
│   │   ├── RegisterScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── ResumesScreen.tsx
│   │   ├── CreateResumeScreen.tsx
│   │   ├── ViewResumeScreen.tsx
│   │   └── AnalysisScreen.tsx
│   ├── services/          # Comunicação com APIs
│   │   ├── authService.ts
│   │   ├── firestoreService.ts
│   │   └── groqService.ts      # Chama o backend Java
│   ├── types/             # Definições TypeScript
│   │   ├── auth.ts
│   │   ├── resume.ts
│   │   ├── analysis.ts
│   │   └── navigation.ts
│   └── navigation/        # Configuração de rotas
│       └── AppNavigator.tsx
├── assets/                # Imagens e ícones
├── App.tsx               # Componente raiz
├── FirebaseConfig.ts     # Credenciais Firebase
├── .env                  # Variáveis de ambiente (não commitado)
├── package.json
└── tsconfig.json
```

## 🚀 Como Rodar o Projeto

Aqui está o passo a passo completo para rodar a solução. Você precisa subir tanto o backend Java quanto o mobile.

### 📋 Pré-requisitos

#### Para o Backend Java:
- **Java 17** ou superior ([baixar aqui](https://www.oracle.com/java/technologies/downloads/#java17))
- **Maven 3.9+** ([baixar aqui](https://maven.apache.org/download.cgi))
- Editor: IntelliJ IDEA, VS Code ou Eclipse

#### Para o Mobile:
- **Node.js 20.16** ou superior ([baixar aqui](https://nodejs.org/))
- **npm** ou **yarn** (vem com Node.js)
- **Expo CLI** (instalado automaticamente com dependências)
- Smartphone com aplicativo **Expo Go** ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) | [iOS](https://apps.apple.com/app/expo-go/id982107779))
- Ou emulador Android Studio/iOS Simulator

---

### 🔧 Passo 1: Configurar o Backend Java

#### 1.1 Entre na pasta do backend

```bash
cd backend-java
```

#### 1.2 Configure a API Key da Groq

O backend precisa da chave da Groq para se comunicar com a IA. Crie um arquivo `.env` na pasta `backend-java/`:

```env
GROQ_API_KEY=sua_chave_aqui
```

**Como conseguir a chave:**
1. Acesse [console.groq.com](https://console.groq.com/)
2. Crie uma conta gratuita
3. Vá em **API Keys** → **Create API Key**
4. Copie e cole no arquivo `.env`

#### 1.3 Compile o projeto

```bash
mvn clean install -DskipTests
```

Isso vai baixar todas as dependências (Spring Boot, OkHttp, Lombok) e criar o arquivo JAR na pasta `target/`.

#### 1.4 Execute o backend

**Opção 1 - Via Maven:**
```bash
mvn spring-boot:run
```

**Opção 2 - Via JAR (se porta 8080 já estiver em uso):**
```bash
java -jar target/resume-analyzer-1.0.0.jar
```

#### 1.5 Verifique se está rodando

Abra o navegador e acesse:
```
http://localhost:8080/api/health
```

Deve retornar algo assim:
```json
{
  "status": "UP",
  "timestamp": "2025-06-11T10:30:00.000Z",
  "service": "NextJob Resume Analyzer API",
  "version": "1.0.0"
}
```

✅ **Backend pronto!** Deixe o terminal aberto e rodando.

---

### 📱 Passo 2: Configurar o Mobile

#### 2.1 Abra um novo terminal e vá para a pasta do mobile

```bash
cd IOT
```

#### 2.2 Instale as dependências

```bash
npm install
```

Isso vai instalar: React Native, Expo, Firebase, TypeScript e todas as bibliotecas necessárias.

#### 2.3 Configure o Firebase

Edite o arquivo `FirebaseConfig.ts` com suas credenciais:

```typescript
const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "SEU_PROJECT_ID.firebaseapp.com",
  projectId: "SEU_PROJECT_ID",
  storageBucket: "SEU_PROJECT_ID.appspot.com",
  messagingSenderId: "SEU_MESSAGING_SENDER_ID",
  appId: "SEU_APP_ID"
};
```

**Como obter as credenciais:**
1. Acesse [Firebase Console](https://console.firebase.google.com/)
2. Crie um projeto ou selecione um existente
3. Vá em **Project Settings** → **General**
4. Role até **Your apps** e copie as configurações

**Ative a autenticação:**
1. No Firebase Console, vá em **Authentication**
2. Clique em **Get Started**
3. Ative **Email/Password**

#### 2.4 Execute o app

```bash
npm start
```

Isso vai abrir o **Metro Bundler** no navegador. Você verá um QR Code.

#### 2.5 Teste no seu celular

1. Abra o app **Expo Go** no seu smartphone
2. Escaneie o QR Code que apareceu no navegador
3. Aguarde o app carregar (primeira vez demora um pouco)

**Ou teste no emulador:**
- Android: Pressione `a` no terminal
- iOS: Pressione `i` no terminal

---

### 🧪 Testando a Integração Completa

Com backend e mobile rodando, vamos testar:

1. **Abra o app** no celular/emulador
2. **Faça login** ou crie uma conta
3. Na tela inicial, clique em **Criar Novo Currículo**
4. Cole um texto de currículo (pode ser simples, exemplo abaixo)
5. Clique em **Analisar com IA**
6. Aguarde 5-10 segundos

**Exemplo de currículo para teste:**
```
João Silva
Desenvolvedor Full Stack

Experiência:
- 3 anos como desenvolvedor Java
- Trabalhou com Spring Boot e microserviços
- Experiência em React e Node.js

Habilidades:
- Java, Spring Boot
- JavaScript, React, Node.js
- SQL, MongoDB
- Git, Docker

Formação:
- Bacharelado em Ciência da Computação - USP (2018-2022)
```

**O que deve acontecer:**
- Mobile envia requisição para `http://localhost:8080/api/analyze-resume`
- Backend processa e chama Groq API
- IA analisa e retorna JSON estruturado
- Mobile exibe: score, habilidades, pontos fortes, melhorias, recomendações

**Se der erro:**
- Verifique se backend está rodando (terminal deve mostrar logs)
- Verifique se `.env` do backend tem a GROQ_API_KEY correta
- Veja os logs do backend para entender o erro

---

### 📊 Estrutura de Resposta da IA

A API retorna este formato JSON:

```json
{
  "score": 75,
  "skills": [
    {
      "name": "Java",
      "level": "Avançado",
      "percentage": 90
    },
    {
      "name": "React",
      "level": "Intermediário",
      "percentage": 70
    }
  ],
  "strengths": [
    "Experiência sólida em Java e Spring Boot",
    "Conhecimento full stack"
  ],
  "improvements": [
    "Adicionar certificações",
    "Detalhar projetos específicos"
  ],
  "recommendations": [
    "Considerar certificação Oracle Java",
    "Criar portfólio no GitHub"
  ]
}
```

Essa estrutura é processada pelo mobile e renderizada na tela de análise com componentes visuais.

---

## 🐛 Resolução de Problemas

### Backend não inicia
- **Erro**: `Port 8080 was already in use`
- **Solução**: Mate o processo na porta 8080 ou use o JAR diretamente
```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <número_do_processo> /F

# Ou rode direto o JAR
java -jar target/resume-analyzer-1.0.0.jar
```

---

## 📚 Dependências Principais

### Mobile (package.json)
```json
{
  "expo": "~54.0.0",
  "react": "18.3.1",
  "react-native": "0.81.0",
  "typescript": "~5.7.2",
  "firebase": "^9.0.0",
  "@react-navigation/native": "^7.0.0",
  "@react-navigation/native-stack": "^7.1.10"
}
```

### Backend (pom.xml)
```xml
<dependencies>
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
    <version>3.2.0</version>
  </dependency>
  <dependency>
    <groupId>com.squareup.okhttp3</groupId>
    <artifactId>okhttp</artifactId>
    <version>4.12.0</version>
  </dependency>
  <dependency>
    <groupId>org.projectlombok</groupId>
    <artifactId>lombok</artifactId>
    <version>1.18.30</version>
  </dependency>
</dependencies>
```

---


## 📄 Licença

Este projeto foi desenvolvido para fins acadêmicos (Global Solution - FIAP 2025).

---





