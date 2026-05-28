import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';

import { PhotoCard } from '../components/PhotoCard';
import { usePhotos } from '../hooks/usePhotos';
import { RootTabParamList } from '../navigation/AppNavigator';
import { Photo } from '../types/Photo';

type GalleryScreenProps = BottomTabScreenProps<RootTabParamList, 'Gallery'>;

export function GalleryScreen({ navigation }: GalleryScreenProps) {
  const { editPhotoTitle, error, isLoading, loadPhotos, photos, removePhoto } =
    usePhotos();
  const [searchTerm, setSearchTerm] = useState('');
  const [photoBeingEdited, setPhotoBeingEdited] = useState<Photo | null>(null);
  const [editedTitle, setEditedTitle] = useState('');
  const [isSavingTitle, setIsSavingTitle] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadPhotos(searchTerm);
    }, [loadPhotos, searchTerm])
  );

  const hasPhotos = photos.length > 0;
  const emptyMessage = useMemo(() => {
    if (searchTerm.trim().length > 0) {
      return 'Nenhuma imagem encontrada para essa busca.';
    }

    return 'Nenhuma imagem cadastrada ainda.';
  }, [searchTerm]);

  function handleDelete(photo: Photo) {
    Alert.alert(
      'Excluir imagem',
      `Deseja excluir "${photo.title}" da galeria?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              await removePhoto(photo.id);
            } catch (deleteError) {
              const message =
                deleteError instanceof Error
                  ? deleteError.message
                  : 'Nao foi possivel excluir a imagem.';
              Alert.alert('Erro', message);
            }
          }
        }
      ]
    );
  }

  function openEditModal(photo: Photo) {
    setPhotoBeingEdited(photo);
    setEditedTitle(photo.title);
  }

  async function saveEditedTitle() {
    const trimmedTitle = editedTitle.trim();

    if (!photoBeingEdited || trimmedTitle.length === 0) {
      Alert.alert('Titulo obrigatorio', 'Informe um titulo para a imagem.');
      return;
    }

    setIsSavingTitle(true);

    try {
      await editPhotoTitle(photoBeingEdited.id, trimmedTitle);
      setPhotoBeingEdited(null);
      setEditedTitle('');
    } catch (editError) {
      const message =
        editError instanceof Error
          ? editError.message
          : 'Nao foi possivel editar o titulo.';
      Alert.alert('Erro', message);
    } finally {
      setIsSavingTitle(false);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TextInput
          autoCapitalize="sentences"
          onChangeText={(text) => {
            setSearchTerm(text);
            loadPhotos(text);
          }}
          placeholder="Buscar por titulo"
          placeholderTextColor="#94a3b8"
          style={styles.searchInput}
          value={searchTerm}
        />

        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('AddPhoto')}
          style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
        >
          <Text style={styles.addButtonText}>Adicionar Imagem</Text>
        </Pressable>
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      {isLoading && !hasPhotos ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#2563eb" />
        </View>
      ) : (
        <FlatList
          contentContainerStyle={[
            styles.listContent,
            !hasPhotos && styles.emptyListContent
          ]}
          data={photos}
          keyExtractor={(item) => String(item.id)}
          ListEmptyComponent={<Text style={styles.emptyText}>{emptyMessage}</Text>}
          renderItem={({ item }) => (
            <PhotoCard
              onDelete={handleDelete}
              onEdit={openEditModal}
              photo={item}
            />
          )}
        />
      )}

      <Modal
        animationType="fade"
        onRequestClose={() => setPhotoBeingEdited(null)}
        transparent
        visible={Boolean(photoBeingEdited)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Editar titulo</Text>
            <TextInput
              autoFocus
              onChangeText={setEditedTitle}
              placeholder="Titulo da imagem"
              placeholderTextColor="#94a3b8"
              style={styles.titleInput}
              value={editedTitle}
            />

            <View style={styles.modalActions}>
              <Pressable
                disabled={isSavingTitle}
                onPress={() => setPhotoBeingEdited(null)}
                style={({ pressed }) => [
                  styles.modalButton,
                  styles.cancelButton,
                  pressed && styles.pressed
                ]}
              >
                <Text style={styles.cancelText}>Cancelar</Text>
              </Pressable>

              <Pressable
                disabled={isSavingTitle}
                onPress={saveEditedTitle}
                style={({ pressed }) => [
                  styles.modalButton,
                  styles.saveButton,
                  pressed && styles.pressed
                ]}
              >
                <Text style={styles.saveText}>
                  {isSavingTitle ? 'Salvando...' : 'Salvar'}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  addButton: {
    alignItems: 'center',
    backgroundColor: '#2563eb',
    borderRadius: 8,
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 16
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700'
  },
  cancelButton: {
    backgroundColor: '#f1f5f9'
  },
  cancelText: {
    color: '#334155',
    fontSize: 15,
    fontWeight: '700'
  },
  center: {
    flex: 1,
    justifyContent: 'center'
  },
  container: {
    backgroundColor: '#f8fafc',
    flex: 1
  },
  emptyListContent: {
    flexGrow: 1,
    justifyContent: 'center'
  },
  emptyText: {
    color: '#64748b',
    fontSize: 16,
    textAlign: 'center'
  },
  errorText: {
    color: '#b91c1c',
    fontSize: 14,
    paddingHorizontal: 16,
    paddingTop: 8
  },
  header: {
    backgroundColor: '#ffffff',
    borderBottomColor: '#e2e8f0',
    borderBottomWidth: 1,
    gap: 12,
    padding: 16
  },
  listContent: {
    padding: 16,
    paddingBottom: 28
  },
  modalActions: {
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'flex-end',
    marginTop: 18
  },
  modalBackdrop: {
    alignItems: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.42)',
    flex: 1,
    justifyContent: 'center',
    padding: 20
  },
  modalButton: {
    alignItems: 'center',
    borderRadius: 8,
    minHeight: 44,
    justifyContent: 'center',
    minWidth: 104,
    paddingHorizontal: 14
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 18,
    width: '100%'
  },
  modalTitle: {
    color: '#0f172a',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12
  },
  pressed: {
    opacity: 0.72
  },
  saveButton: {
    backgroundColor: '#2563eb'
  },
  saveText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700'
  },
  searchInput: {
    backgroundColor: '#f8fafc',
    borderColor: '#cbd5e1',
    borderRadius: 8,
    borderWidth: 1,
    color: '#0f172a',
    fontSize: 16,
    minHeight: 48,
    paddingHorizontal: 14
  },
  titleInput: {
    borderColor: '#cbd5e1',
    borderRadius: 8,
    borderWidth: 1,
    color: '#0f172a',
    fontSize: 16,
    minHeight: 48,
    paddingHorizontal: 14
  }
});
