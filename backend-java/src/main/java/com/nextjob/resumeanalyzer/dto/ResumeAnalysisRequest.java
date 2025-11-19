package com.nextjob.resumeanalyzer.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO para requisição de análise de currículo
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ResumeAnalysisRequest {
    
    /**
     * Texto completo do currículo a ser analisado
     */
    @NotBlank(message = "O texto do currículo não pode estar vazio")
    @Size(min = 100, message = "O currículo deve ter no mínimo 100 caracteres")
    private String resumeText;
    
    /**
     * Nome do arquivo (opcional)
     */
    private String fileName;
    
    /**
     * Tamanho do arquivo (opcional)
     */
    private String fileSize;
}
