import { Platform, View, type ViewProps } from 'react-native';
import React from 'react';

interface BlurViewProps extends ViewProps {
  intensity?: number;
  tint?: 'light' | 'dark' | 'default';
}

function WebBlurFallback({ style, children, ...rest }: BlurViewProps) {
  return (
    <View style={[{ backgroundColor: 'rgba(255,255,255,0.8)' }, style]} {...rest}>
      {children}
    </View>
  );
}

export function BlurView(props: BlurViewProps) {
  if (Platform.OS === 'web') {
    return <WebBlurFallback {...props} />;
  }
  const ExpoBlur = require('expo-blur').BlurView;
  return <ExpoBlur {...props} />;
}
