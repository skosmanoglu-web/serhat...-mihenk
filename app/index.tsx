import { Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { useStore } from '@/store';
import { palette } from '@/theme';

export default function Index() {
  const { hydrated, onboarded } = useStore();
  if (!hydrated) return <View style={{ flex: 1, justifyContent: 'center', backgroundColor: palette.paper }}><ActivityIndicator color={palette.copper} /></View>;
  return <Redirect href={onboarded ? '/(tabs)' : '/onboarding'} />;
}

