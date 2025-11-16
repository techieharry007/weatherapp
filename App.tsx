import React from 'react';
import {StyleSheet, View } from 'react-native';
import { APIContextProvider } from './src/context/apiContext';
import HomeScreen from './src/screen/homeScreen';

function App() {

  return (
    <APIContextProvider>
      <View style={styles.container}>
        <HomeScreen/>
      </View>
    </APIContextProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
