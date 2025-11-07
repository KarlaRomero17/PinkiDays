import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useUser } from '../context/UserContext';
import { CycleServices } from '../services/CicloServices';
import { colors } from '../styles/theme';

const HomeScreen = ({ navigation }) => {
  const { user } = useUser();
  const [cycleHistory, setCycleHistory] = useState([]);

  useEffect(() => {
    loadCycleHistory();
  }, []);

  const loadCycleHistory = async () => {
    try {
      const history = await CycleServices.getHistory();
      setCycleHistory(history);
    } catch (error) {
      console.error('Error loading history:', error);
    }
  };

  const menuItems = [
    {
      title: 'Registrar Período',
      subtitle: 'Agregar datos de hoy',
      icon: 'add-circle',
      screen: 'Registrar',
      color: colors.primary
    },
    {
      title: 'Mi Historial',
      subtitle: 'Ver todos mis registros',
      icon: 'list',
      screen: 'Historial',
      color: colors.secondary
    },
    {
      title: 'Mi Perfil',
      subtitle: 'Configurar mi cuenta',
      icon: 'person',
      screen: 'Perfil',
      color: colors.accent
    }
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.welcome}>Hola, {user?.nombre || 'Usuario'}</Text>
        <Text style={styles.subtitle}>Bienvenida a PinkiDays</Text>
      </View>

      <View style={styles.menuContainer}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.menuItem, { borderLeftColor: item.color }]}
            onPress={() => navigation.navigate(item.screen)}
          >
            <Ionicons name={item.icon} size={24} color={item.color} />
            <View style={styles.menuText}>
              <Text style={styles.menuTitle}>{item.title}</Text>
              <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.gray} />
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.extraLight,
  },
  header: {
    padding: 24,
    backgroundColor: colors.white,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 16,
  },
  welcome: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: colors.gray,
  },
  menuContainer: {
    padding: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  menuText: {
    flex: 1,
    marginLeft: 12,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 2,
  },
  menuSubtitle: {
    fontSize: 14,
    color: colors.gray,
  },
});

export default HomeScreen;