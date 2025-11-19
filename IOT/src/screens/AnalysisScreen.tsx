import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../types/navigation';
import type { AnalysisResult } from '../services/groqService';
import { analyzeResumeWithGroq } from '../services/groqService';
import AnalysisHeader from '../components/analysis/AnalysisHeader';
import LoadingOverlay from '../components/analysis/LoadingOverlay';
import ResumeInputCard from '../components/analysis/ResumeInputCard';
import ScoreCard from '../components/analysis/ScoreCard';
import SkillsCard from '../components/analysis/SkillsCard';
import ListCard from '../components/analysis/ListCard';
import ActionButtons from '../components/analysis/ActionButtons';

type AnalysisScreenProps = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Analysis'>;
};

export default function AnalysisScreen({ navigation }: AnalysisScreenProps) {
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [resumeText, setResumeText] = useState('');

  const handleAnalyze = async (): Promise<void> => {
    if (!resumeText || resumeText.trim().length < 100) {
      Alert.alert('Erro', 'Por favor, cole o texto completo do seu currículo (mínimo 100 caracteres)');
      return;
    }

    setAnalyzing(true);

    try {
      console.log('🚀 Analisando currículo...');
      console.log('📝 Comprimento do texto:', resumeText.length, 'caracteres');

      const analysis = await analyzeResumeWithGroq(
        resumeText,
        'Currículo',
        `${(resumeText.length / 1024).toFixed(2)} KB`
      );

      setResult(analysis);
      Alert.alert('✅ Sucesso!', 'Análise concluída com sucesso!');
    } catch (error) {
      console.error('❌ Erro na análise:', error);

      if (error instanceof Error) {
        if (error.message === 'NOT_A_RESUME') {
          Alert.alert(
            '📄 Isso não é um currículo',
            'O texto enviado não parece ser um currículo profissional.\n\n' +
            'Por favor, cole um texto que contenha:\n' +
            '• Seu nome e dados de contato\n' +
            '• Experiência profissional\n' +
            '• Formação acadêmica\n' +
            '• Habilidades e competências'
          );
        } else {
          Alert.alert('Erro', error.message || 'Falha ao analisar. Verifique sua conexão e chave API do Groq.');
        }
      }
    } finally {
      setAnalyzing(false);
    }
  };

  const handleAnalyzeAnother = (): void => {
    setResult(null);
    setResumeText('');
  };

  const handleViewResumes = (): void => {
    navigation.navigate('Resumes');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <AnalysisHeader onBack={() => navigation.goBack()} />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {analyzing && <LoadingOverlay />}

        {!result ? (
          <ResumeInputCard
            resumeText={resumeText}
            onTextChange={setResumeText}
            onAnalyze={handleAnalyze}
            analyzing={analyzing}
          />
        ) : (
          <>
            <View style={styles.successBadge}>
              <Text style={styles.successIcon}>✓</Text>
              <Text style={styles.successText}>Análise Concluída com Sucesso</Text>
            </View>
            <Text style={styles.successSubtext}>
              Processado por IA Generativa Groq • Llama 3.3 70B Versatile
            </Text>

            <ScoreCard score={result.overallScore} />
            <SkillsCard skills={result.skills} />
            <ListCard icon="✓" title="Pontos Fortes" items={result.strengths} variant="success" />
            <ListCard icon="⚠" title="Pontos a Aprimorar" items={result.improvements} variant="warning" />
            <ListCard icon="⚡" title="Recomendações da IA" items={result.recommendations} />
            
            <ActionButtons onViewResumes={handleViewResumes} onAnalyzeAnother={handleAnalyzeAnother} />

            <View style={{ height: 40 }} />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  successBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 20,
    gap: 8,
  },
  successIcon: {
    fontSize: 18,
    color: '#4CAF50',
  },
  successText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C3E50',
  },
  successSubtext: {
    fontSize: 12,
    color: '#7F8C8D',
    marginTop: 8,
    marginLeft: 4,
  },
});
