import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

export default function CustomSplashScreen() {
  return (
    <View style={styles.container}>
      <Image 
        source={require('../assets/images/strida-logo-no-bg.png')} 
        style={styles.logo}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e6f2ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 200,
    height: 200,
  },
});
