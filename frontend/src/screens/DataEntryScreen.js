import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CycleServices } from '../services/CicloServices';
import { colors } from '../styles/theme';

const DataEntryScreen = ({ navigation }) => {
  const [formData, setFormData] = useState({
    fecha: new Date().toISOString().split('T')[0], // Fecha actual
    sintomas: [],
    flujo: '',
    estadoAnimo: '',
    notas: '',
    temperatura: ''
  });

  const [loading, setLoading] = useState(false);

  // Opciones para los select
  const flujoOptions = [
    { value: 'leve', label: 'Leve' },
    { value: 'medio', label: 'Medio' },
    { value: 'abundante', label: 'Abundante' },
    { value: 'ninguno', label: 'Ninguno' }
  ];

  const estadoAnimoOptions = [
    { value: 'feliz', label: 'Feliz' },
    { value: 'triste', label: 'Triste' },
    { value: 'energico', label: 'Energico' },
    { value: 'cansado', label: 'Cansado' },
    { value: 'ansioso', label: 'Ansioso' },
    { value: 'calmo', label: 'Calmo' }
  ];

  const sintomasOptions = [
    'dolor cabeza',
    'cólicos',
    'dolor espalda',
    'sensibilidad',
    'hinchazón',
    'acné',
    'fatiga',
    'nauseas'
  ];

  // Manejar cambios en el formulario
  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Manejar síntomas (toggle)
  const handleSintomaToggle = (sintoma) => {
    setFormData(prev => {
      const sintomas = prev.sintomas.includes(sintoma)
        ? prev.sintomas.filter(s => s !== sintoma)
        : [...prev.sintomas, sintoma];
      return { ...prev, sintomas };
    });
  };

  // Guardar datos
  const handleSave = async () => {
    if (!formData.flujo || !formData.estadoAnimo) {
      Alert.alert('Error', 'Por favor selecciona flujo y estado de ánimo');
      return;
    }

    setLoading(true);
    try {
      const dataToSave = {
        ...formData,
        temperatura: formData.temperatura ? parseFloat(formData.temperatura) : null
      };

      const result = await CycleServices.saveData(dataToSave);
      
      Alert.alert(
        'Éxito',
        result.syncStatus === 0 
          ? 'Datos guardados localmente (sin conexión)'
          : 'Datos guardados correctamente',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack()
          }
        ]
      );
    } catch (error) {
      Alert.alert('Error', error.message || 'Error al guardar los datos');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Registrar Datos</Text>
          <Text style={styles.subtitle}>Completa tu información del día</Text>
        </View>

        {/* Fecha */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Fecha</Text>
          <TextInput
            style={styles.input}
            value={formData.fecha}
            onChangeText={(value) => handleInputChange('fecha', value)}
            placeholder="YYYY-MM-DD"
          />
        </View>

        {/* Flujo */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Flujo Menstrual</Text>
          <View style={styles.optionsContainer}>
            {flujoOptions.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={[
                  styles.optionButton,
                  formData.flujo === option.value && styles.optionButtonSelected
                ]}
                onPress={() => handleInputChange('flujo', option.value)}
              >
                <Text style={[
                  styles.optionText,
                  formData.flujo === option.value && styles.optionTextSelected
                ]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Estado de Ánimo */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Estado de Ánimo</Text>
          <View style={styles.optionsContainer}>
            {estadoAnimoOptions.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={[
                  styles.optionButton,
                  formData.estadoAnimo === option.value && styles.optionButtonSelected
                ]}
                onPress={() => handleInputChange('estadoAnimo', option.value)}
              >
                <Text style={[
                  styles.optionText,
                  formData.estadoAnimo === option.value && styles.optionTextSelected
                ]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Síntomas */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Síntomas</Text>
          <View style={styles.sintomasContainer}>
            {sintomasOptions.map((sintoma) => (
              <TouchableOpacity
                key={sintoma}
                style={[
                  styles.sintomaButton,
                  formData.sintomas.includes(sintoma) && styles.sintomaButtonSelected
                ]}
                onPress={() => handleSintomaToggle(sintoma)}
              >
                <Text style={[
                  styles.sintomaText,
                  formData.sintomas.includes(sintoma) && styles.sintomaTextSelected
                ]}>
                  {sintoma}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Temperatura */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Temperatura Basal (°C)</Text>
          <TextInput
            style={styles.input}
            value={formData.temperatura}
            onChangeText={(value) => handleInputChange('temperatura', value)}
            placeholder="Ej: 36.5"
            keyboardType="numeric"
          />
        </View>

        {/* Notas */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notas Adicionales</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={formData.notas}
            onChangeText={(value) => handleInputChange('notas', value)}
            placeholder="Escribe cualquier observación adicional..."
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Botón Guardar */}
        <TouchableOpacity
          style={[styles.saveButton, loading && styles.saveButtonDisabled]}
          onPress={handleSave}
          disabled={loading}
        >
          <Text style={styles.saveButtonText}>
            {loading ? 'Guardando...' : 'Guardar Registro'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.extraLight,
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  header: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.gray,
    textAlign: 'center',
  },
  section: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.light,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: colors.text,
    backgroundColor: colors.white,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.light,
    backgroundColor: colors.white,
  },
  optionButtonSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  optionText: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '500',
  },
  optionTextSelected: {
    color: colors.white,
  },
  sintomasContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  sintomaButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.light,
    backgroundColor: colors.white,
  },
  sintomaButtonSelected: {
    backgroundColor: colors.secondary,
    borderColor: colors.secondary,
  },
  sintomaText: {
    fontSize: 12,
    color: colors.text,
  },
  sintomaTextSelected: {
    color: colors.white,
    fontWeight: '500',
  },
  saveButton: {
    backgroundColor: colors.primary,
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 16,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default DataEntryScreen;