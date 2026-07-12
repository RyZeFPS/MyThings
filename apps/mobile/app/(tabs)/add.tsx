import { colors, spacing } from "@mythings/design-tokens";
import { conditionLabels } from "../../src/lib/mobile-view-model";
import { createItemSchema } from "@mythings/schemas";
import {
  AppButton,
  AppCard,
  AppPill,
  AppScreen,
  AppSectionHeader,
  AppText,
  AppTextField,
  InlineNotice,
} from "@mythings/ui-mobile";
import { useRouter } from "expo-router";
import CheckCircle2 from "lucide-react-native/icons/circle-check";
import ShieldCheck from "lucide-react-native/icons/shield-check";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

import { PageHeading } from "../../src/components/page-heading";
import { useDemoInventory } from "../../src/state/demo-inventory";

import type { Item, ItemCategory, ItemCondition } from "@mythings/domain";

const categories: readonly ItemCategory[] = ["Tecnología", "Hogar", "Fotografía"];
const conditions: readonly ItemCondition[] = [
  "new",
  "excellent",
  "good",
  "fair",
  "needs_repair",
];

interface FormState {
  readonly name: string;
  readonly brand: string;
  readonly model: string;
  readonly category: ItemCategory;
  readonly condition: ItemCondition;
  readonly valueEuros: string;
  readonly location: string;
  readonly notes: string;
}

type TextFieldName = "name" | "brand" | "model" | "valueEuros" | "location" | "notes";
type FormErrors = Partial<Record<TextFieldName | "form", string | undefined>>;

const emptyForm: FormState = {
  name: "",
  brand: "",
  model: "",
  category: "Tecnología",
  condition: "good",
  valueEuros: "",
  location: "",
  notes: "",
};

