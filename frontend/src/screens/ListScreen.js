import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  RefreshControl,
  ActivityIndicator
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CycleServices } from '../services/CicloServices';
import { colors } from '../styles/theme';

const ListScreen = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      setLoading(true);
      const data = await CycleServices.getHistory();
      setHistory(data);
    } catch (error) {
      Alert.alert('Error', 'No se pudo cargar el historial');
      console.error('Error loading history:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadHistory();
    setRefreshing(false);
  };

  const deleteRecord = (id) => {
    Alert.alert(
      'Eliminar Registro',
      '¿Estás segura de que quieres eliminar este registro?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              await CycleServices.deleteData(id);
              // Eliminar localmente
              setHistory(prev => prev.filter(item => item._id !== id));
              Alert.alert('Éxito', 'Registro eliminado correctamente');
            } catch (error) {
              Alert.alert('Error', 'No se pudo eliminar el registro');
            }
          }
        }
      ]
    );
  };

  const getFlujoColor = (flujo) => {
    const colorsMap = {
      'leve': '#4CAF50',
      'medio': '#FF9800',
      'abundante': '#F44336',
      'ninguno': colors.gray
    };
    return colorsMap[flujo] || colors.gray;
  };

  const getEstadoAnimoIcon = (estado) => {
    const iconsMap = {
      'feliz': 'happy',
      'triste': 'sad',
      'energico': 'flash',
      'cansado': 'bed',
      'ansioso': 'alert',
      'calmo': 'leaf'
    };
    return iconsMap[estado] || 'help';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const renderHistoryItem = ({ item }) => (
    <View style={styles.historyItem}>
      {/* Header con fecha y acciones */}
      <View style={styles.itemHeader}>
        <View style={styles.dateContainer}>
          <Ionicons name="calendar" size={16} color={colors.primary} />
          <Text style={styles.dateText}>{formatDate(item.fecha)}</Text>
          {item.syncStatus === 0 && (
            <View style={styles.offlineIndicator}>
              <Ionicons name="cloud-offline" size={12} color={colors.white} />
            </View>
          )}
        </View>
        <TouchableOpacity
          onPress={() => deleteRecord(item._id)}
          style={styles.deleteButton}
        >
          <Ionicons name="trash-outline" size={18} color={colors.gray} />
        </TouchableOpacity>
      </View>

      {/* Información principal */}
      <View style={styles.itemContent}>
        {/* Flujo */}
        <View style={styles.infoRow}>
          <View style={styles.infoLabel}>
            <Ionicons name="water" size={16} color={colors.primary} />
            <Text style={styles.infoLabelText}>Flujo:</Text>
          </View>
          <View style={[styles.flujoIndicator, { backgroundColor: getFlujoColor(item.flujo) }]}>
            <Text style={styles.flujoText}>
              {item.flujo?.charAt(0).toUpperCase() + item.flujo?.slice(1)}
            </Text>
          </View>
        </View>

        {/* Estado de ánimo */}
        <View style={styles.infoRow}>
          <View style={styles.infoLabel}>
            <Ionicons name={getEstadoAnimoIcon(item.estadoAnimo)} size={16} color={colors.primary} />
            <Text style={styles.infoLabelText}>Estado:</Text>
          </View>
          <Text style={styles.infoValue}>
            {item.estadoAnimo?.charAt(0).toUpperCase() + item.estadoAnimo?.slice(1)}
          </Text>
        </View>

        {/* Síntomas */}
        {item.sintomas && item.sintomas.length > 0 && (
          <View style={styles.infoRow}>
            <View style={styles.infoLabel}>
              <Ionicons name="medical" size={16} color={colors.primary} />
              <Text style={styles.infoLabelText}>Síntomas:</Text>
            </View>
            <View style={styles.sintomasContainer}>
              {item.sintomas.slice(0, 3).map((sintoma, index) => (
                <View key={index} style={styles.sintomaTag}>
                  <Text style={styles.sintomaText}>{sintoma}</Text>
                </View>
              ))}
              {item.sintomas.length > 3 && (
                <View style={styles.moreSintomasTag}>
                  <Text style={styles.moreSintomasText}>+{item.sintomas.length - 3}</Text>
                </View>
              )}
            </View>
          </View>
        )}

        {/* Temperatura */}
        {item.temperatura && (
          <View style={styles.infoRow}>
            <View style={styles.infoLabel}>
              <Ionicons name="thermometer" size={16} color={colors.primary} />
              <Text style={styles.infoLabelText}>Temperatura:</Text>
            </View>
            <Text style={styles.infoValue}>{item.temperatura}°C</Text>
          </View>
        )}

        {/* Notas */}
        {item.notas && (
          <View style={styles.infoRow}>
            <View style={styles.infoLabel}>
              <Ionicons name="document-text" size={16} color={colors.primary} />
              <Text style={styles.infoLabelText}>Notas:</Text>
            </View>
            <Text style={[styles.infoValue, styles.notesText]} numberOfLines={2}>
              {item.notas}
            </Text>
          </View>
        )}
      </View>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="calendar-outline" size={80} color={colors.light} />
      <Text style={styles.emptyStateTitle}>No hay registros</Text>
      <Text style={styles.emptyStateText}>
        Comienza registrando tus datos diarios para ver tu historial aquí.
      </Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Cargando historial...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mi Historial</Text>
        <Text style={styles.headerSubtitle}>
          {history.length} registro{history.length !== 1 ? 's' : ''} encontrado{history.length !== 1 ? 's' : ''}
        </Text>
      </View>

      <FlatList
        data={history}
        renderItem={renderHistoryItem}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
        ListEmptyComponent={renderEmptyState}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.extraLight,
  },
  header: {
    backgroundColor: colors.white,
    padding: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: colors.gray,
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
  historyItem: {
    backgroundColor: colors.white,
    borderRadius: 16,
    marginBottom: 12,
    padding: 16,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.extraLight,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginLeft: 8,
  },
  offlineIndicator: {
    backgroundColor: colors.gray,
    borderRadius: 8,
    padding: 4,
    marginLeft: 8,
  },
  deleteButton: {
    padding: 4,
  },
  itemContent: {
    gap: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  infoLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  infoLabelText: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '500',
    marginLeft: 8,
  },
  infoValue: {
    fontSize: 14,
    color: colors.text,
    flex: 1,
    textAlign: 'right',
  },
  flujoIndicator: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  flujoText: {
    fontSize: 12,
    color: colors.white,
    fontWeight: 'bold',
  },
  sintomasContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    flex: 1,
    justifyContent: 'flex-end',
    gap: 4,
  },
  sintomaTag: {
    backgroundColor: colors.light,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  sintomaText: {
    fontSize: 10,
    color: colors.text,
  },
  moreSintomasTag: {
    backgroundColor: colors.extraLight,
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 6,
  },
  moreSintomasText: {
    fontSize: 10,
    color: colors.gray,
    fontWeight: 'bold',
  },
  notesText: {
    fontStyle: 'italic',
    color: colors.gray,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.extraLight,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: colors.gray,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 14,
    color: colors.gray,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default ListScreen;