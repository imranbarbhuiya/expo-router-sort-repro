import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Text } from 'react-native';

/** Every screen in `app` except the first one: it closes itself. */
export default function Opened() {
  const router = useRouter();
  useEffect(() => {
    const timer = setTimeout(() => router.back(), 100);
    return () => clearTimeout(timer);
  }, [router]);

  return <Text>Opened</Text>;
}
