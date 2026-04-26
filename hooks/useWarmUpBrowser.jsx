import { useEffect } from 'react';
import * as WebBrowser from 'expo-web-browser';
import { Platform } from 'react-native';

export default function useWarmUpBrowser() {

  useEffect(() => {

    let isMounted = true;

    const warmUp = async () => {
      try {
        if (Platform.OS !== 'web') {
          await WebBrowser.warmUpAsync();
        }
      } catch (e) {
        console.log("Warmup error:", e);
      }
    };

    const coolDown = async () => {
      try {
        if (Platform.OS !== 'web') {
          await WebBrowser.coolDownAsync();
        }
      } catch (e) {
        console.log("Cooldown error:", e);
      }
    };

    warmUp();

    return () => {
      if (isMounted) {
        coolDown();
      }
      isMounted = false;
    };

  }, []);
}