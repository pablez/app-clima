// Archivo: App.js
// Aplicación del clima con React Native y Expo

import {
    Button,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

const App = () => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#4A90E2" />
      
      {/* Título principal */}
      <Text style={styles.title}>Aplicación del Clima</Text>
      
      {/* Input para la ciudad */}
      <TextInput
        style={styles.input}
        placeholder="Ingresa el nombre de una ciudad"
        placeholderTextColor="#999"
      />
      
      {/* Botón de búsqueda */}
      <View style={styles.buttonContainer}>
        <Button
          title="Buscar"
          onPress={() => {
            // Lógica de búsqueda se implementará más tarde
            console.log('Buscar clima');
          }}
          color="#4A90E2"
        />
      </View>
      
      {/* Información del clima */}
      <View style={styles.weatherInfo}>
        {/* Nombre de la ciudad */}
        <Text style={styles.cityName}>
          {/* Ciudad se mostrará aquí */}
        </Text>
        
        {/* Temperatura */}
        <Text style={styles.temperature}>
          {/* Temperatura se mostrará aquí */}
        </Text>
        
        {/* Descripción del clima */}
        <Text style={styles.description}>
          {/* Descripción se mostrará aquí */}
        </Text>
      </View>
      
      {/* Mensaje de error */}
      <Text style={styles.errorMessage}>
        {/* Errores se mostrarán aquí */}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F8FF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 30,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: '#4A90E2',
    borderWidth: 2,
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonContainer: {
    width: '100%',
    marginBottom: 30,
    borderRadius: 10,
    overflow: 'hidden',
  },
  weatherInfo: {
    alignItems: 'center',
    marginBottom: 20,
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cityName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 10,
    textAlign: 'center',
  },
  temperature: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#E74C3C',
    marginBottom: 10,
    textAlign: 'center',
  },
  description: {
    fontSize: 18,
    color: '#7F8C8D',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  errorMessage: {
    fontSize: 16,
    color: '#E74C3C',
    textAlign: 'center',
    marginTop: 10,
  },
});

export default App;
