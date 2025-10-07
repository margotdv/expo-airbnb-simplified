import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

const ItemDetails = () => {
  const { image, title, city, description, price } = useLocalSearchParams();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.back()} style={styles.goBackBtn}>
        <Ionicons name="arrow-back" size={24} color="#000" />
      </Pressable>

      <Image source={{ uri: image }} style={styles.image} />

      <View style={styles.textContainer}>
        <View>
          <Text style={styles.title}>{title}</Text>
          <View style={styles.city}>
            <Ionicons name="location" size={32} color="gray" />
            <Text style={styles.cityName}>{city}</Text>
          </View>
          <Text style={styles.description}>{description}</Text>
        </View>

        <View>
          <View style={styles.priceSection}>
            <Text style={styles.priceAmount}>{price} €</Text>
            <Text style={styles.perNight}>/ nuit</Text>
          </View>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    height: '100%',
  },
  
  goBackBtn: {
    margin: 7,
    padding: 1,
    width: 'fit-content',
  },
  image: {
    width: '100%',
    height: 200
  },

  textContainer: {
    padding: 16,
    height: '100%',
    justifyContent: 'space-between',
    paddingBottom: 310,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
    fontFamily: 'Montserrat_400Regular',
  },
  city: {
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center',
  },
  cityName: {
    fontSize: 24,
    color: "gray",
    fontFamily: 'Montserrat_400Regular',
  },
  description: {
    fontSize: 16,
    marginTop: 8,
    fontFamily: 'Montserrat_400Regular',
  },
  priceSection: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  priceAmount: {
    color: "#FF5A5F",
    fontSize: 32,
    fontWeight: 'bold',
    fontFamily: 'Montserrat_400Regular',
  },
  perNight: {
    color: "#FF5A5F",
    fontSize: 24,
    fontFamily: 'Montserrat_400Regular',
  }
});

export default ItemDetails;