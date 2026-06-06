import { Platform } from 'react-native';

export const isSkiaAvailable = Platform.OS !== 'web';
