export type Photo = {
  id: number;
  title: string;
  image_uri: string;
  latitude: number | null;
  longitude: number | null;
  created_at: string;
};

export type NewPhoto = Omit<Photo, 'id'>;
