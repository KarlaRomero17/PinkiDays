import { StatusBar } from 'expo-status-bar';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <ImageBackground
      source={require('./assets/fondo.png')}
      style={styles.background}
    >
      <View style={styles.container}>
        <Text style={styles.message}>
          ¡Felicidades por llegar hasta este punto del módulo y de la carrera! 
          Han demostrado esfuerzo, dedicación y perseverancia.
        </Text>
        <Text style={styles.message}>
          ¡Sigan adelante con la misma energía y entusiasmo!
        </Text>
        <Text style={styles.message}>
          Este es un pequeño regalo para mis alumnos de DAMA.
        </Text>
        <Text style={styles.instructions}>
          Por favor, suba una captura de esta pantalla al buzón correspondiente a la evaluación práctica final.
        </Text>
        <Text style={styles.firma}>
          Con cariño, ing. Jefferson Pineda.
        </Text>
        <StatusBar style="auto" />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover', // Ajusta la imagen para cubrir toda la pantalla
  },
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Fondo negro semitransparente
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
    fontWeight: 'bold',
  },
  message: {
    fontSize: 25,
    textAlign: 'justify',
    marginBottom: 20,
    color: '#fff',
    fontWeight: 'bold',
  },
  instructions: {
    fontSize: 16,
    textAlign: 'center',
    color: '#ccc',
    fontWeight: 'bold',
  },
  firma: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
    position: 'absolute',
    bottom: 20, // Coloca la firma en la parte inferior
    textAlign: 'center',
  },
});