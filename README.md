# App Galeria Mapa

Aplicativo mobile feito com React Native, Expo e TypeScript para cadastrar imagens com localizacao, listar em galeria, exibir marcadores no mapa e persistir tudo localmente com SQLite.

## Tecnologias

- Expo com React Native
- TypeScript
- expo-sqlite
- expo-image-picker
- expo-location
- react-native-maps
- React Navigation

## Como executar

> Expo SDK 54 requer Node.js 20.19.x ou superior. Se estiver usando Node 18, atualize antes de iniciar o projeto.

1. Instale as dependencias:

```bash
npm install
```

2. Inicie o Expo:

```bash
npm start
```

3. Abra no Expo Go ou rode em um emulador:

```bash
npm run android
```

ou

```bash
npm run ios
```

## Funcionalidades

- Cadastro de imagem pela camera ou galeria.
- Captura da localizacao atual no momento do cadastro.
- Persistencia local em SQLite.
- Galeria com busca por titulo.
- Edicao de titulo.
- Exclusao de imagens.
- Mapa com marcadores para cada imagem salva.
- Callout do marcador com titulo e miniatura.
- Dados mantidos apos fechar e reabrir o aplicativo.

## Banco de dados

A tabela `photos` e criada automaticamente na inicializacao:

```sql
CREATE TABLE IF NOT EXISTS photos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  image_uri TEXT NOT NULL,
  latitude REAL,
  longitude REAL,
  created_at TEXT NOT NULL
);
```

Todas as operacoes usam SQL parametrizado na camada `src/services/photoService.ts`.

## Estrutura

```text
src/
 ├── components/
 │   ├── PhotoCard.tsx
 │   └── MapMarkerCallout.tsx
 ├── screens/
 │   ├── GalleryScreen.tsx
 │   ├── AddPhotoScreen.tsx
 │   └── MapScreen.tsx
 ├── database/
 │   └── database.ts
 ├── services/
 │   ├── photoService.ts
 │   ├── imageService.ts
 │   └── locationService.ts
 ├── navigation/
 │   └── AppNavigator.tsx
 ├── hooks/
 │   └── usePhotos.ts
 ├── types/
 │   └── Photo.ts
 └── utils/
     └── dateFormatter.ts
```

## Fluxo principal

1. O usuario abre o app.
2. Na Galeria, toca em `Adicionar Imagem`.
3. Informa um titulo.
4. Escolhe uma imagem da galeria ou tira uma foto.
5. O app solicita a localizacao atual.
6. A imagem e salva no SQLite.
7. A galeria e o mapa recarregam os dados ao receber foco.
8. Ao reiniciar o app, os dados continuam salvos no banco local.
# appmobileallaan
# appmobileallaan
