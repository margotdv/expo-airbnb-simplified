import { Image, StyleSheet, Text, View } from "react-native";

export default function Header() {
  return (
    <View style={styles.headerContainer}>
      <Image style={styles.logo} source={require('../assets/images/airbnb-logo.png')} placeholder="airbnb logo" />
      <Text style={styles.title}>airbnb</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 15,
    backgroundColor: "#FF5A5F",
  },
  logo: {
    width: 32,
    height: 32,
  },
  title: {
    fontSize: 24,
    color: "white",
    fontFamily: 'AirbnbCereal',
  },
});