import stepIcon from '@/assets/images/icons/step-icon.png';
import { useMerriweatherFont } from '@/hooks/useFonts';
import * as Pedometer from 'expo-sensors/build/Pedometer';
import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { Card, Text, Title } from 'react-native-paper';

const Steps = () => {
  const [steps, setSteps] = useState(0);
  const { fontsLoaded } = useMerriweatherFont();

  useEffect(() => {
    const end = new Date();
    const start = new Date();
    start.setHours(0, 0, 0, 0); // Today's midnight

    Pedometer.getStepCountAsync(start, end).then(
      result => setSteps(result.steps),
      () => setSteps(0)
    );
  }, []);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <Card style={styles.card}>
      <Card.Content style={styles.content}>
        <View style={styles.row}>
          <Image
            source={stepIcon}
          />
          <View style={styles.textContainer}>
            <Title style={styles.title}>Today&apos;s Steps</Title>
            <Text style={styles.steps}>{steps}</Text>
          </View>
        </View>
      </Card.Content>
    </Card>
  )
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: 16,
    padding: 16,
    backgroundColor: '#ffffff',
  },
  content: {
    paddingVertical: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    backgroundColor: '#4CAF50',
  },
  textContainer: {
    marginLeft: 20,
  },
  title: {
    fontFamily: 'Merriweather',
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  steps: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  info: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
  },
});

export default Steps