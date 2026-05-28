import { useCallback, useState } from 'react';

import {
  deletePhoto,
  listPhotos,
  updatePhotoTitle
} from '../services/photoService';
import { Photo } from '../types/Photo';

export function usePhotos() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadPhotos = useCallback(async (searchTerm = '') => {
    setIsLoading(true);
    setError(null);

    try {
      const storedPhotos = await listPhotos(searchTerm);
      setPhotos(storedPhotos);
    } catch (loadError) {
      const message =
        loadError instanceof Error
          ? loadError.message
          : 'Nao foi possivel carregar as fotos.';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const removePhoto = useCallback(
    async (id: number) => {
      await deletePhoto(id);
      await loadPhotos();
    },
    [loadPhotos]
  );

  const editPhotoTitle = useCallback(
    async (id: number, title: string) => {
      await updatePhotoTitle(id, title);
      await loadPhotos();
    },
    [loadPhotos]
  );

  return {
    editPhotoTitle,
    error,
    isLoading,
    loadPhotos,
    photos,
    removePhoto
  };
}
