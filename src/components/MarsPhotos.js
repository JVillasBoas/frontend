// src/components/MarsPhotos.js
import React, { useState, useEffect } from 'react';
import { View, Text, Image, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { getMarsRoverPhotos } from '../services/nasaApi';

const MarsPhotos = () => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMarsPhotos();
  }, []);

  const fetchMarsPhotos = async () => {
    try {
      setLoading(true);
      const data0 = await getMarsRoverPhotos(0, '');
      const data1 = await getMarsRoverPhotos(1000, '');
      const data2 = await getMarsRoverPhotos(2000, '');
      const data3 = await getMarsRoverPhotos(3000, '');
      const data = data0.photos.slice(0, 3).concat(data1.photos.slice(3, 6), data2.photos.slice(6, 9), data3.photos.slice(9, 12));
      setPhotos(data);
      setError(null);
    } catch (err) {
      setError('Erro ao carregar fotos de Marte');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const renderPhoto = ({ item }) => (
    <View style={styles.photoContainer}>
      <Image
        source={{ uri: item.img_src }}
        style={styles.photo}
        resizeMode="cover"
      />
      <Text style={styles.camera}>{item.camera.full_name}</Text>
      <Text style={styles.date}>Sol: {item.sol}</Text>
    </View>
  );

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
    <FlatList
      data={photos}
      renderItem={renderPhoto}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.list}
      ListEmptyComponent={
        <Text style={styles.empty}>Nenhuma foto encontrada</Text>
      }
    />
  );
};

const styles = StyleSheet.create({
  list: {
    padding: 16,
  },
  photoContainer: {
    marginBottom: 20,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  photo: {
    width: '100%',
    height: 200,
    borderRadius: 6,
    marginBottom: 8,
  },
  camera: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  date: {
    fontSize: 14,
    color: '#666',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  error: {
    color: 'red',
    fontSize: 16,
  },
  empty: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
    marginTop: 50,
  },
});

export default MarsPhotos;