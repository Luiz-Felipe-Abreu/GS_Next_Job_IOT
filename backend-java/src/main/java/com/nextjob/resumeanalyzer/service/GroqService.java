package com.nextjob.resumeanalyzer.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.nextjob.resumeanalyzer.dto.ResumeAnalysisResponse;
import com.nextjob.resumeanalyzer.model.Skill;
import okhttp3.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.TimeUnit;

/**
 * Serviço responsável pela integração com a API Groq (IA Generativa)
 * Utiliza o modelo Llama 3.3 70B para análise inteligente de currículos
 */
@Service
public class GroqService {

    @Value("${groq.api.key}")
    private String apiKey;

    @Value("${groq.api.url:https://api.groq.com/openai/v1/chat/completions}")
    private String apiUrl;

    private final OkHttpClient httpClient;
    private final ObjectMapper objectMapper;

    public GroqService() {
        this.httpClient = new OkHttpClient.Builder()
                .connectTimeout(30, TimeUnit.SECONDS)
                .readTimeout(60, TimeUnit.SECONDS)
                .writeTimeout(30, TimeUnit.SECONDS)
                .build();
        this.objectMapper = new ObjectMapper();
    }

    /**
     * Valida se o documento é realmente um currículo profissional
     */
    public boolean validateIsResume(String resumeText) throws IOException {
        String validationPrompt = String.format("""
            Analise o seguinte texto e determine se é um CURRÍCULO PROFISSIONAL ou não.
            
            TEXTO:
            %s
            
            Um currículo profissional geralmente contém:
            - Nome do candidato
            - Informações de contato (email, telefone)
            - Experiência profissional ou educação
            - Habilidades técnicas ou competências
            
            Responda APENAS com "SIM" se for um currículo ou "NÃO" se não for.
            """, resumeText.substring(0, Math.min(1000, resumeText.length())));

        String requestBody = objectMapper.writeValueAsString(new GroqRequest(
            "llama-3.3-70b-versatile",
            List.of(
                new Message("system", "Você é um especialista em identificar documentos. Seja objetivo e direto."),
                new Message("user", validationPrompt)
            ),
            0.3,
            10
        ));

        Request request = new Request.Builder()
                .url(apiUrl)
                .addHeader("Authorization", "Bearer " + apiKey)
                .addHeader("Content-Type", "application/json")
                .post(RequestBody.create(requestBody, MediaType.parse("application/json")))
                .build();

        try (Response response = httpClient.newCall(request).execute()) {
            if (!response.isSuccessful()) {
                throw new IOException("Erro na API Groq: " + response.code());
            }

            String responseBody = response.body().string();
            JsonNode root = objectMapper.readTree(responseBody);
            String answer = root.path("choices").get(0).path("message").path("content").asText().trim().toUpperCase();

            return answer.contains("SIM");
        }
    }

    /**
     * Analisa o currículo e retorna insights detalhados
     */
    public ResumeAnalysisResponse analyzeResume(String resumeText, String fileName, String fileSize) throws IOException {
        // Validar se é um currículo
        if (!validateIsResume(resumeText)) {
            throw new IllegalArgumentException("NOT_A_RESUME");
        }

        String analysisPrompt = String.format("""
            Analise o seguinte CURRÍCULO PROFISSIONAL e forneça uma avaliação DETALHADA em formato JSON.
            
            CURRÍCULO:
            %s
            
            Retorne APENAS um JSON válido (sem markdown, sem ```json) com esta estrutura EXATA:
            {
              "overallScore": <número de 0 a 100>,
              "skills": [
                {
                  "name": "<nome da habilidade>",
                  "level": "<Básico|Intermediário|Avançado>",
                  "percentage": <0-100>
                }
              ],
              "strengths": ["<ponto forte 1>", "<ponto forte 2>", ...],
              "improvements": ["<melhoria 1>", "<melhoria 2>", ...],
              "recommendations": ["<recomendação 1>", "<recomendação 2>", ...]
            }
            
            INSTRUÇÕES:
            - overallScore: Avaliação geral (0-100) baseado em completude, clareza e profissionalismo
            - skills: Liste 5-10 habilidades técnicas e comportamentais identificadas
            - strengths: 3-5 pontos fortes do candidato
            - improvements: 3-5 áreas que podem ser melhoradas
            - recommendations: 3-5 recomendações práticas e acionáveis
            
            IMPORTANTE: Retorne APENAS o JSON, sem texto adicional.
            """, resumeText);

        String requestBody = objectMapper.writeValueAsString(new GroqRequest(
            "llama-3.3-70b-versatile",
            List.of(
                new Message("system", "Você é um especialista em RH e análise de currículos. Responda APENAS com JSON válido."),
                new Message("user", analysisPrompt)
            ),
            0.7,
            2000
        ));

        Request request = new Request.Builder()
                .url(apiUrl)
                .addHeader("Authorization", "Bearer " + apiKey)
                .addHeader("Content-Type", "application/json")
                .post(RequestBody.create(requestBody, MediaType.parse("application/json")))
                .build();

        try (Response response = httpClient.newCall(request).execute()) {
            if (!response.isSuccessful()) {
                throw new IOException("Erro na API Groq: " + response.code());
            }

            String responseBody = response.body().string();
            JsonNode root = objectMapper.readTree(responseBody);
            String aiResponse = root.path("choices").get(0).path("message").path("content").asText().trim();

            // Remover markdown se houver
            aiResponse = aiResponse.replaceAll("```json\\s*", "").replaceAll("```\\s*", "").trim();

            // Parse do JSON
            JsonNode analysis = objectMapper.readTree(aiResponse);

            return ResumeAnalysisResponse.builder()
                    .fileName(fileName != null ? fileName : "Currículo")
                    .fileSize(fileSize != null ? fileSize : "N/A")
                    .overallScore(analysis.path("overallScore").asInt(0))
                    .skills(parseSkills(analysis.path("skills")))
                    .strengths(parseStringList(analysis.path("strengths")))
                    .improvements(parseStringList(analysis.path("improvements")))
                    .recommendations(parseStringList(analysis.path("recommendations")))
                    .build();
        }
    }

    private List<Skill> parseSkills(JsonNode skillsNode) {
        List<Skill> skills = new ArrayList<>();
        if (skillsNode.isArray()) {
            for (JsonNode node : skillsNode) {
                skills.add(new Skill(
                    node.path("name").asText(),
                    node.path("level").asText(),
                    node.path("percentage").asInt(0)
                ));
            }
        }
        return skills;
    }

    private List<String> parseStringList(JsonNode arrayNode) {
        List<String> list = new ArrayList<>();
        if (arrayNode.isArray()) {
            for (JsonNode node : arrayNode) {
                list.add(node.asText());
            }
        }
        return list;
    }

    // Classes internas para requisição
    private record GroqRequest(String model, List<Message> messages, double temperature, int max_tokens) {}
    private record Message(String role, String content) {}
}
