import { FlatList, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Card from "../../../components/Card";

const listings = [
  {
    id: 1,
    title: "Appartement cosy",
    city: "Paris",
    price: 120,
    image: "https://picsum.photos/400/200?random=1",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam mollis justo ac erat rhoncus, sit amet lacinia ante vehicula. Quisque augue tellus, egestas congue nibh tempor, interdum placerat ipsum. Nullam gravida vestibulum urna, aliquet porta est aliquet et. Aliquam facilisis tellus ut nisi ullamcorper, in eleifend sapien fermentum",
  },
  {
    id: 2,
    title: "Studio moderne",
    city: "Lyon",
    price: 90,
    image: "https://picsum.photos/400/200?random=2",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam mollis justo ac erat rhoncus, sit amet lacinia ante vehicula. Quisque augue tellus, egestas congue nibh tempor, interdum placerat ipsum. Nullam gravida vestibulum urna, aliquet porta est aliquet et. Aliquam facilisis tellus ut nisi ullamcorper, in eleifend sapien fermentum. Aenean in erat luctus dolor ullamcorper blandit. Sed ullamcorper finibus pulvinar. In hac habitasse platea dictumst. Maecenas rhoncus elit non enim malesuada viverra. In semper cursus ex, et tristique sapien rutrum sit amet. Mauris id ipsum nisl. Nunc imperdiet urna eu dolor varius semper. Nam ultricies est at magna lobortis, in aliquam magna elementum.",
  },
  {
    id: 3,
    title: "Loft lumineux",
    city: "Marseille",
    price: 150,
    image: "https://picsum.photos/400/200?random=3",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam mollis justo ac erat rhoncus, sit amet lacinia ante vehicula. Quisque augue tellus, egestas congue nibh tempor, interdum placerat ipsum. Nullam gravida vestibulum urna, aliquet porta est aliquet et. Aliquam facilisis tellus ut nisi ullamcorper, in eleifend sapien fermentum. Aenean in erat luctus dolor ullamcorper blandit. Sed ullamcorper finibus pulvinar. In hac habitasse platea dictumst. Maecenas rhoncus elit non enim malesuada viverra. In semper cursus ex, et tristique sapien rutrum sit amet. Mauris id ipsum nisl.",
  },
  {
    id: 4,
    title: "Chambre avec vue",
    city: "Nice",
    price: 110,
    image: "https://picsum.photos/400/200?random=4",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam mollis justo ac erat rhoncus, sit amet lacinia ante vehicula. Quisque augue tellus, egestas congue nibh tempor, interdum placerat ipsum. Nullam gravida vestibulum urna, aliquet porta est aliquet et. Aliquam facilisis tellus ut nisi ullamcorper, in eleifend sapien fermentum",
  },
];

export default function Explorer() {

  return (
    <SafeAreaView style={styles.container} edges={["left", "right"]}>
      <FlatList
        data={listings}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <Card item={item} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
});
