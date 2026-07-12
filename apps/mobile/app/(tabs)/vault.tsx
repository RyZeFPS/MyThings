import { colors, radii, spacing } from "@mythings/design-tokens";
import {
  AppButton,
  AppDivider,
  AppPill,
  AppScreen,
  AppText,
  AppTextField,
  EmptyState,
} from "@mythings/ui-mobile";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  View,
  type ListRenderItem,
} from "react-native";

import { ItemRow } from "../../src/components/item-row";
import { PageHeading } from "../../src/components/page-heading";
import {
  getVaultItems,
  VAULT_SEGMENTS,
  type VaultSegment,
} from "../../src/lib/mobile-view-model";
import { useDemoInventory } from "../../src/state/demo-inventory";

import type { Item } from "@mythings/domain";

const toSegment = (value: unknown): VaultSegment => {
  const normalized = Array.isArray(value) ? value[0] : value;

  if (typeof normalized !== "string") {
    return "all";
  }

  return VAULT_SEGMENTS.some((segment) => segment.id === normalized)
    ? (normalized as VaultSegment)
    : "all";
};

export default function VaultScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    readonly category?: string;
    readonly filter?: string;
  }>();
  const { items } = useDemoInventory();
  const [query, setQuery] = useState("");
  const [segment, setSegment] = useState<VaultSegment>(() =>
    toSegment(params.category ?? params.filter),
  );

  useEffect(() => {
    setSegment(toSegment(params.category ?? params.filter));
  }, [params.category, params.filter]);

  const filteredItems = useMemo(
    () => getVaultItems(items, query, segment),
    [items, query, segment],
  );
  const openItem = useCallback(
    (itemId: string) => {
      router.push({ pathname: "/item/[id]", params: { id: itemId } });
    },
    [router],
  );
  const renderItem = useCallback<ListRenderItem<Item>>(
    ({ item }) => <ItemRow item={item} onPress={openItem} />,
    [openItem],
  );
  const clearFilters = () => {
    setQuery("");
    setSegment("all");
    router.replace("/vault");
  };

  return (
    <AppScreen contentContainerStyle={styles.screen} scroll={false}>
      <PageHeading
        description="Busca, filtra y abre la ficha privada de cada objeto. Nada se publica desde aquí."
        title="Tu bóveda"
      />

      <AppTextField
        autoCapitalize="none"
        autoCorrect={false}
        clearButtonMode="while-editing"
        label="Buscar en tu bóveda"
        onChangeText={setQuery}
        placeholder="Nombre, marca, modelo o etiqueta"
        returnKeyType="search"
        value={query}
      />

      <ScrollView
        accessibilityLabel="Filtros de la bóveda"
        contentContainerStyle={styles.filters}
        horizontal
        keyboardShouldPersistTaps="handled"
        showsHorizontalScrollIndicator={false}
        style={styles.filterScroller}
      >
        {VAULT_SEGMENTS.map((option) => (
          <AppPill
            key={option.id}
            onPress={() => setSegment(option.id)}
            selected={segment === option.id}
          >
            {option.label}
          </AppPill>
        ))}
      </ScrollView>

      <View style={styles.resultHeader}>
        <AppText variant="bodyMedium">
          {filteredItems.length === 1 ? "1 objeto" : `${filteredItems.length} objetos`}
        </AppText>
        {query.length === 0 && segment === "all" ? null : (
          <AppButton onPress={clearFilters} variant="ghost">
            Limpiar
          </AppButton>
        )}
      </View>

      <FlatList
        ItemSeparatorComponent={VaultItemSeparator}
        contentContainerStyle={
          filteredItems.length === 0 ? styles.emptyList : styles.listContent
        }
        data={filteredItems}
        keyExtractor={(item) => item.id}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <EmptyState
            action={
              <AppButton onPress={clearFilters} variant="secondary">
                Quitar filtros
              </AppButton>
            }
            description="Prueba con otro término o vuelve a mostrar todas las categorías."
            title="No hay coincidencias"
          />
        }
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        style={styles.list}
      />
    </AppScreen>
  );
}

function VaultItemSeparator() {
  return <AppDivider inset={76} />;
}

const styles = StyleSheet.create({
  screen: {
    gap: spacing[4],
    paddingBottom: 0,
  },
  filters: {
    alignItems: "center",
    gap: spacing[2],
    paddingRight: spacing[5],
  },
  filterScroller: {
    flexGrow: 0,
    flexShrink: 0,
    maxHeight: 44,
  },
  resultHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    minHeight: 48,
  },
  list: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radii.collection,
    borderWidth: StyleSheet.hairlineWidth,
    flex: 1,
    overflow: "hidden",
  },
  listContent: {
    paddingBottom: spacing[4],
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: "center",
  },
});
