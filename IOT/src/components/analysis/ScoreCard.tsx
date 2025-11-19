import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface ScoreCardProps {
  score: number;
}

export default function ScoreCard({ score }: ScoreCardProps) {
  const getLevel = (score: number): string => {
    if (score >= 81) return 'Sênior';
    if (score >= 66) return 'Pleno';
    return 'Júnior';
  };

  return (
    <View style={styles.card}>
      <Text style={styles.sectionTitle}>Score Geral</Text>
      <View style={styles.scoreContent}>
        <Text style={styles.scoreValue}>{score}</Text>
        <Text style={styles.scoreMax}>/100</Text>
        <View style={styles.scoreBadge}>
          <Text style={styles.scoreBadgeText}>{getLevel(score)}</Text>
        </View>
      </View>
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${score}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7F8C8D',
    marginBottom: 16,
  },
  scoreContent: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 12,
    gap: 4,
  },
  scoreValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  scoreMax: {
    fontSize: 24,
    color: '#7F8C8D',
  },
  scoreBadge: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 12,
  },
  scoreBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2196F3',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#F5F5F5',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FF7043',
    borderRadius: 4,
  },
});
