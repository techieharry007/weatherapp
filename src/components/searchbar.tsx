import React, { useState, useRef } from 'react';
import {
  TextInput,
  StyleSheet,
  Animated,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

export default function BeautifulSearchInput({
  onSearch,
  loading,
  refresh,
}: {
  onSearch?: (text: string) => void;
  loading?: boolean;
  refresh?: () => void;
}) {
  const [text, setText] = useState('');
  const animated = useRef(new Animated.Value(0)).current;

  const handleFocus = () => {
    Animated.timing(animated, {
      toValue: 1,
      duration: 250,
      useNativeDriver: false,
    }).start();
  };

  const handleBlur = () => {
    if (!text) {
      Animated.timing(animated, {
        toValue: 0,
        duration: 250,
        useNativeDriver: false,
      }).start();
    }
  };

  const borderColor = animated.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(255,255,255,0.15)', '#60a5fa'],
  });

  const shadowOpacity = animated.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.25],
  });

  return (
    <Animated.View
      style={[
        styles.container,
        {
          borderColor,
          shadowOpacity,
        },
      ]}
    >
      <EvilIcons
        name="search"
        size={20}
        color="#282829ff"
        style={{ marginRight: 8 }}
      />

      <TextInput
        placeholder="Search..."
        style={styles.input}
        value={text}
        onChangeText={t => {
          setText(t);
          onSearch && onSearch(t);
        }}
        onFocus={handleFocus}
        onBlur={handleBlur}
        placeholderTextColor="rgba(42, 35, 35, 0.6)"
      />

      {loading ? (
        <ActivityIndicator size="small" color="#60a5fa" />
      ) : (
        <TouchableOpacity style={{}}>
          <FontAwesome
            name="refresh"
            size={20}
            color="black"
            onPress={() => refresh && refresh()}
          />
        </TouchableOpacity>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '90%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    borderWidth: 1,
    borderRadius: 14,
    height: 48,
    backgroundColor: 'rgba(22, 13, 13, 0.08)', // glass effect
    shadowColor: '#60a5fa',
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 12,
    marginVertical: 12,
    position: 'absolute',
    top: 10,
    zIndex: 1,
  },

  input: {
    flex: 1,
    fontSize: 16,
    color: '#323234ff',
  },
});
