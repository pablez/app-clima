import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Button,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function HomeScreen() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // API Key de OpenWeatherMap - REEMPLAZA ESTA CON TU PROPIA API KEY
  // Ve a: https://openweathermap.org/api para obtener una gratis
  const API_KEY = 'd6f8806f470c2fd114782d1f7ea837af'; // API key de demo - reemplaza por la tuya
  const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

  const searchWeather = async () => {
    if (!city.trim()) {
      Alert.alert('Error', 'Por favor ingresa el nombre de una ciudad');
      return;
    }

    setLoading(true);
    setError('');
    setWeatherData(null);

    try {
      console.log('🔍 Buscando clima para:', city);
      
      const response = await fetch(
        `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=es`
      );

      console.log('📡 Estado de respuesta:', response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.log('❌ Error de la API:', errorData);
        
        if (response.status === 401) {
          throw new Error('API Key inválida o expirada');
        } else if (response.status === 404) {
          throw new Error('Ciudad no encontrada');
        } else {
          throw new Error(errorData.message || `Error ${response.status}`);
        }
      }

      const data = await response.json();
      console.log('✅ Datos del clima recibidos:', data.name, data.main?.temp);
      setWeatherData(data);
      setError('');
    } catch (err: any) {
      console.error('💥 Error completo:', err);
      
      if (err.message?.includes('API key') || err.message?.includes('401')) {
        setError('🔑 API Key inválida. Obtén una gratis en: https://openweathermap.org/api');
      } else if (err.message?.includes('404') || err.message?.includes('not found')) {
        setError('🏙️ Ciudad no encontrada. Intenta con: "Cochabamba" o "La Paz"');
      } else if (err.message?.includes('Network')) {
        setError('🌐 Error de conexión. Verifica tu internet');
      } else {
        setError(`❌ ${err.message || 'Error desconocido'}`);
      }
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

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
        value={city}
        onChangeText={setCity}
        onSubmitEditing={searchWeather}
      />
      
      {/* Botón de búsqueda */}
      <View style={styles.buttonContainer}>
        <Button
          title={loading ? "Buscando..." : "Buscar"}
          onPress={searchWeather}
          color="#4A90E2"
          disabled={loading}
        />
      </View>

      {/* Indicador de carga */}
      {loading && (
        <ActivityIndicator size="large" color="#4A90E2" style={styles.loader} />
      )}
      
      {/* Información del clima */}
      {weatherData && !loading && (
        <View style={styles.weatherInfo}>
          {/* Nombre de la ciudad */}
          <Text style={styles.cityName}>
            {weatherData.name}, {weatherData.sys.country}
          </Text>
          
          {/* Temperatura */}
          <Text style={styles.temperature}>
            {Math.round(weatherData.main.temp)}°C
          </Text>
          
          {/* Descripción del clima */}
          <Text style={styles.description}>
            {weatherData.weather[0].description}
          </Text>

          {/* Información adicional */}
          <View style={styles.additionalInfo}>
            <Text style={styles.infoText}>
              Sensación térmica: {Math.round(weatherData.main.feels_like)}°C
            </Text>
            <Text style={styles.infoText}>
              Humedad: {weatherData.main.humidity}%
            </Text>
            <Text style={styles.infoText}>
              Viento: {weatherData.wind.speed} m/s
            </Text>
          </View>
        </View>
      )}
      
      {/* Mensaje de error */}
      {error && !loading && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorMessage}>
            {error}
          </Text>
          {error.includes('API Key') && (
            <Text style={styles.helpText}>
              📝 Para obtener una API key gratis:
              {'\n'}1. Ve a openweathermap.org/api
              {'\n'}2. Regístrate gratis
              {'\n'}3. Ve a "API keys" en tu perfil
              {'\n'}4. Copia la key y reemplázala en el código
            </Text>
          )}
          {error.includes('Ciudad no encontrada') && (
            <Text style={styles.helpText}>
              💡 Intenta con: La Paz, Cochabamba, Santa Cruz, Madrid, París
            </Text>
          )}
        </View>
      )}
    </View>
  );
}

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
  loader: {
    marginVertical: 20,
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
    marginBottom: 15,
    textTransform: 'capitalize',
  },
  additionalInfo: {
    width: '100%',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  infoText: {
    fontSize: 14,
    color: '#5A6C7D',
    marginBottom: 5,
    textAlign: 'center',
  },
  errorContainer: {
    marginTop: 10,
    backgroundColor: '#FFE6E6',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    borderLeftWidth: 4,
    borderLeftColor: '#E74C3C',
  },
  errorMessage: {
    fontSize: 16,
    color: '#E74C3C',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  helpText: {
    fontSize: 12,
    color: '#8B4513',
    textAlign: 'left',
    marginTop: 10,
    lineHeight: 16,
  },
});
