import { colors, radii } from "@mythings/design-tokens";
import { Tabs } from "expo-router";
import { Activity, CirclePlus, House, PackageOpen, UserRound } from "lucide-react-native";
import { View, type ColorValue } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const tabIcon = (
  Icon: typeof House,
  color: ColorValue,
  focused: boolean,
  emphasized = false,
) => {
  const iconColor = focused
    ? colors.brandPrimary
    : typeof color === "string"
      ? color
      : colors.textSecondary;

  return (
    <View
      style={{
        alignItems: "center",
        backgroundColor: focused
          ? colors.brandSoft
          : emphasized
            ? "#F2F4F7"
            : "transparent",
        borderRadius: radii.control,
        height: 34,
        justifyContent: "center",
        width: emphasized ? 44 : 40,
      }}
    >
      <Icon color={iconColor} size={emphasized ? 24 : 22} strokeWidth={2} />
    </View>
  );
};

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
        tabBarLabelStyle: {
          fontFamily: "Manrope_500Medium",
          fontSize: 11,
          lineHeight: 14,
        },
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: 66 + insets.bottom,
          paddingBottom: Math.max(insets.bottom, 6),
          paddingTop: 6,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          tabBarAccessibilityLabel: "Inicio",
          tabBarIcon: ({ color, focused }) => tabIcon(House, color, focused),
          title: "Inicio",
        }}
      />
      <Tabs.Screen
        name="vault"
        options={{
          tabBarAccessibilityLabel: "Bóveda",
          tabBarIcon: ({ color, focused }) => tabIcon(PackageOpen, color, focused),
          title: "Bóveda",
        }}
      />
      <Tabs.Screen
        name="add"
        options={{
          tabBarAccessibilityLabel: "Añadir objeto",
          tabBarIcon: ({ color, focused }) => tabIcon(CirclePlus, color, focused, true),
          title: "Añadir",
        }}
      />
      <Tabs.Screen
        name="activity"
        options={{
          tabBarAccessibilityLabel: "Actividad",
          tabBarIcon: ({ color, focused }) => tabIcon(Activity, color, focused),
          title: "Actividad",
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarAccessibilityLabel: "Perfil",
          tabBarIcon: ({ color, focused }) => tabIcon(UserRound, color, focused),
          title: "Perfil",
        }}
      />
    </Tabs>
  );
}
