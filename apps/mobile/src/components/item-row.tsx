import { colors, spacing, typography } from "@mythings/design-tokens";
import { formatMoney, type Item } from "@mythings/domain";
import { AppText } from "@mythings/ui-mobile";
import ChevronRight from "lucide-react-native/icons/chevron-right";
import { memo } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { statusLabels } from "../lib/mobile-view-model";
import { ItemGlyph } from "./item-glyph";

export const ItemRow = memo(function ItemRow({
  item,
  onPress,
}: {
  readonly item: Item;
  readonly onPress: (itemId: string) => void;
}) {
  const subtitle = [item.brand, item.model]
    .filter((part): part is string => part !== undefined)
    .join(" · ");

  return (
    <Pressable
      accessibilityHint="Abre la ficha privada del objeto"
      accessibilityLabel={`${item.name}, ${formatMoney(item.currentValueMinor, item.currency)}`}
      accessibilityRole="button"
      onPress={() => onPress(item.id)}
      style={({ pressed }) => [styles.row, pressed ? styles.pressed : undefined]}
    >
      <ItemGlyph category={item.category} />
      <View style={styles.copy}>
        <AppText numberOfLines={1} variant="bodyMedium">
          {item.name}
        </AppText>
        <AppText numberOfLines={1} tone="secondary" variant="caption">
          {subtitle.length > 0 ? subtitle : item.category} · {statusLabels[item.status]}
        </AppText>
      </View>
      <View style={styles.trailing}>
        <AppText style={styles.money} variant="small">
          {formatMoney(item.currentValueMinor, item.currency)}
        </AppText>
        <ChevronRight color={colors.textSecondary} size={18} strokeWidth={2} />
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  row: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing[3],
    minHeight: 76,
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
  },
  pressed: {
    backgroundColor: colors.brandSoft,
  },
  copy: {
    flex: 1,
    gap: spacing[1],
    minWidth: 0,
  },
  trailing: {
    alignItems: "center",
    flexDirection: "row",
    flexShrink: 0,
    gap: spacing[1],
  },
  money: {
    fontFamily: "Manrope_600SemiBold",
    fontVariant: typography.numericFontVariant,
  },
});
