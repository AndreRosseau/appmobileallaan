import { Image, StyleSheet, Text, View } from 'react-native';

import { Photo } from '../types/Photo';

type MapMarkerCalloutProps = {
  photo: Photo;
};

export function MapMarkerCallout({ photo }: MapMarkerCalloutProps) {
  return (
    <View style={styles.container}>
      <Image source={{ uri: photo.image_uri }} style={styles.thumbnail} />
      <Text numberOfLines={2} style={styles.title}>
        {photo.title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    maxWidth: 170,
    padding: 8
  },
  thumbnail: {
    backgroundColor: '#e2e8f0',
    borderRadius: 8,
    height: 88,
    width: 120
  },
  title: {
    color: '#0f172a',
    fontSize: 14,
    fontWeight: '700',
    marginTop: 8,
    textAlign: 'center'
  }
});
