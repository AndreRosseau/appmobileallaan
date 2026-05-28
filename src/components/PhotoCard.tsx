import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Photo } from '../types/Photo';
import { formatDate } from '../utils/dateFormatter';

type PhotoCardProps = {
  photo: Photo;
  onDelete: (photo: Photo) => void;
  onEdit: (photo: Photo) => void;
};

export function PhotoCard({ photo, onDelete, onEdit }: PhotoCardProps) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: photo.image_uri }} style={styles.image} />

      <View style={styles.content}>
        <Text numberOfLines={2} style={styles.title}>
          {photo.title}
        </Text>
        <Text style={styles.date}>{formatDate(photo.created_at)}</Text>
        <Text style={styles.coordinates}>
          {photo.latitude?.toFixed(5)}, {photo.longitude?.toFixed(5)}
        </Text>

        <View style={styles.actions}>
          <Pressable
            accessibilityRole="button"
            onPress={() => onEdit(photo)}
            style={({ pressed }) => [
              styles.actionButton,
              styles.secondaryButton,
              pressed && styles.pressed
            ]}
          >
            <Text style={styles.secondaryText}>Editar</Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={() => onDelete(photo)}
            style={({ pressed }) => [
              styles.actionButton,
              styles.deleteButton,
              pressed && styles.pressed
            ]}
          >
            <Text style={styles.deleteText}>Excluir</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  actionButton: {
    alignItems: 'center',
    borderRadius: 8,
    minHeight: 38,
    justifyContent: 'center',
    paddingHorizontal: 14
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12
  },
  card: {
    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    marginBottom: 14,
    overflow: 'hidden'
  },
  content: {
    flex: 1,
    padding: 12
  },
  coordinates: {
    color: '#64748b',
    fontSize: 12,
    marginTop: 4
  },
  date: {
    color: '#475569',
    fontSize: 13,
    marginTop: 6
  },
  deleteButton: {
    backgroundColor: '#fee2e2'
  },
  deleteText: {
    color: '#b91c1c',
    fontSize: 14,
    fontWeight: '700'
  },
  image: {
    backgroundColor: '#e2e8f0',
    height: 132,
    width: 122
  },
  pressed: {
    opacity: 0.72
  },
  secondaryButton: {
    backgroundColor: '#dbeafe'
  },
  secondaryText: {
    color: '#1d4ed8',
    fontSize: 14,
    fontWeight: '700'
  },
  title: {
    color: '#0f172a',
    fontSize: 17,
    fontWeight: '700'
  }
});
