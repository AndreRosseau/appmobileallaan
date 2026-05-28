import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { AddPhotoScreen } from '../screens/AddPhotoScreen';
import { GalleryScreen } from '../screens/GalleryScreen';
import { MapScreen } from '../screens/MapScreen';

export type RootTabParamList = {
  Gallery: undefined;
  AddPhoto: undefined;
  Map: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

export function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        initialRouteName="Gallery"
        screenOptions={{
          headerStyle: { backgroundColor: '#ffffff' },
          headerTitleStyle: { color: '#0f172a', fontWeight: '700' },
          tabBarActiveTintColor: '#2563eb',
          tabBarInactiveTintColor: '#64748b',
          tabBarStyle: {
            borderTopColor: '#e2e8f0',
            height: 62,
            paddingBottom: 8,
            paddingTop: 8
          }
        }}
      >
        <Tab.Screen
          name="Gallery"
          component={GalleryScreen}
          options={{ title: 'Galeria', tabBarLabel: 'Galeria' }}
        />
        <Tab.Screen
          name="AddPhoto"
          component={AddPhotoScreen}
          options={{
            title: 'Adicionar Imagem',
            tabBarButton: () => null,
            tabBarStyle: { display: 'none' }
          }}
        />
        <Tab.Screen
          name="Map"
          component={MapScreen}
          options={{ title: 'Mapa', tabBarLabel: 'Mapa' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
