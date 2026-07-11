# ADR 0002 — Repositorio de demostración y límite de Supabase

- Estado: aceptado
- Fecha: 2026-07-11

## Contexto

Hito 1 necesita navegación y formularios funcionales antes de introducir Auth, tablas,
Storage y RLS, que pertenecen al Hito 2. Mezclar respuestas simuladas con rutas de
producción haría ambiguo el nivel de seguridad y confianza.

## Opciones consideradas

1. Crear de inmediato todas las tablas futuras, aunque queden vacías.
2. Simular un cliente Supabase dentro de los componentes.
3. Usar fixtures tipadas y almacenamiento local con señalización explícita.

## Decisión

El prototipo importa un dataset determinista desde `@mythings/demo-data`. Los objetos
añadidos por el usuario se guardan en un namespace local del navegador/dispositivo y
muestran siempre “Datos de demostración”. Los cálculos proceden de funciones puras del
dominio; las cifras de portada no se duplican como constantes visuales.

Supabase se configura y prueba como servicio local en Hito 0, pero no se crean tablas de
producto hasta poder entregar migraciones, RLS, grants y pruebas cruzadas de dos usuarios
en Hito 2.

## Consecuencias

- El prototipo funciona sin claves ni cuentas externas.
- Ningún dato demo puede confundirse con una respuesta de producción.
- La futura implementación sustituirá el adaptador, no las reglas ni las pantallas.
- La persistencia local no promete sincronización, seguridad multiusuario ni recuperación.

## Reversión

Implementar un repositorio Supabase detrás de los mismos contratos y retirar el adaptador
local. Los datos locales se pueden borrar por namespace sin migrar información sensible.
