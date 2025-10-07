import { Stack } from "expo-router";

const ExplorerLayout = () => {

  return (
    <Stack>
      <Stack.Screen name="index" options={{ title:'Index', headerShown:false }} />
      <Stack.Screen name="details" options={{ title:'Détails', headerShown:false }} />
    </Stack>
  )
}

export default ExplorerLayout;