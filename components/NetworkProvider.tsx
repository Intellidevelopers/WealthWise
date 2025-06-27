// components/NetworkProvider.tsx
import React, { useEffect, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';
import { View, ActivityIndicator } from 'react-native';
import NetworkConnectivity from '../screens/NetworkConnectivity';

import { ReactNode } from 'react';

interface NetworkProviderProps {
  children: ReactNode;
}

const NetworkProvider = ({ children }: NetworkProviderProps) => {
  const [isConnected, setIsConnected] = useState<boolean | null>(null);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsConnected(state.isConnected);
    });

    return () => unsubscribe();
  }, []);

  if (isConnected === null) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!isConnected) {
    return <NetworkConnectivity />;
  }

  return <>{children}</>;
};

export default NetworkProvider;
