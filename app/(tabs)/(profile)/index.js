import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function ProfileScreen() {
  const data = {
    fisrtName: 'Jane',
    lastName: 'Doe',
    email: 'jane.doe@gmail.com'
  }

  return (
    <View style={styles.container}>
      <View style={styles.section1}>
        <Ionicons name="person-circle-outline" size={82} />
        <View>
          <Text style={styles.name}>{data.fisrtName} {data.lastName}</Text>
          <Text style={styles.email}>{data.email}</Text>
        </View>
      </View>

      <View style={styles.section2}>
        <Button title="Ma sandbox" onPress={() => router.push("/(sandbox)/playground")} color="black" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    backgroundColor: "#fff",
    height: '100%',
    padding: 16,
  },
  section1: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  name: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 24,
    fontWeight: 'bold',
  },
  email: {
    fontFamily: 'Montserrat_400Regular',
    fontSize: 18,
    marginTop: 2,
  },

  section2: {
    marginTop: 4,
  },
});
