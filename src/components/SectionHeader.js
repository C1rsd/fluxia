import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '../theme/colors';
import { SPACING } from '../theme/spacing';

// Encabezado de seccion reutilizable: barra de acento roja + titulo,
// con accion opcional a la derecha (por ejemplo "Ver todo").
export default function SectionHeader({ title, actionLabel, onAction }) {
  return (
    <View style={styles.row}>
      <View style={styles.titleWrap}>
        <View style={styles.bar} />
        <Text style={styles.title}>{title}</Text>
      </View>
      {actionLabel ? (
        <TouchableOpacity onPress={onAction} disabled={!onAction} activeOpacity={0.7}>
          <Text style={styles.action}>{actionLabel}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.m,
  },
  titleWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bar: {
    width: 4,
    height: 18,
    borderRadius: 2,
    backgroundColor: COLORS.primary,
    marginRight: SPACING.s + 2,
  },
  title: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  action: {
    color: COLORS.textMuted,
    fontSize: 13,
  },
});
