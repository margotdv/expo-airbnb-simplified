// import { Stack } from "expo-router";
import { Ionicons } from '@expo/vector-icons';
import { Drawer } from 'expo-router/drawer';

export default function ProfileLayout() {
  return (
    // <Stack>
    //   <Stack.Screen name="index" options={{ title:'Index', headerShown:false }} />
    // </Stack>
  <Drawer 
    screenOptions={{
      drawerActiveTintColor: 'red',
    }}
  >
    <Drawer.Screen name="index" options={{ title: "Mon profil", drawerIcon: ({ color, size }) => <Ionicons name="person-circle-outline" size={size} color={color} /> }} />
    <Drawer.Screen name="settings" options={{ title: "Paramètres", drawerIcon: ({ color, size }) => <Ionicons name="settings" size={size} color={color} /> }} />
  </Drawer>
  )
}
