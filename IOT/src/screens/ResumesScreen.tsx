import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../types/navigation';
import { useResume } from '../contexts/ResumeContext';

type ResumesScreenProps = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Resumes'>;
};

export default function ResumesScreen({ navigation }: ResumesScreenProps) {
  const { resumes, deleteResume } = useResume();

  const handleDelete = (resumeId: string, resumeTitle: string) => {
    Alert.alert(
      'Excluir Currículo',
      `Tem certeza que deseja excluir "${resumeTitle}"?`,
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => {
            deleteResume(resumeId);
            Alert.alert('Sucesso', 'Currículo excluído com sucesso!');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerTitle}>
          <View style={styles.logoBox}>
            <Text style={styles.logoText}>N</Text>
          </View>
          <Text style={styles.headerText}>NextJob</Text>
        </View>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Title */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Meus Currículos</Text>
          <Text style={styles.subtitle}>{resumes.length} currículos</Text>
        </View>

        {/* New Button */}
        <TouchableOpacity
          style={styles.newButton}
          onPress={() => navigation.navigate('CreateResume', {})}
        >
          <Text style={styles.newButtonIcon}>+</Text>
          <Text style={styles.newButtonText}>Novo</Text>
        </TouchableOpacity>

        {/* Resume Cards */}
        {resumes.map((resume) => (
          <View key={resume.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.cardIconContainer}>
                <Text style={styles.cardIcon}>📄</Text>
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.cardTitle}>{resume.title}</Text>
                <Text style={styles.cardAuthor}>{resume.fullName}</Text>
              </View>
            </View>

            <Text style={styles.cardDescription}>{resume.summary}</Text>

            <View style={styles.cardSkills}>
              {resume.skills.slice(0, 3).map((skill, index) => (
                <View key={index} style={styles.skillBadge}>
                  <Text style={styles.skillText}>{skill}</Text>
                </View>
              ))}
              {resume.skills.length > 3 && (
                <View style={styles.skillBadge}>
                  <Text style={styles.skillText}>+{resume.skills.length - 3}</Text>
                </View>
              )}
            </View>

            <View style={styles.cardActions}>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => navigation.navigate('ViewResume', { resumeId: resume.id })}
              >
                <Text style={styles.actionIcon}>👁️</Text>
                <Text style={styles.actionText}>Ver</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => navigation.navigate('CreateResume', { resumeId: resume.id })}
              >
                <Text style={styles.actionIcon}>✏️</Text>
                <Text style={styles.actionText}>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.actionButtonDanger}
                onPress={() => handleDelete(resume.id, resume.title)}
              >
                <Text style={styles.actionIconDanger}>🗑️</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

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
  backButton: {
    padding: 8,
  },
  backIcon: {
    fontSize: 24,
    color: '#2C3E50',
  },
  headerTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoBox: {
    width: 28,
    height: 28,
    backgroundColor: '#FF7043',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  titleContainer: {
    marginTop: 24,
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  subtitle: {
    fontSize: 14,
    color: '#7F8C8D',
    marginTop: 4,
  },
  newButton: {
    flexDirection: 'row',
    backgroundColor: '#FF7043',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 20,
  },
  newButtonIcon: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  newButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },
  cardIconContainer: {
    width: 48,
    height: 48,
    backgroundColor: '#FFF8F5',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardIcon: {
    fontSize: 24,
  },
  cardInfo: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 2,
  },
  cardAuthor: {
    fontSize: 14,
    color: '#7F8C8D',
  },
  cardDescription: {
    fontSize: 14,
    color: '#5D5D5D',
    lineHeight: 20,
    marginBottom: 12,
  },
  cardSkills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  skillBadge: {
    backgroundColor: '#F0F4F8',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  skillText: {
    fontSize: 12,
    color: '#5B6B7A',
    fontWeight: '500',
  },
  cardActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    paddingVertical: 10,
    gap: 6,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  actionIcon: {
    fontSize: 16,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#2C3E50',
  },
  actionButtonDanger: {
    width: 48,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF5F5',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FEE',
  },
  actionIconDanger: {
    fontSize: 16,
  },
});
