import { router } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Sandbox() {
  return (
    <View style={{ padding: 20, justifyContent: "center", gap: 8, }}>
      <Text style={{ fontSize: 24, marginBottom: 12 }}>Sandbox - Espace Fabrice</Text>

      <Button title="Exo 1 - useState" onPress={() => router.push("/(sandbox)/exo-state")} color="black" />
      <Button title="Exo 2 - useEffect" onPress={() => router.push("/(sandbox)/exo-effect")} color="black" />
      <Button title="Exo 3 - useContext" onPress={() => router.push("/(sandbox)/exo-context")} color="black" />
      <Button title="Exo 4 - Zustand" onPress={() => router.push("/(sandbox)/exo-zustand")} color="black" />
      <Button title="Exo 5 - Formulaire" onPress={() => router.push("/(sandbox)/exo-formulaire")} color="black" />
    </View>
  )
}