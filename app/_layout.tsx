import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name='(auth)/login' options={{ headerShown: false }} />
        <Stack.Screen name='(auth)/signup' options={{ headerShown: false }} />
        <Stack.Screen name="(employee)" options={{ headerShown: false }} />
        <Stack.Screen name="(manager)" options={{ headerShown: false }} />
        <Stack.Screen name='notifications' options={{ title: 'Notifications',headerShown: false }} />
        <Stack.Screen name='EmployeeProfile/[id]' options={{ title: 'Employee Profile',headerShown:false}} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
