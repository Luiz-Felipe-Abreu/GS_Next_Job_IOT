import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import type { AuthStackParamList } from '../types/navigation';
import { useResume } from '../contexts/ResumeContext';

type CreateResumeScreenProps = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'CreateResume'>;
  route: RouteProp<AuthStackParamList, 'CreateResume'>;
};

export default function CreateResumeScreen({ navigation, route }: CreateResumeScreenProps) {
  const { addResume, updateResume, getResumeById } = useResume();
  const isEditing = !!route.params?.resumeId;
  const resumeId = route.params?.resumeId;
  

  // Referência para o primeiro campo de texto
  const titleInputRef = useRef<TextInput>(null);

  const [formData, setFormData] = useState({
    title: '',
    fullName: '',
    email: '',
    phone: '',
    summary: '',
    experiences: '',
    education: '',
    skills: [] as string[],
  });

  const [currentSkill, setCurrentSkill] = useState('');

  // Carregar dados do currículo ao editar
  useEffect(() => {
    if (isEditing && resumeId) {
      const resume = getResumeById(resumeId);
      if (resume) {
        setFormData({
          title: resume.title,
          fullName: resume.fullName,
          email: resume.email,
          phone: resume.phone,
          summary: resume.summary,
          experiences: resume.experiences.map(exp => 
            `${exp.position} - ${exp.company} (${exp.startDate} - ${exp.current ? 'Atual' : exp.endDate})`
          ).join('\n'),
          education: resume.education.map(edu => 
            `${edu.degree} em ${edu.field} - ${edu.institution}`
          ).join('\n'),
          skills: resume.skills,
        });
      }
    }
    // Foca no campo título ao abrir a tela
    setTimeout(() => {
      titleInputRef.current?.focus();
    }, 500);
  }, [isEditing, resumeId]);

  const handleAddSkill = () => {
    if (currentSkill.trim()) {
      setFormData({ ...formData, skills: [...formData.skills, currentSkill.trim()] });
      setCurrentSkill('');
    }
  };

  const handleRemoveSkill = (index: number) => {
    setFormData({ 
      ...formData, 
      skills: formData.skills.filter((_, i) => i !== index) 
    });
  };

  const handleSave = () => {
    // Validação básica
    if (!formData.title.trim()) {
      Alert.alert('Erro', 'O título do currículo é obrigatório');
      return;
    }
    if (!formData.fullName.trim()) {
      Alert.alert('Erro', 'O nome completo é obrigatório');
      return;
    }
    if (!formData.email.trim()) {
      Alert.alert('Erro', 'O email é obrigatório');
      return;
    }

    const resumeData = {
      title: formData.title,
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      summary: formData.summary,
      experiences: [], // TODO: Melhorar parsing
      education: [], // TODO: Melhorar parsing
      skills: formData.skills,
    };

    if (isEditing && resumeId) {
      updateResume(resumeId, resumeData);
      Alert.alert('Sucesso', 'Currículo atualizado com sucesso!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } else {
      addResume(resumeData);
      Alert.alert('Sucesso', 'Currículo criado com sucesso!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    }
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
        <Text style={styles.title}>{isEditing ? 'Editar Currículo' : 'Criar Currículo'}</Text>
        <Text style={styles.subtitle}>{isEditing ? 'Atualize os dados do seu currículo' : 'Preencha os dados do seu currículo'}</Text>

        {/* Informações Básicas */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Informações Básicas</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Título do Currículo *</Text>
            <TextInput
              ref={titleInputRef}
              style={styles.input}
              placeholder="Ex: Cientista de Dados"
              placeholderTextColor="#A0A0A0"
              value={formData.title}
              onChangeText={(title) => setFormData({ ...formData, title })}
              returnKeyType="next"
            />
            {/* Botão para focar manualmente, caso o teclado não apareça */}
            <TouchableOpacity
              style={{ marginTop: 8, alignSelf: 'flex-end' }}
              onPress={() => titleInputRef.current?.focus()}
            >
              <Text style={{ color: '#FF7043', fontWeight: 'bold' }}>Focar para digitar</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Nome Completo *</Text>
            <TextInput
              style={styles.input}
              placeholder="Seu nome completo"
              placeholderTextColor="#A0A0A0"
              value={formData.fullName}
              onChangeText={(fullName) => setFormData({ ...formData, fullName })}
            />
          </View>

          <View style={styles.row}>
            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>Email *</Text>
              <TextInput
                style={styles.input}
                placeholder="seu@email.com"
                placeholderTextColor="#A0A0A0"
                keyboardType="email-address"
                value={formData.email}
                onChangeText={(email) => setFormData({ ...formData, email })}
              />
            </View>

            <View style={[styles.inputGroup, { flex: 1 }]}>
              <Text style={styles.label}>Telefone *</Text>
              <TextInput
                style={styles.input}
                placeholder="(00) 00000-0000"
                placeholderTextColor="#A0A0A0"
                keyboardType="phone-pad"
                value={formData.phone}
                onChangeText={(phone) => setFormData({ ...formData, phone })}
              />
            </View>
          </View>
        </View>

        {/* Resumo Profissional */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Resumo Profissional</Text>
          <TextInput
            style={styles.textArea}
            placeholder="Descreva brevemente sua experiência e objetivos profissionais..."
            placeholderTextColor="#A0A0A0"
            multiline
            numberOfLines={4}
            value={formData.summary}
            onChangeText={(summary) => setFormData({ ...formData, summary })}
          />
        </View>

        {/* Experiências */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Experiências</Text>
          <TextInput
            style={styles.textArea}
            placeholder="Liste suas experiências profissionais..."
            placeholderTextColor="#A0A0A0"
            multiline
            numberOfLines={4}
            value={formData.experiences}
            onChangeText={(experiences) => setFormData({ ...formData, experiences })}
          />
        </View>

        {/* Educação */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Educação</Text>
          <TextInput
            style={styles.textArea}
            placeholder="Liste sua formação acadêmica..."
            placeholderTextColor="#A0A0A0"
            multiline
            numberOfLines={4}
            value={formData.education}
            onChangeText={(education) => setFormData({ ...formData, education })}
          />
        </View>

        {/* Habilidades */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Habilidades</Text>
          
          {/* Input para adicionar habilidade */}
          <View style={styles.skillsContainer}>
            <TextInput
              style={styles.skillInput}
              placeholder="Digite uma habilidade"
              placeholderTextColor="#A0A0A0"
              value={currentSkill}
              onChangeText={setCurrentSkill}
              onSubmitEditing={handleAddSkill}
            />
            <TouchableOpacity style={styles.addButton} onPress={handleAddSkill}>
              <Text style={styles.addButtonText}>+</Text>
            </TouchableOpacity>
          </View>

          {/* Lista de habilidades adicionadas */}
          {formData.skills.length > 0 && (
            <View style={styles.skillsList}>
              {formData.skills.map((skill, index) => (
                <View key={index} style={styles.skillItem}>
                  <Text style={styles.skillItemText}>{skill}</Text>
                  <TouchableOpacity onPress={() => handleRemoveSkill(index)}>
                    <Text style={styles.removeSkillText}>✕</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Action Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.goBack()}>
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonIcon}>💾</Text>
            <Text style={styles.saveButtonText}>Salvar</Text>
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginTop: 24,
  },
  subtitle: {
    fontSize: 14,
    color: '#7F8C8D',
    marginTop: 4,
    marginBottom: 24,
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#5D5D5D',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: '#2C3E50',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  textArea: {
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: '#2C3E50',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    minHeight: 100,
    textAlignVertical: 'top',
  },
  skillsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  skillInput: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: '#2C3E50',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  addButton: {
    width: 48,
    height: 48,
    backgroundColor: '#FF7043',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  skillsList: {
    marginTop: 16,
    gap: 8,
  },
  skillItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F0F4FF',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#D0DFFF',
  },
  skillItemText: {
    fontSize: 14,
    color: '#2C3E50',
    fontWeight: '500',
  },
  removeSkillText: {
    fontSize: 18,
    color: '#FF6B6B',
    fontWeight: 'bold',
    paddingHorizontal: 8,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
  },
  saveButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#FF7043',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  saveButtonIcon: {
    fontSize: 18,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
