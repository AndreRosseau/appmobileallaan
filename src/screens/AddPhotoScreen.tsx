import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';

import { RootTabParamList } from '../navigation/AppNavigator';
import { createPhoto } from '../services/photoService';
import {
  pickImageFromLibrary,
  takePhotoWithCamera
} from '../services/imageService';
import {
  CurrentCoordinates,
  getCurrentCoordinates
} from '../services/locationService';

type AddPhotoScreenProps = BottomTabScreenProps<RootTabParamList, 'AddPhoto'>;

export function AddPhotoScreen({ navigation }: AddPhotoScreenProps) {
  const [title, setTitle] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [coordinates, setCoordinates] = useState<CurrentCoordinates | null>(
    null
  );
  const [isCapturingLocation, setIsCapturingLocation] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  async function captureLocation() {
    setIsCapturingLocation(true);

    try {
      const currentCoordinates = await getCurrentCoordinates();
      setCoordinates(currentCoordinates);
      return currentCoordinates;
    } catch (locationError) {
      const message =
        locationError instanceof Error
          ? locationError.message
          : 'Nao foi possivel obter a localizacao.';
      Alert.alert('Localizacao indisponivel', message);
      return null;
    } finally {
      setIsCapturingLocation(false);
    }
  }

  async function handlePickFromLibrary() {
    try {
      const pickedImage = await pickImageFromLibrary();

      if (pickedImage) {
        setImageUri(pickedImage.uri);
        await captureLocation();
      }
    } catch (imageError) {
      const message =
        imageError instanceof Error
          ? imageError.message
          : 'Nao foi possivel escolher a imagem.';
      Alert.alert('Erro ao acessar galeria', message);
    }
  }

  async function handleTakePhoto() {
    try {
      const capturedImage = await takePhotoWithCamera();

      if (capturedImage) {
        setImageUri(capturedImage.uri);
        await captureLocation();
      }
    } catch (imageError) {
      const message =
        imageError instanceof Error
          ? imageError.message
          : 'Nao foi possivel tirar a foto.';
      Alert.alert('Erro ao acessar camera', message);
    }
  }

  async function handleSave() {
    const trimmedTitle = title.trim();

    if (trimmedTitle.length === 0) {
      Alert.alert('Titulo obrigatorio', 'Informe um titulo para a imagem.');
      return;
    }

    if (!imageUri) {
      Alert.alert('Imagem obrigatoria', 'Escolha ou tire uma foto.');
      return;
    }

    const validCoordinates = coordinates ?? (await captureLocation());

    if (!validCoordinates) {
      Alert.alert(
        'Localizacao obrigatoria',
        'Permita o acesso a localizacao para salvar a imagem no mapa.'
      );
      return;
    }

    setIsSaving(true);

    try {
      await createPhoto({
        created_at: new Date().toISOString(),
        image_uri: imageUri,
        latitude: validCoordinates.latitude,
        longitude: validCoordinates.longitude,
        title: trimmedTitle
      });

      setTitle('');
      setImageUri(null);
      setCoordinates(null);
      navigation.navigate('Gallery');
    } catch (databaseError) {
      const message =
        databaseError instanceof Error
          ? databaseError.message
          : 'Nao foi possivel salvar a imagem.';
      Alert.alert('Erro ao salvar', message);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Titulo</Text>
          <TextInput
            autoCapitalize="sentences"
            editable={!isSaving}
            onChangeText={setTitle}
            placeholder="Ex: Biblioteca central"
            placeholderTextColor="#94a3b8"
            style={styles.input}
            value={title}
          />
        </View>

        <View style={styles.previewBox}>
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.previewImage} />
          ) : (
            <Text style={styles.previewText}>Nenhuma imagem selecionada</Text>
          )}
        </View>

        <View style={styles.actionsGrid}>
          <Pressable
            disabled={isSaving}
            onPress={handlePickFromLibrary}
            style={({ pressed }) => [
              styles.optionButton,
              pressed && styles.pressed
            ]}
          >
            <Text style={styles.optionButtonText}>Escolher da galeria</Text>
          </Pressable>

          <Pressable
            disabled={isSaving}
            onPress={handleTakePhoto}
            style={({ pressed }) => [
              styles.optionButton,
              pressed && styles.pressed
            ]}
          >
            <Text style={styles.optionButtonText}>Tirar foto</Text>
          </Pressable>
        </View>

        <View style={styles.locationBox}>
          <View style={styles.locationHeader}>
            <Text style={styles.locationTitle}>Localizacao</Text>
            {isCapturingLocation ? (
              <ActivityIndicator color="#2563eb" />
            ) : (
              <Pressable onPress={captureLocation} style={styles.locationButton}>
                <Text style={styles.locationButtonText}>Atualizar</Text>
              </Pressable>
            )}
          </View>

          {coordinates ? (
            <Text style={styles.locationText}>
              Latitude {coordinates.latitude.toFixed(6)} | Longitude{' '}
              {coordinates.longitude.toFixed(6)}
            </Text>
          ) : (
            <Text style={styles.locationText}>
              A localizacao sera capturada ao escolher ou salvar a imagem.
            </Text>
          )}
        </View>

        <Pressable
          disabled={isSaving || isCapturingLocation}
          onPress={handleSave}
          style={({ pressed }) => [
            styles.saveButton,
            (isSaving || isCapturingLocation) && styles.disabledButton,
            pressed && styles.pressed
          ]}
        >
          <Text style={styles.saveButtonText}>
            {isSaving ? 'Salvando...' : 'Salvar Imagem'}
          </Text>
        </Pressable>

        <Pressable
          disabled={isSaving}
          onPress={() => navigation.navigate('Gallery')}
          style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
        >
          <Text style={styles.backButtonText}>Voltar para galeria</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  actionsGrid: {
    gap: 12,
    marginTop: 16
  },
  backButton: {
    alignItems: 'center',
    minHeight: 48,
    justifyContent: 'center',
    marginTop: 10
  },
  backButtonText: {
    color: '#475569',
    fontSize: 15,
    fontWeight: '700'
  },
  container: {
    backgroundColor: '#f8fafc',
    flex: 1
  },
  content: {
    padding: 16,
    paddingBottom: 30
  },
  disabledButton: {
    opacity: 0.6
  },
  formGroup: {
    gap: 8
  },
  input: {
    backgroundColor: '#ffffff',
    borderColor: '#cbd5e1',
    borderRadius: 8,
    borderWidth: 1,
    color: '#0f172a',
    fontSize: 16,
    minHeight: 50,
    paddingHorizontal: 14
  },
  label: {
    color: '#334155',
    fontSize: 15,
    fontWeight: '700'
  },
  locationBox: {
    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
    borderRadius: 8,
    borderWidth: 1,
    marginTop: 16,
    padding: 14
  },
  locationButton: {
    backgroundColor: '#dbeafe',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8
  },
  locationButtonText: {
    color: '#1d4ed8',
    fontSize: 13,
    fontWeight: '700'
  },
  locationHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  locationText: {
    color: '#475569',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 10
  },
  locationTitle: {
    color: '#0f172a',
    fontSize: 16,
    fontWeight: '700'
  },
  optionButton: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#2563eb',
    borderRadius: 8,
    borderWidth: 1,
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: 14
  },
  optionButtonText: {
    color: '#1d4ed8',
    fontSize: 15,
    fontWeight: '700'
  },
  pressed: {
    opacity: 0.72
  },
  previewBox: {
    alignItems: 'center',
    aspectRatio: 4 / 3,
    backgroundColor: '#e2e8f0',
    borderRadius: 8,
    justifyContent: 'center',
    marginTop: 16,
    overflow: 'hidden',
    width: '100%'
  },
  previewImage: {
    height: '100%',
    width: '100%'
  },
  previewText: {
    color: '#64748b',
    fontSize: 15
  },
  saveButton: {
    alignItems: 'center',
    backgroundColor: '#2563eb',
    borderRadius: 8,
    minHeight: 52,
    justifyContent: 'center',
    marginTop: 20
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700'
  }
});
