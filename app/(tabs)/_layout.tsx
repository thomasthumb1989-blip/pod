import { Tabs } from 'expo-router';
import { useColor } from '@/hooks/useColor';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  const foreground = useColor('foreground');
  const primary = useColor('primary');
  const background = useColor('background');

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: foreground,
        tabBarInactiveTintColor: primary,
        tabBarStyle: { backgroundColor: background },
        headerShown: true,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="two"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
