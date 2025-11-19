import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Skill {
  name: string;
  level: 'Básico' | 'Intermediário' | 'Avançado';
  percentage: number;
}

interface SkillsCardProps {
  skills: Skill[];
}

export default function SkillsCard({ skills }: SkillsCardProps) {
  const getLevelColor = (level: string): string => {
    switch (level) {
      case 'Avançado':
        return '#4CAF50';
      case 'Intermediário':
        return '#FF9800';
      case 'Básico':
        return '#9E9E9E';
      default:
        return '#9E9E9E';
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.icon}>📊</Text>
        <Text style={styles.title}>Análise de Competências</Text>
      </View>

      {skills.map((skill, index) => (
        <View key={index} style={styles.skillItem}>
          <View style={styles.skillHeader}>
            <Text style={styles.skillName}>{skill.name}</Text>
            <View style={styles.skillRight}>
              <Text style={styles.skillLevel}>{skill.level}</Text>
              <Text style={styles.skillPercentage}>{skill.percentage}%</Text>
            </View>
          </View>
          <View style={styles.skillBar}>
            <View
              style={[
                styles.skillBarFill,
                {
                  width: `${skill.percentage}%`,
                  backgroundColor: getLevelColor(skill.level),
                },
              ]}
            />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
  },
  icon: {
    fontSize: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
  },
  skillItem: {
    marginBottom: 20,
  },
  skillHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  skillName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C3E50',
  },
  skillRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  skillLevel: {
    fontSize: 12,
    color: '#7F8C8D',
  },
  skillPercentage: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2C3E50',
  },
  skillBar: {
    height: 8,
    backgroundColor: '#F5F5F5',
    borderRadius: 4,
    overflow: 'hidden',
  },
  skillBarFill: {
    height: '100%',
    borderRadius: 4,
  },
});
