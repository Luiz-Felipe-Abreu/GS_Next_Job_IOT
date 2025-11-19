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
import { RouteProp } from '@react-navigation/native';
import type { AuthStackParamList } from '../types/navigation';
import { useResume } from '../contexts/ResumeContext';

type ViewResumeScreenProps = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'ViewResume'>;
  route: RouteProp<AuthStackParamList, 'ViewResume'>;
};

export default function ViewResumeScreen({ navigation, route }: ViewResumeScreenProps) {
  const { getResumeById } = useResume();
  const resume = getResumeById(route.params.resumeId);

  if (!resume) {
    return null;
  }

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
        <TouchableOpacity
          onPress={() => navigation.navigate('CreateResume', { resumeId: resume.id })}
        >
          <Text style={styles.editIcon}>✏️</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Title */}
        <Text style={styles.title}>{resume.title}</Text>

        {/* Personal Info */}
        <View style={styles.card}>
          <Text style={styles.name}>{resume.fullName}</Text>
          <Text style={styles.contact}>{resume.email}</Text>
          <Text style={styles.contact}>{resume.phone}</Text>
        </View>

        {/* Summary */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Resumo Profissional</Text>
          <Text style={styles.text}>{resume.summary}</Text>
        </View>

        {/* Skills */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Habilidades</Text>
          <View style={styles.skills}>
            {resume.skills.map((skill, index) => (
              <View key={index} style={styles.skillBadge}>
                <Text style={styles.skillText}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Experiences */}
        {resume.experiences.map((exp) => (
          <View key={exp.id} style={styles.card}>
            <Text style={styles.sectionTitle}>Experiência</Text>
            <Text style={styles.jobTitle}>{exp.position}</Text>
            <Text style={styles.company}>{exp.company}</Text>
            <Text style={styles.period}>
              {exp.startDate} - {exp.current ? 'Atual' : exp.endDate}
            </Text>
            <Text style={styles.text}>{exp.description}</Text>
          </View>
        ))}

        {/* Education */}
        {resume.education.map((edu) => (
          <View key={edu.id} style={styles.card}>
            <Text style={styles.sectionTitle}>Educação</Text>
            <Text style={styles.jobTitle}>{edu.degree} em {edu.field}</Text>
            <Text style={styles.company}>{edu.institution}</Text>
            <Text style={styles.period}>
              {edu.startDate} - {edu.current ? 'Atual' : edu.endDate}
            </Text>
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
  editIcon: {
    fontSize: 20,
    padding: 8,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginTop: 24,
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  name: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 8,
  },
  contact: {
    fontSize: 14,
    color: '#7F8C8D',
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF7043',
    marginBottom: 12,
  },
  text: {
    fontSize: 14,
    color: '#5D5D5D',
    lineHeight: 20,
  },
  skills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillBadge: {
    backgroundColor: '#FFF8F5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FFE5DC',
  },
  skillText: {
    fontSize: 12,
    color: '#FF7043',
    fontWeight: '500',
  },
  jobTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 4,
  },
  company: {
    fontSize: 14,
    color: '#5D5D5D',
    marginBottom: 4,
  },
  period: {
    fontSize: 12,
    color: '#7F8C8D',
    marginBottom: 8,
  },
});
