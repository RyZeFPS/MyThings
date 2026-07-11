# ADR 0003 — Sesiones de Supabase SSR y fallback de demostración

- Estado: aceptado
- Fecha: 2026-07-11

## Contexto

Hito 2 necesita compartir una sesión entre el navegador, los Server Components y el proxy
de Next.js. La integración oficial actual utiliza `@supabase/ssr`, cuyo paquete todavía
advierte que su API puede cambiar. También necesitamos que el repositorio siga siendo
ejecutable antes de disponer de un proyecto Supabase o de Docker local.

## Decisión

- Usar `@supabase/ssr` fijado exactamente a la versión `0.12.0`, siguiendo el patrón
  oficial de clientes separados para navegador y servidor.
- Renovar la sesión en `proxy.ts` y comprobarla mediante `auth.getClaims()`.
- Ofrecer correo y contraseña como acceso principal, con registro y recuperación PKCE;
  conservar el magic link para cuentas existentes como alternativa sin contraseña.
- Mantener las rutas de demostración disponibles cuando las variables públicas no estén
  completas. En ese estado no se crea ningún cliente remoto ni se presenta la demo como
  datos autenticados.
- En Expo, persistir la sesión nativa en AsyncStorage y detener la renovación automática
  cuando la aplicación queda en segundo plano.
- No utilizar la clave secreta en ningún bundle cliente.

## Consecuencias

- La futura activación requiere únicamente claves publicables y aplicar las migraciones.
- Una actualización de `@supabase/ssr` exige revisar cookies, proxy y callback antes de
  cambiar la versión fijada.
- Hito 2 no se considera cerrado hasta probar dos sesiones reales y completar el flujo
  autenticado nativo en móvil. pgTAP también se ejecuta contra el proyecto remoto para no
  depender de Docker local.

## Reversión

Encapsulamos toda la integración en `src/lib/supabase`; puede sustituirse el mecanismo de
sesión sin modificar las pantallas de producto ni el contrato de espacios.
