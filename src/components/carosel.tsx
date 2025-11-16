import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import { getShortDayName } from '../utils/helper';
const { width, height } = Dimensions.get('window');
const ImageSize = 60;
const Carousel = ({ data,handleCurrentData }: { data: Record<string, any>[], handleCurrentData: (params: Record<string, any>) => void }) => {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const topRef = React.useRef(null);
  const bottomRef = React.useRef(null);

  const hanldeActiveIndex = (index:number) => {
    setActiveIndex(index);
    handleCurrentData(data[index]);
    topRef?.current?.scrollToOffset({
      offset: index * width,
      animated: true,
    });
    bottomRef?.current?.scrollToOffset({
      offset: index * (ImageSize + 10) - width / 2 + ImageSize / 2,
      animated: true,
    });
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <FlatList
        data={data ?? []}
        ref={topRef}
        onMomentumScrollEnd={e => {
          hanldeActiveIndex(
            Math.floor(e.nativeEvent.contentOffset.x / (width - 5)),
          );
        }}
        horizontal
        pagingEnabled
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item}) => {
          const { condition } = item?.day ?? {};
          return (
            <View style={{ width: width, height: height }}>
              <Image
                source={{ uri: `http:${condition?.icon}` }}
                style={[StyleSheet.absoluteFillObject]}
                resizeMode="contain"
              />
            </View>
          );
        }}
      />
      <FlatList
        ref={bottomRef}
        data={data ?? []}
        horizontal
        contentContainerStyle={{ paddingHorizontal: 5 }}
        style={styles.carouselContainer}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => {
          const { condition, mintemp_c, maxtemp_c } = item.day;
          return (
            <TouchableOpacity onPress={() => hanldeActiveIndex(index)}
            style={{
              borderColor: index === activeIndex ? 'black' : 'transparent',
              borderWidth: 2,
              backgroundColor:'rgba(216, 215, 215, 0.4)',padding:8,borderRadius:12,marginHorizontal:5}}
            >
              <Text style={styles.dayText}>
                {getShortDayName(new Date(item.date))}
              </Text>
              <Image
                source={{ uri: `http:${condition?.icon}` }}
                style={[styles.img]}
                resizeMode="contain"
              />

              <Text style={styles.temp}>
                {`${maxtemp_c} \u00B0C`} {`${mintemp_c} \u00B0C`}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

export default Carousel;
const styles = StyleSheet.create({
  dayText: {
    textAlign: 'center',
    marginBottom: 5,
    fontSize: 16,
    fontWeight: '600',
  },
  temp: {
    textAlign: 'center',
    marginTop: 5,
    fontSize: 9,
    fontWeight: '300',
  },
  img: {
    width: ImageSize,
    height: ImageSize,
    borderRadius: 12,
    borderWidth: 0.5,
  },
  carouselContainer: {
    position: 'absolute',
    bottom: 20,
  },
});
