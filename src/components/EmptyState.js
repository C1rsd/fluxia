import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import { SPACING, RADIUS } from '../theme/spacing';

// Estado vacio reutilizable: icono en circulo, titulo, mensaje y
// boton opcional (puede deshabilitarse para mostrar funciones "Pronto").
export default function EmptyState({
  icon = 'alert-circle-outline',
  title,
  message,
  actionLabel,
  onAction,
  actionDisabled = false,
}) {
  return (
    <View style={styles.wrap}>
      <View style={styles.iconCircle}>
        <Ionicons name={icon} size={34} color={COLORS.primary} />
      </View>
      {title ? <Text style={styles.title}>{title}</Text> : null}
      {message ? <Text style={styles.message}>{message}</Text> : null}
      {actionLabel ? (
        <TouchableOpacity
          style={[styles.button, actionDisabled && styles.buttonDisabled]}
          onPress={onAction}
          disabled={actionDisabled}
          activeOpacity={0.7}
        >
          <Text style={[styles.buttonText, actionDisabled && styles.buttonTextDisabled]}>
            {actionLabel}
          </Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  iconCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.surfaceAlt,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.l,
  },
  title: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: SPACING.s,
    textAlign: 'center',
  },
  message: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
  },
  button: {
    marginTop: SPACING.l,
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: RADIUS.pill,
  },
  buttonDisabled: {
    backgroundColor: COLORS.surface,
  },
  buttonText: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: 'bold',
  },
  buttonTextDisabled: {
    color: COLORS.textMuted,
  },
});
