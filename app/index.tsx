import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Button, Text, View } from 'react-native';

import { sorts } from '../sorts';

const OPENINGS = 50;

/** Opens the same screen again and again, and shows how often Expo Router sorted the routes meanwhile. */
export default function Index() {
  const router = useRouter();
  const [left, setLeft] = useState(0);
  const [shown, setShown] = useState('');

  useFocusEffect(
    useCallback(() => {
      if (left === 0) return undefined;
      const timer = setTimeout(() => {
        setLeft(left - 1);
        router.push('/screen-0');
      }, 100);
      return () => clearTimeout(timer);
    }, [router, left])
  );
  const show = () => {
    const total = sorts.times.reduce((sum, ms) => sum + ms, 0);
    setShown(`${sorts.times.length} sorts of all routes\n${total.toFixed(0)} ms in total`);
  };

  return (
    <View style={{ flex: 1, gap: 16, justifyContent: 'center', padding: 24 }}>
      <Button
        title={`Open a screen ${OPENINGS} times`}
        onPress={() => {
          sorts.times = [];
          setShown('');
          setLeft(OPENINGS);
        }}
      />
      <Button title="Show the sorts" onPress={show} />
      <Text style={{ fontSize: 18, textAlign: 'center' }}>{shown}</Text>
    </View>
  );
}
