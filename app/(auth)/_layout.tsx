import { Stack } from "expo-router";

const Layout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="welcome/index" />
      <Stack.Screen name="sign-up/index" />
      <Stack.Screen name="sign-in/index" />
    </Stack>
  );
};

export default Layout;
