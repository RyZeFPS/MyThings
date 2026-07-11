# Límite de seguridad — Hitos 0 y 1

Este prototipo no autentica usuarios ni persiste datos de producto en Supabase. Por tanto,
no presenta la interfaz local como una frontera de autorización.

- No existen claves reales en el repositorio.
- Las variables públicas y secretas están separadas en `.env.example`.
- Los datos seed se identifican como demostración y no contienen seriales, documentos,
  direcciones ni identificadores de baja entropía.
- No se crean tablas expuestas sin RLS. Hito 2 introducirá cada tabla junto con grants,
  políticas por operación y pruebas de aislamiento.
- Los objetos añadidos desde el prototipo permanecen en almacenamiento local y no se
  publican.
- No hay reconocimiento externo, valoración remota, pagos, mensajería ni transferencia de
  titularidad.

Antes de cerrar Hito 2 se comprobarán, como mínimo, dos usuarios y dos espacios, `USING` y
`WITH CHECK` para updates, vistas `security_invoker`, buckets privados y ausencia de
claves secretas en los bundles cliente.
