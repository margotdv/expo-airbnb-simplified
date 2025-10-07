import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import AddTask from "./AddTask";
import DeleteTasks from "./DeleteTasks";
import TaskList from "./TaskList";

export default function ExoZustand() {
  const router = useRouter();

  return (
    <View style={{padding: 20, gap: 8}}>
      <Pressable onPress={() => router.back()} style={styles.goBackBtn}>
        <Ionicons name="arrow-back" size={24} color="#000" />
      </Pressable>
      <Text style={{ fontSize: 24, marginBottom: 4 }}>{`Exo 4 - Zustand`}</Text>
      <AddTask />
      <DeleteTasks />
      <TaskList />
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