import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

interface ResumeInputCardProps {
  resumeText: string;
  onTextChange: (text: string) => void;
  onAnalyze: () => void;
  analyzing: boolean;
}

export default function ResumeInputCard({
  resumeText,
  onTextChange,
  onAnalyze,
  analyzing,
}: ResumeInputCardProps) {
  const isValid = resumeText.length >= 100;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.icon}>🎯</Text>
        <Text style={styles.title}>Análise Inteligente de Currículo</Text>
      </View>
      <Text style={styles.description}>
        Cole o texto do seu currículo e nossa IA Groq analisa suas competências,
        calcula seu nível profissional e sugere melhorias personalizadas.
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Cole aqui o texto completo do seu currículo:&#10;&#10;• Nome e contato&#10;• Experiência profissional&#10;• Formação acadêmica&#10;• Habilidades"
        placeholderTextColor="#999"
        multiline
        numberOfLines={12}
        value={resumeText}
        onChangeText={onTextChange}
        textAlignVertical="top"
      />

      <Text style={styles.charCount}>
        {resumeText.length} caracteres {isValid ? '✓' : '(mínimo: 100)'}
      </Text>

      <TouchableOpacity
        style={[styles.button, !isValid && styles.buttonDisabled]}
        onPress={onAnalyze}
        disabled={analyzing || !isValid}
      >
        <Text style={styles.buttonIcon}>⚡</Text>
        <Text style={styles.buttonText}>
          {analyzing ? 'Analisando...' : 'Analisar Currículo'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF8F5',
    borderRadius: 16,
    padding: 20,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#FFE5DC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  icon: {
    fontSize: 24,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
  },
  description: {
    fontSize: 14,
    color: '#7F8C8D',
    lineHeight: 20,
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    fontSize: 14,
    color: '#2C3E50',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    minHeight: 250,
    maxHeight: 350,
  },
  charCount: {
    fontSize: 12,
    color: '#7F8C8D',
    marginTop: 8,
    marginBottom: 16,
  },
  button: {
    flexDirection: 'row',
    backgroundColor: '#FF7043',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buttonDisabled: {
    backgroundColor: '#CCC',
    opacity: 0.6,
  },
  buttonIcon: {
    fontSize: 18,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
