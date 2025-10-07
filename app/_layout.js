import { Stack } from "expo-router";
import { StyleSheet, View } from "react-native";
import Header from "../components/Header";

import { Montserrat_400Regular } from '@expo-google-fonts/montserrat';
import { useFonts } from 'expo-font';

export default function App() {
  let [fontsLoaded] = useFonts({
    Montserrat_400Regular,
    'AirbnbCereal': require('../assets/fonts/AirbnbCereal_W_Bk.otf'),
  });

  if (!fontsLoaded) return null;

  return (
    <View style={styles.view}>
      <Header />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </View>
  )
}

const styles = StyleSheet.create({
  view: {
    flexDirection: 'column',
    width: '100%',
  }
}) 