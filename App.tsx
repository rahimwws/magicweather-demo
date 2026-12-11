import React, {useEffect, useState} from 'react';
import {StatusBar, Text} from 'react-native';

import Purchases from 'react-native-purchases';
import {PostHogProvider} from 'posthog-react-native';
import {API_KEY, POSTHOG_API_KEY, POSTHOG_HOST} from './src/constants';
import Navigation from './src/navigation/Navigation';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import { ShotikAnalytics } from '@shotik/react-native/analytics';
import { ShotikSwitch } from '@shotik/react-native';

ShotikAnalytics.init({ appKey: 'spk_XzdlYKhu9tX26lOk6Gx01u3uSwu6ozOf', serverUrl: 'https://77-42-11-141.sslip.io' });
ShotikSwitch.configure({ appKey: 'spk_XzdlYKhu9tX26lOk6Gx01u3uSwu6ozOf', serverUrl: 'https://77-42-11-141.sslip.io' });

function App(): React.JSX.Element {
  const [isReady, setIsReady] = useState(false);
  useEffect(() => {
    /* Enable debug logs before calling `setup`. */
    Purchases.setLogLevel(Purchases.LOG_LEVEL.DEBUG);

    /*
      Initialize the RevenueCat Purchases SDK.

      - appUserID is null, so an anonymous ID will be generated automatically by the Purchases SDK. Read more about Identifying Users here: https://docs.revenuecat.com/docs/user-ids

      - useAmazon is false, so it will use the Play Store in Android and App Store in iOS by default.
      */
    if (API_KEY) {
      Purchases.configure({apiKey: API_KEY, appUserID: null, useAmazon: false});
      setIsReady(true);
    } else {
      console.error('API_KEY is not set');
    }
  }, []);

  return (
    <PostHogProvider apiKey={POSTHOG_API_KEY} options={{host: POSTHOG_HOST}} autocapture={{captureScreens: true, captureTouches: true}}>
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" />
      {isReady ? <Navigation /> : <Text>Loading...</Text>}
    </SafeAreaProvider>
    </PostHogProvider>
  );
}

export default App;
