import { getDatabase } from '../database/database';
import { NewPhoto, Photo } from '../types/Photo';

export async function createPhoto(photo: NewPhoto): Promise<number> {
  try {
    const database = await getDatabase();
    const result = await database.runAsync(
      `INSERT INTO photos (title, image_uri, latitude, longitude, created_at)
       VALUES (?, ?, ?, ?, ?);`,
      [
        photo.title,
        photo.image_uri,
        photo.latitude,
        photo.longitude,
        photo.created_at
      ]
    );

    return result.lastInsertRowId;
  } catch (error) {
    console.error('Erro ao salvar foto:', error);
    throw new Error('Nao foi possivel salvar a foto.');
  }
}

export async function listPhotos(searchTerm = ''): Promise<Photo[]> {
  try {
    const database = await getDatabase();
    const normalizedSearch = `%${searchTerm.trim()}%`;

    if (searchTerm.trim().length > 0) {
      return database.getAllAsync<Photo>(
        `SELECT id, title, image_uri, latitude, longitude, created_at
         FROM photos
         WHERE title LIKE ?
         ORDER BY datetime(created_at) DESC;`,
        [normalizedSearch]
      );
    }

    return database.getAllAsync<Photo>(
      `SELECT id, title, image_uri, latitude, longitude, created_at
       FROM photos
       ORDER BY datetime(created_at) DESC;`
    );
  } catch (error) {
    console.error('Erro ao listar fotos:', error);
    throw new Error('Nao foi possivel carregar as fotos.');
  }
}

export async function updatePhotoTitle(id: number, title: string): Promise<void> {
  try {
    const database = await getDatabase();
    await database.runAsync('UPDATE photos SET title = ? WHERE id = ?;', [
      title,
      id
    ]);
  } catch (error) {
    console.error('Erro ao editar foto:', error);
    throw new Error('Nao foi possivel editar o titulo.');
  }
}

export async function deletePhoto(id: number): Promise<void> {
  try {
    const database = await getDatabase();
    await database.runAsync('DELETE FROM photos WHERE id = ?;', [id]);
  } catch (error) {
    console.error('Erro ao excluir foto:', error);
    throw new Error('Nao foi possivel excluir a foto.');
  }
}
