import { spacing } from "@mythings/design-tokens";
import { AppText, DemoLabel } from "@mythings/ui-mobile";
import { StyleSheet, View } from "react-native";

export function PageHeading({
  description,
  title,
}: {
  readonly description: string;
  readonly title: string;
}) {
  return (
    <View style={styles.container}>
      <DemoLabel />
      <View style={styles.copy}>
        <AppText variant="h1">{title}</AppText>
        <AppText tone="secondary" variant="small">
          {description}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[4],
  },
  copy: {
    gap: spacing[2],
  },
});