export default function AddScreen() {
  const router = useRouter();
  const { addManualItem } = useDemoInventory();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [savedItem, setSavedItem] = useState<Item | null>(null);

  const updateText = (field: TextFieldName, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined, form: undefined }));
  };

  const submit = () => {
    const amount = Number(form.valueEuros.trim().replace(",", "."));
    const nextErrors: FormErrors = {};

    if (form.name.trim().length < 2) {
      nextErrors.name = "Escribe un nombre de al menos dos caracteres.";
    }

    if (form.valueEuros.trim().length > 0 && (!Number.isFinite(amount) || amount < 0)) {
      nextErrors.valueEuros = "Introduce un importe válido o deja el campo vacío.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const input = {
      name: form.name,
      ...(form.brand.trim().length === 0 ? {} : { brand: form.brand }),
      ...(form.model.trim().length === 0 ? {} : { model: form.model }),
      category: form.category,
      condition: form.condition,
      currentValueMinor:
        form.valueEuros.trim().length === 0 ? 0 : Math.round(amount * 100),
      currency: "EUR",
      isDormant: false,
      ...(form.location.trim().length === 0 ? {} : { location: form.location }),
      ...(form.notes.trim().length === 0 ? {} : { notes: form.notes }),
      tags: [],
    } as const;
    const result = createItemSchema.safeParse(input);

    if (!result.success) {
      const hasNameIssue = result.error.issues.some((issue) => issue.path[0] === "name");
      setErrors({
        ...(hasNameIssue ? { name: "Revisa el nombre del objeto." } : {}),
        form: "Hay datos que no cumplen el formato esperado. Revisa el formulario.",
      });
      return;
    }

    setSavedItem(addManualItem(result.data));
    setErrors({});
  };

  const reset = () => {
    setForm(emptyForm);
    setErrors({});
    setSavedItem(null);
  };

  if (savedItem !== null) {
    return (
      <AppScreen contentContainerStyle={styles.successScreen}>
        <PageHeading
          description="El objeto se guarda localmente en este dispositivo y puede restablecerse desde Perfil."
          title="Objeto añadido"
        />
        <AppCard style={styles.successCard} tone="soft">
          <View style={styles.successIcon}>
            <CheckCircle2 color={colors.success} size={30} strokeWidth={2} />
          </View>
          <View style={styles.successCopy}>
            <AppText variant="h2">{savedItem.name}</AppText>
            <AppText tone="secondary" variant="small">
              Guardado como dato de demostración en {savedItem.category}.
            </AppText>
          </View>
          <InlineNotice tone="success">
            La ficha ya aparece en tu bóveda y seguirá disponible al volver a abrir la
            app.
          </InlineNotice>
          <View style={styles.successActions}>
            <AppButton
              onPress={() =>
                router.push({ pathname: "/item/[id]", params: { id: savedItem.id } })
              }
            >
              Ver ficha privada
            </AppButton>
            <AppButton onPress={reset} variant="secondary">
              Añadir otro
            </AppButton>
          </View>
        </AppCard>
      </AppScreen>
    );
  }

  return (
    <AppScreen>
      <PageHeading
        description="Alta manual, sin cámara ni servicios externos. Confirma solo la información que conoces."
        title="Añadir objeto"
      />

      <InlineNotice>
        Este prototipo crea un registro local de demostración. No acredita identidad,
        posesión ni propiedad.
      </InlineNotice>

      <View style={styles.formSection}>
        <AppSectionHeader eyebrow="Paso 1" title="Identifica lo esencial" />
        <AppTextField
          autoCapitalize="sentences"
          error={errors.name}
          label="Nombre del objeto *"
          onChangeText={(value) => updateText("name", value)}
          placeholder="Ej. Cámara de viaje"
          returnKeyType="next"
          value={form.name}
        />
        <View style={styles.twoColumns}>
          <AppTextField
            autoCapitalize="words"
            containerStyle={styles.fieldColumn}
            label="Marca"
            onChangeText={(value) => updateText("brand", value)}
            placeholder="Canon"
            value={form.brand}
          />
          <AppTextField
            autoCapitalize="words"
            containerStyle={styles.fieldColumn}
            label="Modelo"
            onChangeText={(value) => updateText("model", value)}
            placeholder="EOS R6"
            value={form.model}
          />
        </View>
      </View>

      <View style={styles.formSection}>
        <AppSectionHeader eyebrow="Paso 2" title="Clasifica el objeto" />
        <View style={styles.choiceField}>
          <AppText variant="small">Categoría *</AppText>
          <View style={styles.choices}>
            {categories.map((category) => (
              <AppPill
                key={category}
                onPress={() => setForm((current) => ({ ...current, category }))}
                selected={form.category === category}
              >
                {category}
              </AppPill>
            ))}
          </View>
        </View>
        <View style={styles.choiceField}>
          <AppText variant="small">Estado</AppText>
          <View style={styles.choices}>
            {conditions.map((condition) => (
              <AppPill
                key={condition}
                onPress={() => setForm((current) => ({ ...current, condition }))}
                selected={form.condition === condition}
              >
                {conditionLabels[condition]}
              </AppPill>
            ))}
          </View>
        </View>
      </View>

      <View style={styles.formSection}>
        <AppSectionHeader eyebrow="Paso 3" title="Añade contexto privado" />
        <AppTextField
          error={errors.valueEuros}
          hint="Opcional. Es un valor manual, no una tasación ni una garantía de venta."
          inputMode="decimal"
          keyboardType="decimal-pad"
          label="Valor actual en euros"
          onChangeText={(value) => updateText("valueEuros", value)}
          placeholder="0,00"
          value={form.valueEuros}
        />
        <AppTextField
          autoCapitalize="sentences"
          label="Ubicación privada"
          onChangeText={(value) => updateText("location", value)}
          placeholder="Ej. Despacho"
          value={form.location}
        />
        <AppTextField
          autoCapitalize="sentences"
          label="Notas privadas"
          multiline
          numberOfLines={4}
          onChangeText={(value) => updateText("notes", value)}
          placeholder="Detalles útiles, defectos o contexto"
          style={styles.notesField}
          textAlignVertical="top"
          value={form.notes}
        />
      </View>

      {errors.form === undefined ? null : (
        <InlineNotice tone="warning">{errors.form}</InlineNotice>
      )}

      <AppCard style={styles.privacySummary} tone="surface">
        <ShieldCheck color={colors.brandPrimary} size={23} strokeWidth={2} />
        <View style={styles.privacyCopy}>
          <AppText variant="bodyMedium">Privado por defecto</AppText>
          <AppText tone="secondary" variant="caption">
            Este alta no crea ninguna publicación ni comparte valor, ubicación o notas.
          </AppText>
        </View>
      </AppCard>

      <AppButton onPress={submit}>Guardar objeto de demostración</AppButton>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  formSection: {
    gap: spacing[4],
  },
  twoColumns: {
    flexDirection: "row",
    gap: spacing[3],
  },
  fieldColumn: {
    flex: 1,
  },
  choiceField: {
    gap: spacing[2],
  },
  choices: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing[2],
  },
  notesField: {
    minHeight: 112,
  },
  privacySummary: {
    alignItems: "flex-start",
    flexDirection: "row",
    gap: spacing[3],
  },
  privacyCopy: {
    flex: 1,
    gap: spacing[1],
  },
  successScreen: {
    flexGrow: 1,
  },
  successCard: {
    gap: spacing[5],
  },
  successIcon: {
    alignItems: "center",
    backgroundColor: "#ECFDF3",
    borderRadius: 28,
    height: 56,
    justifyContent: "center",
    width: 56,
  },
  successCopy: {
    gap: spacing[2],
  },
  successActions: {
    gap: spacing[3],
  },
});
