
import { Stack } from 'expo-router';

const RootLayout = () => {
  return (
    <Stack screenOptions={{headerShown: false}}>
      <Stack.Screen name="[id]" options={{ title: "Chat" }} />
    </Stack>
  );
}

export default RootLayout;