package com.nextjob.resumeanalyzer.dto;

import com.nextjob.resumeanalyzer.model.Skill;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * DTO para resposta da análise de currículo
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ResumeAnalysisResponse {
    
    /**
     * Nome do arquivo analisado
     */
    private String fileName;
    
    /**
     * Tamanho do arquivo
     */
    private String fileSize;
    
    /**
     * Score geral do currículo (0-100)
     */
    private Integer overallScore;
    
    /**
     * Lista de habilidades identificadas
     */
    private List<Skill> skills;
    
    /**
     * Pontos fortes identificados
     */
    private List<String> strengths;
    
    /**
     * Áreas de melhoria
     */
    private List<String> improvements;
    
    /**
     * Recomendações personalizadas
     */
    private List<String> recommendations;
}
