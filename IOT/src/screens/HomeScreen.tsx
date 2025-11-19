import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../types/navigation';
import { useAuth } from '../contexts/AuthContext';

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Home'>;
};

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <View style={styles.logoBox}>
            <Text style={styles.logoText}>N</Text>
          </View>
          <Text style={styles.logoTitle}>NextJob</Text>
        </View>
        <TouchableOpacity 
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Badge Powered by IA */}
        <View style={styles.badge}>
          <Text style={styles.badgeIcon}>⚡</Text>
          <Text style={styles.badgeText}>Powered by IA Generativa</Text>
        </View>

        {/* Welcome Section */}
        <Text style={styles.welcomeTitle}>Bem-vindo ao NextJob</Text>
        <Text style={styles.welcomeSubtitle}>
          Plataforma inteligente que usa IA para analisar currículos, encontrar vagas compatíveis e mapear seu caminho profissional até 2030
        </Text>

        {/* Card Análise de IA */}
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Analysis')}>
          <View style={styles.cardHeader}>
            <View style={styles.iconContainer}>
              <Text style={styles.cardIcon}>🎯</Text>
            </View>
            <TouchableOpacity style={styles.arrowButton}>
              <Text style={styles.arrowText}>→</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.cardTitle}>Análise de IA</Text>
          <Text style={styles.cardDescription}>
            Nossa IA analisa suas competências técnicas e comportamentais através do seu currículo em PDF, gerando um score profissional personalizado
          </Text>

          <View style={styles.cardFeatures}>
            <Text style={styles.featureIcon}>⚡</Text>
            <Text style={styles.featureText}>Score + Skills + Recomendações</Text>
          </View>
        </TouchableOpacity>

        {/* Card Meus Currículos */}
        <TouchableOpacity style={styles.cardWhite} onPress={() => navigation.navigate('Resumes')}>
          <View style={styles.cardHeader}>
            <View style={styles.iconContainerWhite}>
              <Text style={styles.cardIconBlack}>📄</Text>
            </View>
            <TouchableOpacity style={styles.arrowButtonWhite}>
              <Text style={styles.arrowTextBlack}>→</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.cardTitleBlack}>Meus Currículos</Text>
          <Text style={styles.cardDescriptionBlack}>
            Crie, edite e gerencie múltiplos currículos otimizados para diferentes oportunidades
          </Text>

          <View style={styles.cardFeatures}>
            <Text style={styles.featureIconBlack}>📝</Text>
            <Text style={styles.featureTextBlack}>CRUD Completo + Gerenciamento</Text>
          </View>
        </TouchableOpacity>

        {/* Tecnologias NextJob */}
        <View style={styles.techSection}>
          <Text style={styles.techTitle}>Tecnologias NextJob</Text>
          
          <View style={styles.techGrid}>
            <View style={styles.techCard}>
              <View style={styles.techIconContainer}>
                <Text style={styles.techIcon}>🤖</Text>
              </View>
              <Text style={styles.techName}>IA Generativa</Text>
              <Text style={styles.techDesc}>GPT-4 + Claude</Text>
            </View>

            <View style={styles.techCard}>
              <View style={[styles.techIconContainer, styles.techIconBlue]}>
                <Text style={styles.techIcon}>👁️</Text>
              </View>
              <Text style={styles.techName}>Visão Comp.</Text>
              <Text style={styles.techDesc}>OCR + CV Analysis</Text>
            </View>

            <View style={styles.techCard}>
              <View style={[styles.techIconContainer, styles.techIconYellow]}>
                <Text style={styles.techIcon}>📈</Text>
              </View>
              <Text style={styles.techName}>ML Preditivo</Text>
              <Text style={styles.techDesc}>TensorFlow + Scikit</Text>
            </View>

            <View style={styles.techCard}>
              <View style={styles.techIconContainer}>
                <Text style={styles.techIcon}>⚡</Text>
              </View>
              <Text style={styles.techName}>React Native</Text>
              <Text style={styles.techDesc}>TypeScript + API</Text>
            </View>
          </View>
        </View>

        {/* CTA Section */}
        <View style={styles.ctaSection}>
          <Text style={styles.ctaText}>Comece agora sua análise profissional</Text>
          
          <TouchableOpacity style={styles.primaryButton} onPress={() => navigation.navigate('Analysis')}>
            <Text style={styles.primaryButtonIcon}>⚡</Text>
            <Text style={styles.primaryButtonText}>Analisar Currículo com IA</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} onPress={() => navigation.navigate('Resumes')}>
            <Text style={styles.secondaryButtonIcon}>📄</Text>
            <Text style={styles.secondaryButtonText}>Gerenciar Currículos</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoBox: {
    width: 32,
    height: 32,
    backgroundColor: '#FF7043',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  logoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
  },
  logoutButton: {
    backgroundColor: '#FF5252',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  logoutText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: 'flex-start',
    marginTop: 20,
    gap: 6,
  },
  badgeIcon: {
    fontSize: 14,
  },
  badgeText: {
    fontSize: 12,
    color: '#FF7043',
    fontWeight: '600',
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginTop: 16,
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: '#7F8C8D',
    marginTop: 8,
    lineHeight: 20,
  },
  card: {
    backgroundColor: '#FFE5DC',
    borderRadius: 16,
    padding: 20,
    marginTop: 24,
  },
  cardWhite: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    backgroundColor: '#FF7043',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainerWhite: {
    width: 48,
    height: 48,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardIcon: {
    fontSize: 24,
  },
  cardIconBlack: {
    fontSize: 24,
  },
  arrowButton: {
    width: 32,
    height: 32,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowButtonWhite: {
    width: 32,
    height: 32,
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowText: {
    fontSize: 18,
    color: '#FF7043',
  },
  arrowTextBlack: {
    fontSize: 18,
    color: '#2C3E50',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 8,
  },
  cardTitleBlack: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: '#5D4037',
    lineHeight: 20,
    marginBottom: 16,
  },
  cardDescriptionBlack: {
    fontSize: 14,
    color: '#7F8C8D',
    lineHeight: 20,
    marginBottom: 16,
  },
  cardFeatures: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  featureIcon: {
    fontSize: 14,
  },
  featureIconBlack: {
    fontSize: 14,
  },
  featureText: {
    fontSize: 12,
    color: '#FF7043',
    fontWeight: '600',
  },
  featureTextBlack: {
    fontSize: 12,
    color: '#5B6B7A',
    fontWeight: '600',
  },
  techSection: {
    marginTop: 32,
    backgroundColor: '#FFF8F5',
    borderRadius: 16,
    padding: 20,
  },
  techTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 16,
    textAlign: 'center',
  },
  techGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  techCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  techIconContainer: {
    width: 48,
    height: 48,
    backgroundColor: '#FFE5DC',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  techIconBlue: {
    backgroundColor: '#E3F2FD',
  },
  techIconYellow: {
    backgroundColor: '#FFF9C4',
  },
  techIcon: {
    fontSize: 24,
  },
  techName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 4,
  },
  techDesc: {
    fontSize: 12,
    color: '#7F8C8D',
    textAlign: 'center',
  },
  ctaSection: {
    marginTop: 32,
    alignItems: 'center',
  },
  ctaText: {
    fontSize: 16,
    color: '#2C3E50',
    marginBottom: 16,
    textAlign: 'center',
  },
  primaryButton: {
    flexDirection: 'row',
    backgroundColor: '#FF7043',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    gap: 8,
    width: '100%',
    justifyContent: 'center',
  },
  primaryButtonIcon: {
    fontSize: 18,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  secondaryButton: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    gap: 8,
    width: '100%',
    justifyContent: 'center',
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  secondaryButtonIcon: {
    fontSize: 18,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
  },
});
