import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
  Platform,
  Image,
  ActivityIndicator,
  ViewStyle,
  StyleProp
} from "react-native";
import { BlurView } from "@react-native-community/blur";
import Svg, { Path, Defs, LinearGradient, Stop } from "react-native-svg";

interface LiquidGlassCardProps {
  title: string;
  subtitle?: string;
  value?: string | number;
  metric?: string;
  style?: StyleProp<ViewStyle>;
  path?: string;       // image or icon path
  loading?: boolean;   // for shimmer / skeleton state
}
export default function LiquidGlassCard({
  title,
  subtitle,
  value,
  metric,
  style,
  path,
  loading,
}: LiquidGlassCardProps) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(anim, {
          toValue: 1,
          duration: 3800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(anim, {
          toValue: 0,
          duration: 3800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [anim]);

  // subtle transform values for blob (scale + translate)
  const scale = anim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.14] });
  const translateX = anim.interpolate({ inputRange: [0, 1], outputRange: [0, -18] });
  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [0, 12] });
  const blobStyle = {
    transform: [{ scale }, { translateX }, { translateY }],
  };

  const CardInner = (
    <View style={[styles.card, style]}>
      {/* Animated Liquid Blob (behind content) */}
      <Animated.View style={[styles.blobWrap, blobStyle]} pointerEvents="none">
        <Svg width={260} height={260} viewBox="0 0 600 600">
          <Defs>
            <LinearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
              <Stop offset="0" stopColor="#8b5cf6" stopOpacity="0.5" />
              <Stop offset="1" stopColor="#3ee7b6" stopOpacity="0.45" />
            </LinearGradient>
          </Defs>

          <Path
            fill="url(#lg)"
            opacity={0.36}
            d="M421,308Q412,366,367.5,411Q323,456,260.5,461.5Q198,467,147.5,427.5Q97,388,78,329Q59,270,89.5,217Q120,164,164,126.5Q208,89,270,94.5Q332,100,377,134Q422,168,426.5,229Q431,290,421,308Z"
          />
        </Svg>
      </Animated.View>

      {/* Glass surface using BlurView + translucent background */}
      <BlurView
        style={styles.glass}
        blurType={Platform.OS === "ios" ? "light" : "dark"} // Android will fall back to reducedTransparencyFallbackColor
        blurAmount={18}
        reducedTransparencyFallbackColor="rgba(30,30,30,0.4)"
      >
        <View style={{position:'absolute',left:10,top:10,zIndex:2}}>
            <Image
            source={{uri:`https:${path}`}}
            style={{width:60,height:50}}
            resizeMode="contain"
        />
        </View>
        
        {loading?<ActivityIndicator size="large" color="#ffffff" />:<View style={styles.content}>
          <View style={styles.left}>
            <Text style={styles.title}>{title}</Text>
            {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
          </View>

          <View style={styles.right}>
            {value !== undefined ? (
              <View style={styles.valueWrap}>
                <Text style={styles.valueText}>{value}</Text>
                {metric ? <Text style={styles.metricText}>{metric}</Text> : null}
              </View>
            ) : null}
          </View>
        </View>}
      </BlurView>
    </View>
  );
  return CardInner;
}

const styles = StyleSheet.create({
  card: {
    // maxWidth: 760,
    minWidth:'90%',
    height: 280,
    width: '100%',
    borderRadius: 18,
    marginVertical: 12,
    overflow: "hidden",
    // outer soft shadow
    shadowColor: "#565252ff",
    shadowOpacity: 0.6,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 12,
    backgroundColor: "transparent",
  },

  blobWrap: {
    position: "absolute",
    right: -40,
    top: -30,
    width: 260,
    height: 260,
    opacity: 0.95,
    zIndex: 0,
  },

  glass: {
    flex: 1,
    padding: 18,
    backgroundColor: "rgba(2, 1, 1, 0.04)", // fallback behind blur
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
    justifyContent: "center",
  },

  content: {
    flexDirection: "row",
    alignItems: "center",
    zIndex: 2,
  },

  left: {
    flex: 1,
    paddingRight: 12,
  },

  title: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 4,
  },

  subtitle: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 4,
  },

  right: {
    minWidth: 80,
    alignItems: "flex-end",
  },

  valueWrap: {
    flexDirection: "row",
    alignItems: "flex-end",
  },

  valueText: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "800",
    marginRight: 6,
  },

  metricText: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 14,
    marginBottom: 3,
    fontWeight: "600",
  },
});
