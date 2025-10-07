import { useRouter } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function Card({ item }) {
  const router = useRouter();

  const handlePress = () => {
    router.push({
      pathname: "/(explorer)/details",
      params: { 
        id: item.id,
        title: item.title,
        city: item.city,
        price: item.price,
        image: item.image,
        description: item.description,
      }
    })
  }

  return (
    <View>
      <Pressable style={styles.card} onPress={handlePress}>
        <Image source={{ uri: item.image }} style={styles.image} />
        <View>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.city}>{item.city}</Text>
          <Text style={styles.price}>{item.price} €</Text>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    gap: 18,
    marginBottom: 15,
    marginHorizontal: 4,
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
    overflow: "hidden",
    padding: 10,
    shadowColor: "#000",
    // Ombre pour iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    // Ombre pour Android
    elevation: 3,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    fontFamily: "Montserrat_400Regular"
  },
  city: {
    fontSize: 16,
    color: "gray",
    marginTop: 4,
    marginBottom: 8,
    fontFamily: "Montserrat_400Regular"
  },
  price: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FF5A5F",
    fontFamily: "Montserrat_400Regular"
  },
});
