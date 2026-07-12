import { colors, radii } from "@mythings/design-tokens";
import { Tabs } from "expo-router";
import Activity from "lucide-react-native/icons/activity";
import Archive from "lucide-react-native/icons/archive";
import House from "lucide-react-native/icons/house";
import Plus from "lucide-react-native/icons/plus";
import UserRound from "lucide-react-native/icons/user-round";
import { useEffect, useRef } from "react";
import { Animated, Platform, StyleSheet, View, type ColorValue } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useReducedMotion } from "../../src/hooks/use-reduced-motion";

function TabIcon({
  Icon,
  color,
  emphasized = false,
  focused,
}: {
  readonly Icon: typeof Activity;
  readonly color: ColorValue;
  readonly emphasized?: boolean;
  readonly focused: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const focusProgress = useRef(new Animated.Value(focused ? 1 : 0)).current;
  const iconColor = emphasized
    ? focused
      ? colors.surface
      : colors.brandPrimary
    : focused
      ? colors.brandPrimary
      : typeof color === "string"
        ? color
        : colors.textSecondary;

  useEffect(() => {
    focusProgress.stopAnimation();
    if (reduceMotion) {
      focusProgress.setValue(focused ? 1 : 0);
      return;
    }

    const animation = Animated.spring(focusProgress, {
      damping: 18,
      mass: 0.55,
      stiffness: 220,
      toValue: focused ? 1 : 0,
      useNativeDriver: Platform.OS !== "web",
    });
    animation.start();

    return () => animation.stop();
  }, [focusProgress, focused, reduceMotion]);

  return (
    <Animated.View
      style={[
        styles.iconMotion,
        {
          transform: [
            {
              scale: focusProgress.interpolate({
                inputRange: [0, 1],
                outputRange: [0.96, 1],
              }),
            },
            {
              translateY: focusProgress.interpolate({
                inputRange: [0, 1],
                outputRange: [0, -1],
              }),
            },
          ],
        },
      ]}
    >
      <View
        style={[
          styles.iconContainer,
          emphasized ? styles.actionIconContainer : undefined,
          emphasized && focused ? styles.actionIconFocused : undefined,
          !emphasized && focused ? styles.iconContainerFocused : undefined,
        ]}
      >
        <Icon
          color={iconColor}
          size={emphasized ? 22 : 21}
          strokeWidth={focused ? 2.35 : 2}
        />
      </View>
      {focused && !emphasized ? <View style={styles.activeDot} /> : null}
    </Animated.View>
  );
}

function TabLabel({
  children,
  color,
  focused,
}: {
  readonly children: string;
  readonly color: ColorValue;
  readonly focused: boolean;
}) {
  return (
    <Animated.Text
      adjustsFontSizeToFit
      allowFontScaling
      maxFontSizeMultiplier={1.6}
      minimumFontScale={0.82}
      numberOfLines={1}
      style={[
        styles.label,
        {
          color,
          fontFamily: focused ? "Manrope_600SemiBold" : "Manrope_500Medium",
        },
      ]}
    >
      {children}
    </Animated.Text>
  );
}

export default function TabsLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      initialRouteName="home"
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: colors.canvas },
        tabBarActiveTintColor: colors.brandPrimary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarHideOnKeyboard: true,
        tabBarIconStyle: styles.tabBarIcon,
        tabBarItemStyle: styles.tabBarItem,
        tabBarLabel: ({ children, color, focused }) => (
          <TabLabel color={color} focused={focused}>
            {children}
          </TabLabel>
        ),
        tabBarStyle: [
          styles.tabBar,
          {
            height: 76 + insets.bottom,
            paddingBottom: Math.max(insets.bottom, 7),
          },
        ],
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          tabBarAccessibilityLabel: "Inicio",
          tabBarIcon: ({ color, focused }) => (
            <TabIcon Icon={House} color={color} focused={focused} />
          ),
          title: "Inicio",
        }}
      />
      <Tabs.Screen
        name="vault"
        options={{
          tabBarAccessibilityLabel: "Bóveda",
          tabBarIcon: ({ color, focused }) => (
            <TabIcon Icon={Archive} color={color} focused={focused} />
          ),
          title: "Bóveda",
        }}
      />
      <Tabs.Screen
        name="add"
        options={{
          tabBarAccessibilityLabel: "Añadir objeto",
          tabBarIcon: ({ color, focused }) => (
            <TabIcon Icon={Plus} color={color} emphasized focused={focused} />
          ),
          title: "Añadir",
        }}
      />
      <Tabs.Screen
        name="activity"
        options={{
          tabBarAccessibilityLabel: "Actividad",
          tabBarIcon: ({ color, focused }) => (
            <TabIcon Icon={Activity} color={color} focused={focused} />
          ),
          title: "Actividad",
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarAccessibilityLabel: "Perfil",
          tabBarIcon: ({ color, focused }) => (
            <TabIcon Icon={UserRound} color={color} focused={focused} />
          ),
          title: "Perfil",
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.surface,
    borderTopColor: colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 7,
    ...(Platform.OS === "web"
      ? { boxShadow: "0 -3px 10px rgb(16 24 40 / 7%)" }
      : {
          elevation: 12,
          shadowColor: colors.ink,
          shadowOffset: { width: 0, height: -3 },
          shadowOpacity: 0.07,
          shadowRadius: 10,
        }),
  },
  tabBarItem: {
    paddingHorizontal: 1,
  },
  tabBarIcon: {
    height: 35,
    width: 52,
  },
  iconMotion: {
    alignItems: "center",
    height: 36,
    justifyContent: "center",
    width: 52,
  },
  iconContainer: {
    alignItems: "center",
    borderRadius: radii.pill,
    height: 31,
    justifyContent: "center",
    width: 44,
  },
  iconContainerFocused: {
    backgroundColor: colors.brandSoft,
  },
  actionIconContainer: {
    backgroundColor: colors.brandSoft,
    borderColor: "#B2CCFF",
    borderWidth: StyleSheet.hairlineWidth,
    height: 34,
    width: 42,
  },
  actionIconFocused: {
    backgroundColor: colors.brandPrimary,
    borderColor: colors.brandPrimary,
  },
  activeDot: {
    backgroundColor: colors.brandPrimary,
    borderRadius: radii.pill,
    bottom: -1,
    height: 3,
    position: "absolute",
    width: 3,
  },
  label: {
    fontSize: 10,
    lineHeight: 13,
    textAlign: "center",
  },
});
