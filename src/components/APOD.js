// src/components/APOD.js
import React, { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { getAPOD } from '../services/nasaApi';

const APOD = () => {
  const [apod, setApod] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAPOD();
  }, []);

  const fetchAPOD = async () => {
    try {
      setLoading(true);
      const data = await getAPOD();
      setApod(data);
      setError(null);
    } catch (err) {
      setError('Erro ao carregar a imagem do dia');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {apod && (
        <>
          <Text style={styles.title}>{apod.title}</Text>
          <Text style={styles.date}>{apod.date}</Text>
          
          {apod.media_type === 'image' ? (
            <Image
              source={{ uri: apod.url }}
              style={styles.image}
              resizeMode="contain"
            />
          ) : (
            <Text>Conteúdo em vídeo não suportado neste exemplo</Text>
          )}
          
          <Text style={styles.explanation}>{apod.explanation}</Text>
          
          {apod.copyright && (
            <Text style={styles.copyright}>© {apod.copyright}</Text>
          )}
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  date: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
  },
  image: {
    width: '100%',
    height: 300,
    marginBottom: 16,
    borderRadius: 8,
  },
  explanation: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
    marginBottom: 16,
  },
  copyright: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  error: {
    color: 'red',
    fontSize: 16,
  },
});

export default APOD;