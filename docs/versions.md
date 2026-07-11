# Versiones verificadas

Verificadas el **11 de julio de 2026** contra documentación oficial y metadatos
publicados. El lockfile conserva la resolución exacta; no se aceptan rangos flotantes en
dependencias de primer nivel.

| Componente     | Versión fijada | Motivo y compatibilidad                                                                                                           |
| -------------- | -------------: | --------------------------------------------------------------------------------------------------------------------------------- |
| Node.js        |  `>=22.13 <25` | Expo SDK 57 requiere Node 22.13 o superior. CI usa Node `24.18.0` LTS; el entorno local se verificó con `22.17.1` LTS.            |
| pnpm           |       `11.7.0` | Versión disponible y verificada en el entorno; queda fijada mediante `packageManager`.                                            |
| Turborepo      |       `2.10.4` | Última versión estable consultada en el registro.                                                                                 |
| TypeScript     |        `6.0.3` | Es la versión estable utilizada por la plantilla oficial Expo SDK 57; también es compatible con Next 16 y typescript-eslint 8.63. |
| Next.js        |      `16.2.10` | Rama estable actual con App Router; requiere Node 20.9 o superior.                                                                |
| React web      |       `19.2.7` | Versión estable actual aceptada por Next 16.                                                                                      |
| Tailwind web   |        `4.3.2` | Rama estable actual; integración oficial mediante `@tailwindcss/postcss`.                                                         |
| Expo           |       `57.0.4` | SDK estable actual.                                                                                                               |
| React Native   |       `0.86.0` | Versión objetivo de Expo SDK 57.                                                                                                  |
| React móvil    |       `19.2.3` | Versión exacta de la matriz de Expo SDK 57.                                                                                       |
| Expo Router    |       `57.0.4` | Línea compatible con Expo SDK 57.                                                                                                 |
| NativeWind     |        `4.2.6` | Última versión estable; v5 continúa como prerelease y queda descartada.                                                           |
| Tailwind móvil |       `3.4.17` | Versión indicada por la guía oficial de NativeWind v4, aislada en `apps/mobile`.                                                  |
| Supabase CLI   |      `2.109.1` | Fijada para que la configuración y las imágenes locales no cambien sin revisión.                                                  |

## Fuentes primarias

- [Next.js: instalación y requisitos](https://nextjs.org/docs/app/getting-started/installation)
- [Expo: matriz de versiones](https://docs.expo.dev/versions/latest/)
- [Expo: monorepos](https://docs.expo.dev/guides/monorepos/)
- [NativeWind v4: instalación](https://www.nativewind.dev/docs/getting-started/installation)
- [Tailwind CSS con Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs)
- [Node.js: versiones LTS](https://nodejs.org/en/about/previous-releases)
- [Supabase: desarrollo local](https://supabase.com/docs/guides/local-development)
- [Supabase: changelog](https://supabase.com/changelog)

## Notas de actualización

- Revisar el changelog de Supabase antes de subir la CLI. En 2026 cambió la exposición
  automática de tablas al Data API: las migraciones de Hito 2 deberán conceder privilegios
  explícitos además de habilitar y probar RLS.
- No unificar la versión de React móvil con la web mediante overrides. Expo fija React
  `19.2.3` y React Native `0.86.0` como pareja.
- Instalar módulos nativos con `expo install` y confirmar después el lockfile.
- No adoptar NativeWind v5, canary de Next/Expo ni previews de TypeScript sin un ADR
  nuevo.
