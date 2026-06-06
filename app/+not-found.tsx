import { Link, Stack } from 'expo-router';
import { View } from '@/components/ui/view';
import { Text } from '@/components/ui/text';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 }}>
        <Text variant="title">This screen doesn't exist.</Text>
        <Link href="/" style={{ marginTop: 15, paddingVertical: 15 }}>
          <Text style={{ color: '#2e78b7' }}>Go to home screen!</Text>
        </Link>
      </View>
    </>
  );
}
