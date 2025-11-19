package com.nextjob.resumeanalyzer.controller;

import com.nextjob.resumeanalyzer.dto.ErrorResponse;
import com.nextjob.resumeanalyzer.dto.ResumeAnalysisRequest;
import com.nextjob.resumeanalyzer.dto.ResumeAnalysisResponse;
import com.nextjob.resumeanalyzer.service.GroqService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

/**
 * Controller REST para análise de currículos
 * Expõe endpoints que serão consumidos pelo mobile e web frontend
 */
@RestController
@RequestMapping("/api")
public class ResumeAnalyzerController {

    @Autowired
    private GroqService groqService;

    /**
     * Health check endpoint
     */
    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> healthCheck() {
        Map<String, Object> health = new HashMap<>();
        health.put("status", "UP");
        health.put("timestamp", LocalDateTime.now());
        health.put("service", "NextJob Resume Analyzer API");
        health.put("version", "1.0.0");
        return ResponseEntity.ok(health);
    }

    /**
     * Endpoint principal: Analisa um currículo usando IA Groq
     * 
     * POST /api/analyze-resume
     * Body: { "resumeText": "...", "fileName": "...", "fileSize": "..." }
     * 
     * @param request Dados do currículo a ser analisado
     * @return Análise completa com score, skills, pontos fortes, melhorias e recomendações
     */
    @PostMapping("/analyze-resume")
    public ResponseEntity<?> analyzeResume(@Valid @RequestBody ResumeAnalysisRequest request) {
        try {
            System.out.println("📄 Analisando currículo: " + request.getFileName());
            System.out.println("📏 Tamanho do texto: " + request.getResumeText().length() + " caracteres");

            ResumeAnalysisResponse response = groqService.analyzeResume(
                request.getResumeText(),
                request.getFileName(),
                request.getFileSize()
            );

            System.out.println("✅ Análise concluída - Score: " + response.getOverallScore());
            return ResponseEntity.ok(response);

        } catch (IllegalArgumentException e) {
            if ("NOT_A_RESUME".equals(e.getMessage())) {
                return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(ErrorResponse.builder()
                        .timestamp(LocalDateTime.now())
                        .status(400)
                        .error("Bad Request")
                        .message("O texto enviado não parece ser um currículo profissional. " +
                                "Certifique-se de que contém informações como nome, contato, experiência e habilidades.")
                        .path("/api/analyze-resume")
                        .build());
            }
            return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(ErrorResponse.builder()
                    .timestamp(LocalDateTime.now())
                    .status(400)
                    .error("Bad Request")
                    .message(e.getMessage())
                    .path("/api/analyze-resume")
                    .build());

        } catch (Exception e) {
            System.err.println("❌ Erro ao analisar currículo: " + e.getMessage());
            e.printStackTrace();
            
            return ResponseEntity
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(ErrorResponse.builder()
                    .timestamp(LocalDateTime.now())
                    .status(500)
                    .error("Internal Server Error")
                    .message("Erro ao processar análise. Verifique a chave da API Groq e a conexão.")
                    .path("/api/analyze-resume")
                    .build());
        }
    }

    /**
     * Endpoint de teste: Retorna informações sobre a API
     */
    @GetMapping("/info")
    public ResponseEntity<Map<String, Object>> info() {
        Map<String, Object> info = new HashMap<>();
        info.put("name", "NextJob Resume Analyzer API");
        info.put("description", "Backend REST API para análise inteligente de currículos");
        info.put("version", "1.0.0");
        info.put("ai_model", "Groq Llama 3.3 70B Versatile");
        info.put("endpoints", Map.of(
            "health", "GET /api/health",
            "analyze", "POST /api/analyze-resume",
            "info", "GET /api/info"
        ));
        return ResponseEntity.ok(info);
    }
}
