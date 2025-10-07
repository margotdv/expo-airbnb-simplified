import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { createContext, useContext, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(false);
  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const Header = () => {
  const router = useRouter();
  const { darkMode } = useContext(ThemeContext);

  return (
    <View style={{ padding: 20, backgroundColor: darkMode ? 'gray' : '#000' }}>
      <Pressable onPress={() => router.back()} style={styles.goBackBtn}>
        <Ionicons name="arrow-back" size={24} color={darkMode ? '#000' : '#fff'} />
      </Pressable>
    </View>
  )
}

export const Footer = () => {
  const { darkMode } = useContext(ThemeContext);
  return (
    <View style={{ padding: 20, height: 80, backgroundColor: darkMode ? 'gray' : '#000', alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: 16, color: darkMode ? '#000' : '#fff' }}>Ceci est un footer</Text>
    </View>
  )
}

export const ContextView = () => {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: darkMode ? '#000' : '#fff' }}>
      <Text style={{ fontSize: 24, marginBottom: 4, color: darkMode ? '#fff' : '#000' }}>
        {`Exo 3 - UseContext`}
      </Text>
      <Pressable
        onPress={toggleTheme}
        style={{
          backgroundColor: darkMode ? '#fff' : '#000',
          padding: 10,
          borderRadius: 5,
          alignItems: 'center',
          marginTop: 8,
        }}
      >
        <Text style={{ color: darkMode ? '#000' : '#fff' }}>
          {`Passer en mode ${darkMode ? 'clair' : 'sombre'}`}
        </Text>
      </Pressable>
    </View>
  )
}

export default function ExoContext() {

  return (
    <ThemeProvider>
      <View style={{ flex: 1 }}>
        <Header />
        <ContextView />
        <Footer />
      </View>
    </ThemeProvider>
  )
}

const styles = StyleSheet.create({
  goBackBtn: {
    margin: -2,
    padding: 2,
    width: 'fit-content',
  },
})