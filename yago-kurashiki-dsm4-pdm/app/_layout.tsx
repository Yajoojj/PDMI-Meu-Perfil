/**
 * ==========================================================
 * _LAYOUT.TSX — NAVEGAÇÃO COM EXPO ROUTER
 * ==========================================================
 *
 * Este arquivo define a ESTRUTURA de navegação do app.
 * Cada <Stack.Screen> corresponde a um arquivo na pasta app/.
 *
 * Expo Router usa navegação baseada em arquivos:
 *   app/index.tsx  → rota "/"
 *   app/login.tsx  → rota "/login"
 *   app/hello.tsx  → rota "/hello"
 */
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

export { ErrorBoundary } from "expo-router";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
    ...FontAwesome.font,
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) return null;

  return <RootLayoutNav />;
}

function RootLayoutNav() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen
        name="hello"
        options={{ headerShown: true, title: "Meu Primeiro Componente" }}
      />
      <Stack.Screen
        name="profile"
        options={{
          headerShown: true,
          title: "Perfil",
          headerStyle: { backgroundColor: "#0d1117" },
          headerTintColor: "#c9d1d9",
        }}
      />
    </Stack>
  );
}
