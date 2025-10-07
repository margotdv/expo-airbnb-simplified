import { Text, View } from "react-native";
import { useTaskStore } from "../store/useTaskList";

export default function TaskList() {
  const tasks = useTaskStore((s) => s.tasks);

  return (
    <View style={{ marginTop: 4, gap: 2, }}>
      {tasks.map((task) => (
        <Text key={task.split("#")[1]} style={{ fontSize: 16 }}>• {task}</Text>
      ))}
    </View>
  )
}