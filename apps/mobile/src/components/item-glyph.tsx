import Camera from "lucide-react-native/icons/camera";
import House from "lucide-react-native/icons/house";
import Laptop from "lucide-react-native/icons/laptop";
import { View } from "react-native";

import { categoryPalette } from "../lib/mobile-view-model";

import type { ItemCategory } from "@mythings/domain";

export function ItemGlyph({
  category,
  size = 48,
}: {
  readonly category: ItemCategory;
  readonly size?: number;
}) {
  const palette = categoryPalette(category);
  const iconSize = Math.round(size * 0.46);
  const icon =
    category === "Tecnología" ? (
      <Laptop color={palette.foreground} size={iconSize} strokeWidth={2} />
    ) : category === "Hogar" ? (
      <House color={palette.foreground} size={iconSize} strokeWidth={2} />
    ) : (
      <Camera color={palette.foreground} size={iconSize} strokeWidth={2} />
    );

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{
        alignItems: "center",
        backgroundColor: palette.background,
        borderRadius: Math.max(10, Math.round(size * 0.24)),
        height: size,
        justifyContent: "center",
        width: size,
      }}
    >
      {icon}
    </View>
  );
}
