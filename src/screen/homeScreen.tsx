import React from 'react';
import { StyleSheet, View, Dimensions, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native';
import BeautifulSearchInput from '../components/searchbar';
import { useAPIContext } from '../context/apiContext';
import Carousel from '../components/carosel';
import { debounce } from '../utils/helper';
import LiquidGlassCard from '../components/glassedCard';

const { width } = Dimensions.get('window');
const HomeScreen = () => {
  const { getWeather, weatherReport, loading, currentData, handleCurrentData } =
    useAPIContext();
  const { location } = weatherReport || {};

  const searchWeather = debounce((query: string) => {
    if (!query.length) {
      getWeather(`ludhiana`);
      return;
    }

    getWeather(`${query}`);
  }, 1000);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <BeautifulSearchInput onSearch={searchWeather} loading={loading} refresh={() => getWeather('ludhiana')} />

      <View style={styles.glassCard}>
        <LiquidGlassCard
          title={location?.name}
          subtitle={currentData?.day?.condition?.text}
          value={currentData?.day?.avgtemp_c}
          metric="°C"
          path={currentData?.day?.condition?.icon}
          loading={loading}
        />
      </View>

      <Carousel
        data={weatherReport?.forecast?.forecastday}
        handleCurrentData={handleCurrentData}
      />
    </SafeAreaView>
  );
};

export default HomeScreen;
const styles = StyleSheet.create({
  glassCard: {
    width: width * 0.95,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    backgroundColor: 'transparent',
    alignItems: 'center',
    position: 'absolute',
    zIndex: 5,
    top: 210,
    alignSelf: 'center',
  },
  searchBarContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
