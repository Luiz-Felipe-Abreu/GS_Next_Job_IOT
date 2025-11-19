import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';

interface ListCardProps {
  icon: string;
  title: string;
  items: string[];
  variant?: 'default' | 'warning' | 'success';
}

export default function ListCard({ icon, title, items, variant = 'default' }: ListCardProps) {
  const getIconColor = (): string => {
    switch (variant) {
      case 'success':
        return '#4CAF50';
      case 'warning':
        return '#FF9800';
      default:
        return '#FF7043';
    }
  };

  const getCardStyle = (): ViewStyle => {
    if (variant === 'warning') {
      return {
        backgroundColor: '#FFF8F5',
        borderColor: '#FFE5DC',
      };
    }
    return {
      backgroundColor: '#FFFFFF',
      borderColor: '#E5E7EB',
    };
  };

  return (
    <View style={[styles.card, getCardStyle()]}>
      <View style={styles.header}>
        <Text style={styles.headerIcon}>{icon}</Text>
        <Text style={styles.title}>{title}</Text>
      </View>
      {items.map((item, index) => (
        <View key={index} style={styles.listItem}>
          <Text style={[styles.listIcon, { color: getIconColor() }]}>
            {variant === 'success' ? '✓' : variant === 'warning' ? '○' : '⚡'}
          </Text>
          <Text style={styles.listText}>{item}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 20,
    marginTop: 16,
    borderWidth: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
  },
  headerIcon: {
    fontSize: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 12,
  },
  listIcon: {
    fontSize: 16,
    marginTop: 2,
  },
  listText: {
    flex: 1,
    fontSize: 14,
    color: '#2C3E50',
    lineHeight: 20,
  },
});
