import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface ActionButtonsProps {
  onViewResumes: () => void;
  onAnalyzeAnother: () => void;
}

export default function ActionButtons({ onViewResumes, onAnalyzeAnother }: ActionButtonsProps) {
  return (
    <>
      <TouchableOpacity style={styles.primaryButton} onPress={onViewResumes}>
        <Text style={styles.primaryButtonIcon}>📄</Text>
        <Text style={styles.primaryButtonText}>Ver Meus Currículos</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.secondaryButton} onPress={onAnalyzeAnother}>
        <Text style={styles.secondaryButtonIcon}>🔄</Text>
        <Text style={styles.secondaryButtonText}>Analisar Outro</Text>
      </TouchableOpacity>
    </>
  );
}

const styles = StyleSheet.create({
  primaryButton: {
    flexDirection: 'row',
    backgroundColor: '#FF7043',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 24,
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
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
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
