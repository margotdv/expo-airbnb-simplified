import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Button, Pressable, StyleSheet, Text, View } from "react-native";

export default function ExoEffect() {
  const router = useRouter();
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    console.log("mount");
  }, [])
  
  useEffect(() => {
    console.log("counter:", counter)
  }, [counter]);

  return (
    <View style={{padding: 20, gap: 8}}>
      <Pressable onPress={() => router.back()} style={styles.goBackBtn}>
        <Ionicons name="arrow-back" size={24} color="#000" />
      </Pressable>

      <Text style={{ fontSize: 24, marginBottom: 4 }}>{`Exo 2 - UseEffect`}</Text>
      <Text style={{ fontSize: 18 }}>{`Compteur : ${counter}`}</Text>
      <Button title="Incrémenter le compteur" onPress={() => setCounter(counter + 1)} color="black" />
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