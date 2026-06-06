import { StatusBar } from 'expo-status-bar';
import { Platform } from 'react-native';
import { View } from '@/components/ui/view';
import { Text } from '@/components/ui/text';

export default function ModalScreen() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text variant="heading">Modal</Text>
      <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />
    </View>
  );
}
