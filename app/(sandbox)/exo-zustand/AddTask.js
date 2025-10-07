import { Button, View } from "react-native";
import { useTaskStore } from "../store/useTaskList";

export default function AddTask() {
  const addTask = useTaskStore((s) => s.addTask);
  const totalNbTasks = useTaskStore((s) => s.totalNbTasks);

  return (
    <View style={{ marginTop: 8 }}>
      <Button 
        color="black" 
        title="Ajouter une tâche" 
        onPress={() => addTask(`Tâche #${totalNbTasks + 1}`)} 
      />
    </View>
  )
}