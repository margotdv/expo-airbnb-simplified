import { Button, View } from "react-native";
import { useTaskStore } from "../store/useTaskList";

export default function DeleteTasks() {
  const deleteTasks = useTaskStore((s) => s.deleteTasks);

  return (
    <View style={{ marginTop: 2 }}>
      <Button 
        color="red" 
        title="Supprimer les tâches" 
        onPress={() => deleteTasks()} 
      />
    </View>
  )
}