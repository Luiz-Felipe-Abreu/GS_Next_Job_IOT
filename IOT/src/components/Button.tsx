import React from 'react';
import { TouchableOpacity, Text, StyleSheet, TouchableOpacityProps } from 'react-native';

export default function Button({
  title,
  icon,
  variant = 'primary',
  onPress,
  ...props
}: TouchableOpacityProps & {
  title: string;
  icon?: string;
  variant?: 'primary' | 'secondary' | 'danger' | 'outline';
}) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        variant === 'primary' && styles.primary,
        variant === 'secondary' && styles.secondary,
        variant === 'danger' && styles.danger,
        variant === 'outline' && styles.outline,
      ]}
      onPress={onPress}
      {...props}
    >
      {icon && (
        <Text
          style={[
            styles.icon,
            variant === 'outline' && styles.iconOutline,
          ]}
        >
          {icon}
        </Text>
      )}
      <Text
        style={[
          styles.text,
          variant === 'outline' && styles.textOutline,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    gap: 8,
  },
  primary: {
    backgroundColor: '#FF7043',
  },
  secondary: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#FF7043',
  },
  danger: {
    backgroundColor: '#FF5252',
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#E0E0E0',
  },
  icon: {
    fontSize: 18,
    color: '#FFFFFF',
  },
  iconOutline: {
    color: '#2C3E50',
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  textOutline: {
    color: '#2C3E50',
  },
});
