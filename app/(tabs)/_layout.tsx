import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { palette } from '@/theme';

const icons: Record<string, keyof typeof Ionicons.glyphMap> = { index: 'today-outline', growth: 'leaf-outline', insights: 'analytics-outline', library: 'library-outline', profile: 'person-outline' };
export default function TabsLayout() { return <Tabs screenOptions={({ route }) => ({ headerShown: false, tabBarActiveTintColor: palette.copper, tabBarInactiveTintColor: palette.muted, tabBarStyle: { backgroundColor: palette.card, borderTopColor: palette.line, height: 66, paddingBottom: 8 }, tabBarIcon: ({ color, size }) => <Ionicons name={icons[route.name]} color={color} size={size} /> })}><Tabs.Screen name="index" options={{ title: 'Bugün' }} /><Tabs.Screen name="growth" options={{ title: 'Gelişim' }} /><Tabs.Screen name="insights" options={{ title: 'İçgörüler' }} /><Tabs.Screen name="library" options={{ title: 'Kütüphane' }} /><Tabs.Screen name="profile" options={{ title: 'Profil' }} /></Tabs>; }

