import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useMemo } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import MapView, { Callout, Marker, Region } from 'react-native-maps';

import { MapMarkerCallout } from '../components/MapMarkerCallout';
import { usePhotos } from '../hooks/usePhotos';
import { Photo } from '../types/Photo';

const DEFAULT_REGION: Region = {
  latitude: -23.55052,
  latitudeDelta: 0.08,
  longitude: -46.633308,
  longitudeDelta: 0.08
};

function hasCoordinates(photo: Photo): photo is Photo & {
  latitude: number;
  longitude: number;
} {
  return photo.latitude !== null && photo.longitude !== null;
}

export function MapScreen() {
  const { error, isLoading, loadPhotos, photos } = usePhotos();

  useFocusEffect(
    useCallback(() => {
      loadPhotos();
    }, [loadPhotos])
  );

  const photosWithCoordinates = useMemo(
    () => photos.filter(hasCoordinates),
    [photos]
  );

  const initialRegion = useMemo<Region>(() => {
    const firstPhoto = photosWithCoordinates[0];

    if (!firstPhoto) {
      return DEFAULT_REGION;
    }

    return {
      latitude: firstPhoto.latitude,
      latitudeDelta: 0.04,
      longitude: firstPhoto.longitude,
      longitudeDelta: 0.04
    };
  }, [photosWithCoordinates]);

  return (
    <View style={styles.container}>
      <MapView
        initialRegion={initialRegion}
        loadingEnabled
        showsUserLocation
        style={styles.map}
      >
        {photosWithCoordinates.map((photo) => (
          <Marker
            coordinate={{
              latitude: photo.latitude,
              longitude: photo.longitude
            }}
            key={photo.id}
            pinColor="#2563eb"
            title={photo.title}
          >
            <Callout tooltip={false}>
              <MapMarkerCallout photo={photo} />
            </Callout>
          </Marker>
        ))}
      </MapView>

      {isLoading ? (
        <View style={styles.statusBox}>
          <ActivityIndicator color="#2563eb" />
          <Text style={styles.statusText}>Carregando pontos...</Text>
        </View>
      ) : null}

      {!isLoading && photosWithCoordinates.length === 0 ? (
        <View style={styles.statusBox}>
          <Text style={styles.statusTitle}>Nenhum marcador salvo</Text>
          <Text style={styles.statusText}>
            Adicione uma imagem com localizacao para visualizar no mapa.
          </Text>
        </View>
      ) : null}

      {error ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  errorBox: {
    backgroundColor: '#fee2e2',
    borderRadius: 8,
    bottom: 18,
    left: 16,
    padding: 12,
    position: 'absolute',
    right: 16
  },
  errorText: {
    color: '#991b1b',
    fontSize: 14,
    textAlign: 'center'
  },
  map: {
    flex: 1
  },
  statusBox: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
    borderRadius: 8,
    borderWidth: 1,
    gap: 8,
    left: 16,
    padding: 14,
    position: 'absolute',
    right: 16,
    top: 16
  },
  statusText: {
    color: '#475569',
    fontSize: 14,
    textAlign: 'center'
  },
  statusTitle: {
    color: '#0f172a',
    fontSize: 16,
    fontWeight: '700'
  }
});
