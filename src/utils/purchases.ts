import { Platform } from 'react-native';

export const isPurchasesAvailable = Platform.OS !== 'web';

export async function initPurchases() {
  if (!isPurchasesAvailable) return;
  const { default: Purchases } = await import('react-native-purchases');
  const { Config } = await import('@/src/constants/config');
  const key =
    Platform.OS === 'ios'
      ? Config.revenueCatApiKeyApple
      : Config.revenueCatApiKeyGoogle;
  if (key) {
    Purchases.configure({ apiKey: key });
  }
}
