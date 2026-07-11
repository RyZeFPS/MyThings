# ADR 0001 — Monorepo y fronteras de plataforma

- Estado: aceptado
- Fecha: 2026-07-11

## Contexto

El producto necesita una web responsive y aplicaciones nativas iOS/Android que compartan
lenguaje visual, dominio, validación y contratos, sin forzar componentes de renderizado
idénticos. También debe separar una experiencia personal abierta de una experiencia
empresarial más densa.

## Opciones consideradas

1. Repositorios separados para web y móvil.
2. Un único renderer multiplataforma.
3. Monorepo TypeScript con paquetes de dominio compartidos y UI específica por plataforma.

## Decisión

Usar pnpm workspaces y Turborepo. `apps/web` usa Next.js App Router y `apps/mobile` usa
Expo Router. Los paquetes `domain`, `schemas`, `design-tokens` y `demo-data` son
independientes de React. Las interfaces visuales viven por separado en `ui-web` y
`ui-mobile`.

Las aplicaciones pueden usar versiones de React distintas cuando su framework lo exige. No
se publican estos paquetes; los exports source-first permiten que Next y Metro los
transpilen dentro del workspace.

## Consecuencias

- Web y móvil comparten reglas sin acoplar DOM y React Native.
- El lockfile único permite auditar compatibilidad y duplicados.
- Metro y Next requieren pruebas de build en CI.
- Cambiar de framework en una plataforma no obliga a reescribir el dominio.

## Reversión

Cada app puede extraerse a un repositorio independiente manteniendo los paquetes
compartidos como paquetes versionados. No se depende de un componente universal para
conservar la funcionalidad.
