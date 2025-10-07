import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Button, Pressable, StyleSheet, Text, View } from "react-native";

export default function ExoState() {
  const router = useRouter();

  const [counter, setCounter] = useState(0);

  const incrementCounter = () => {
    console.log("counter :", counter);
    setCounter(counter + 1);
    setCounter((prev) => prev + 1); // Pour que les deux instructions soient pris en compte
    console.log("counter :", counter);
  }

  return (
    <View style={{padding: 20, gap: 8}}>
      <Pressable onPress={() => router.back()} style={styles.goBackBtn}>
        <Ionicons name="arrow-back" size={24} color="#000" />
      </Pressable>

      <Text style={{ fontSize: 24, marginBottom: 4 }}>{`Exo 1 - UseState`}</Text>
      <Text style={{ fontSize: 18, }}>{`Compteur : ${counter}`}</Text>
      <Button title="Incrémenter le compteur" onPress={incrementCounter} color="black" />
      <Button title="Réinitialiser le compteur" onPress={() => setCounter(0)} color="black" />
    </View>
  )
}

const styles = StyleSheet.create({
  goBackBtn: {
    margin: -2,
    padding: 2,
    width: 'fit-content',
  },
})