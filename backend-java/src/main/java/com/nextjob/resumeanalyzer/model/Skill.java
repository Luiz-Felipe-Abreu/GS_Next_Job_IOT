package com.nextjob.resumeanalyzer.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Modelo representando uma habilidade identificada no currículo
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Skill {
    
    /**
     * Nome da habilidade (ex: "Java", "React", "Comunicação")
     */
    private String name;
    
    /**
     * Nível de proficiência: Básico, Intermediário ou Avançado
     */
    private String level;
    
    /**
     * Porcentagem de domínio (0-100)
     */
    private Integer percentage;
}
