package com.nextjob.resumeanalyzer;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * NextJob Resume Analyzer API
 * 
 * Backend REST API para análise inteligente de currículos usando IA Groq (Llama 3.3).
 * Integra com aplicativo mobile React Native e frontend web.
 * 
 * @author NextJob Team
 * @version 1.0.0
 */
@SpringBootApplication
public class ResumeAnalyzerApplication {

    public static void main(String[] args) {
        SpringApplication.run(ResumeAnalyzerApplication.class, args);
        System.out.println("\n🚀 NextJob Resume Analyzer API rodando!");
        System.out.println("📡 Acesse: http://localhost:8080");
        System.out.println("📚 Health check: http://localhost:8080/api/health\n");
    }
}
