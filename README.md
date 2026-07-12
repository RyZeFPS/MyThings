# MyThings — nombre provisional

> Fuente de verdad del producto y prompt maestro para Codex.
>
> MyThings es únicamente un nombre de trabajo. No usarlo para publicar, comprar dominios,
> registrar una marca ni producir identidad definitiva sin estudiar antes su
> disponibilidad.

## 0. Instrucción principal para Codex

Actúa como responsable de producto e ingeniería de este repositorio. Construye una
plataforma de calidad de producción que funcione:

- como aplicación web responsive;
- como aplicación nativa para iOS y Android mediante React Native y Expo;
- en modo personal, con una experiencia cercana, visual y sencilla;
- en modo empresa, con una experiencia más operativa, densa y orientada a la gestión.

No intentes implementar todo como un bloque monolítico. Trabaja por hitos verticales,
mantén siempre el repositorio ejecutable y termina cada hito con pruebas, datos de
demostración y documentación actualizada.

Antes de modificar código:

1. Inspecciona el repositorio y conserva cualquier trabajo existente.
2. Lee este README completo.
3. Comprueba las versiones estables y compatibles en la documentación oficial.
4. Presenta un plan corto y comienza por el primer hito incompleto.
5. Registra decisiones relevantes en docs/adr.

Durante la ejecución:

- No uses versiones beta, alpha, canary o prerelease salvo decisión documentada y
  justificada.
- Fija las versiones resueltas y confirma el lockfile.
- No inventes integraciones externas. Si falta un proveedor, crea una interfaz, un
  adaptador simulado y una bandera de funcionalidad.
- No simules seguridad solo en la interfaz. La autorización debe existir en base de datos
  y servidor.
- No expongas claves, datos privados, números de serie, ubicaciones, documentos ni valores
  económicos.
- No presentes una estimación, una foto o un ID interno como prueba absoluta de propiedad.
- No conviertas la aplicación personal en un panel de administración ni en otro
  marketplace genérico.
- No cierres un hito con botones sin comportamiento, rutas rotas o datos falsos mezclados
  con producción.

Al terminar cada hito:

1. Ejecuta lint, comprobación de tipos, pruebas y build.
2. Ejecuta las pruebas de seguridad y RLS que correspondan.
3. Indica qué se terminó, qué se verificó y qué queda detrás de una bandera.
4. Actualiza el apartado Estado de implementación de este README.

## 1. Definición del producto

### 1.1 En una frase

MyThings organiza el patrimonio físico de una persona, hogar o empresa, permite compartir
únicamente lo que se decida y acompaña cada objeto durante su compra, uso, mantenimiento,
préstamo, venta y transferencia a un nuevo propietario.

### 1.2 Propuesta de valor

El producto es un banco de cosas o una cartera de patrimonio físico, no una simple lista
de inventario.

Cada objeto puede tener:

- una ficha maestra privada;
- fotografías y documentación;
- información de compra, garantía, condición, uso y mantenimiento;
- una valoración actual con fecha, fuente y nivel de confianza;
- un pasaporte transferible;
- una representación pública separada y opcional;
- estados de préstamo, venta, cesión, regalo o trueque;
- un historial de eventos autorizados;
- identificadores y evidencias con diferentes niveles de confianza.

La aplicación debe ofrecer valor antes, durante y después de una posible venta. La
compraventa es un destino del objeto, no la razón única por la que existe el producto.

### 1.3 Problemas que resuelve

- La información de los objetos está repartida entre tickets, correos, fotografías, cajas
  y memoria.
- La gente desconoce cuánto valor conserva, qué garantía sigue activa o a quién prestó
  algo.
- Registrar un inventario suele exigir mucho trabajo y generar poco valor recurrente.
- Los anuncios de segunda mano comienzan sin la historia de la unidad física.
- Autónomos y pequeñas empresas gestionan equipos valiosos mediante hojas de cálculo y
  mensajes.
- Un robo o siniestro deja al propietario buscando pruebas dispersas.
- Los objetos infrautilizados permanecen olvidados aunque puedan venderse, prestarse,
  donarse o repararse.

### 1.4 Posicionamiento

Mensaje principal:

**Tu patrimonio físico, organizado en privado y compartido únicamente como tú decidas.**

Mensajes secundarios:

- El banco de las cosas que posees.
- Organiza, protege y transfiere lo que es tuyo.
- Tus objetos tienen una historia. Consérvala.
- Del primer ticket al siguiente propietario.

### 1.5 Principios no negociables

1. **Privado por defecto.** Ningún objeto, valor, documento o dato sensible se publica
   automáticamente.
2. **Bóveda y escaparate separados.** La ficha pública es una proyección explícita, nunca
   una vista directa de la ficha privada.
3. **Identidad, posesión y propiedad son conceptos distintos.** La interfaz siempre
   muestra el nivel real de confianza.
4. **Acción antes que archivo.** Registrar sirve para proteger, mantener, prestar, vender,
   reparar, donar o transferir.
5. **Automatización con incertidumbre visible.** Toda inferencia muestra fuente, fecha y
   confianza.
6. **Social entre relaciones antes que marketplace global.**
7. **Portabilidad.** Una ficha verificable puede compartirse fuera de MyThings.
8. **No vender datos patrimoniales ni financiar el producto con publicidad invasiva.**
9. **El modo personal y el modo empresa comparten motor, pero no la misma densidad
   visual.**
10. **Una interfaz sencilla no debe ocultar reglas de seguridad complejas.**

## 2. Públicos y espacios

### 2.1 Segmento inicial

Priorizar personas y microempresas con equipamiento identificable, de cierto valor y con
mercado secundario:

- fotógrafos, videógrafos y creadores;
- músicos, DJs y técnicos;
- gamers y aficionados a la tecnología;
- instaladores, talleres y profesionales de eventos;
- coleccionistas;
- pequeños estudios y autónomos.

### 2.2 Públicos posteriores

- particulares y hogares;
- familias con inventario compartido;
- coleccionistas;
- compradores y vendedores de segunda mano;
- pequeñas empresas;
- comercios, talleres y reparadores;
- aseguradoras y fabricantes, únicamente mediante integraciones futuras.

### 2.3 Modelo de espacios

Todo dato pertenece a un espacio, no directamente a una pantalla o dispositivo.

Tipos de espacio:

- personal;
- hogar o familia;
- negocio;
- equipo.

Una misma cuenta puede pertenecer a varios espacios y cambiar entre ellos. Los valores,
miembros, permisos, objetos y perfiles públicos no se mezclan.

Roles iniciales:

- owner;
- admin;
- manager;
- member;
- viewer o auditor.

El rol debe vivir en datos de autorización controlados por servidor. Nunca confiar en
metadatos editables por el usuario para autorizar.

## 3. Alcance funcional

### 3.1 Funciones del MVP

#### Cuenta y acceso

- Registro e inicio de sesión mediante enlace mágico o código.
- Inicio con Apple y Google cuando la configuración esté disponible.
- Creación automática de un espacio personal.
- Cambio de espacio personal, hogar y empresa.
- Recuperación, cierre de sesiones, exportación y eliminación de cuenta.

#### Alta de objetos

Permitir añadir un objeto mediante:

- fotografía;
- búsqueda por nombre y modelo;
- código de barras o QR;
- factura o ticket;
- introducción manual.

El flujo debe:

1. Crear un borrador inmediatamente.
2. Proponer producto, marca, modelo y categoría.
3. Mostrar la confianza de cada dato inferido.
4. Pedir confirmación antes de guardar.
5. Permitir continuar aunque no exista coincidencia.
6. Guardar el progreso si el usuario abandona.

No descargar fotografías oficiales de forma arbitraria. Usar imágenes de proveedor solo
cuando su licencia y términos lo permitan. En caso contrario, usar la fotografía del
usuario o un placeholder propio.

#### Bóveda privada

Campos base:

- nombre personalizado;
- producto canónico, marca y modelo;
- categoría y etiquetas;
- fotografías privadas y fotografía de portada;
- fecha, lugar y precio de compra;
- moneda;
- valor actual manual o estimado;
- condición, defectos y reparaciones;
- frecuencia o tiempo de uso;
- ubicación privada;
- número de serie, IMEI, VIN u otro identificador cuando corresponda;
- factura, garantía, manuales y documentos;
- notas privadas;
- estado del objeto;
- espacio propietario y responsable actual.

Los campos cambian según categoría. Una consola, una mesa, una cámara, un vehículo y un
electrodoméstico no deben presentar el mismo formulario completo. Usar esquemas de campos
por categoría y divulgación progresiva.

#### Inicio personal

Mostrar:

- valor estimado total;
- número de objetos;
- variación reciente cuando exista una fuente válida;
- garantías;
- préstamos activos;
- valor dormido;
- actividad reciente;
- categorías visuales;
- objetos añadidos recientemente.

El inicio debe responder a preguntas humanas, no parecer un panel financiero.

#### Valoración

- Permitir valor manual desde el MVP.
- Preparar una interfaz de proveedores para estimaciones futuras.
- Guardar cada valoración con fuente, fecha, rango y confianza.
- Mostrar un intervalo cuando la precisión sea baja.
- Explicar que no es una tasación profesional ni una garantía de venta.
- Calcular valor dormido a partir de inactividad declarada, condición y valor, sin
  presentar la recomendación como obligación.

#### Garantías y documentos

- Guardar fecha de inicio y fin.
- Adjuntar factura y condiciones.
- Avisar antes del vencimiento.
- Relacionar una garantía con un objeto concreto.
- Usar URLs firmadas y expirables para documentos privados.

#### Préstamos

- Crear solicitud o préstamo directo a un contacto.
- Definir receptor, fechas, notas y estado.
- Aceptación por parte del receptor.
- Recordatorios de devolución.
- Confirmación de entrega y devolución.
- Historial auditable.

Estados mínimos:

- draft;
- requested;
- accepted;
- active;
- return_requested;
- returned;
- cancelled;
- disputed.

#### Transferencia de propiedad

- El propietario inicia una oferta de transferencia.
- El receptor revisa qué datos e historial recibirá.
- Ambas partes confirman.
- La operación final se ejecuta de forma transaccional e idempotente.
- El nuevo espacio se convierte en propietario del pasaporte.
- El anterior conserva un justificante inmutable, pero pierde control y permisos sobre el
  objeto.
- La información privada no transferible permanece con el propietario anterior o se
  elimina según la elección explícita.
- Los documentos transferibles requieren consentimiento campo por campo.

La aplicación cliente nunca debe poder cambiar directamente el propietario de un objeto.

#### Perfil y escaparate público

- Perfil opcional por handle.
- Colecciones y objetos seleccionados.
- Valores, facturas, ubicaciones, identificadores, documentos y notas siempre ocultos por
  defecto.
- Control por campo de lo que se comparte.
- Estado público opcional: no disponible, abierto a ofertas, en venta, dispuesto a
  prestar, regalar o intercambiar.
- Solicitudes de interés sin publicar datos de contacto.
- Posibilidad de ocultar un objeto completo.
- Vista previa exacta de lo que verá otra persona.

#### Venta y ficha verificable

Ofrecer dos caminos:

1. Publicar una intención de venta dentro de MyThings.
2. Generar una ficha verificable y revocable para enlazar desde otra plataforma.

El MVP no necesita custodiar dinero, gestionar envíos ni convertirse en marketplace
global. Sí debe permitir:

- descripción pública;
- fotografías públicas;
- precio opcional;
- condición;
- señales de verificación;
- enlace externo;
- solicitud de interés;
- aceptación;
- transferencia posterior.

#### Pérdida, robo y conflictos

- Marcar un objeto como perdido o robado.
- Congelar ventas y transferencias dentro de la plataforma.
- Conservar evidencias y fecha del reporte.
- Detectar coincidencias exactas o posibles duplicados de identificadores.
- Permitir disputa, revisión y resolución.
- Notificar al posible comprador sin revelar la identidad o dirección de la víctima.
- Registrar quién realizó cada acción sensible.

La interfaz debe comunicar:

- un ID de MyThings identifica un expediente, no una unidad con certeza;
- una fotografía suele identificar un modelo, no un ejemplar;
- una etiqueta añadida después de un robo prueba presencia, no procedencia;
- la ausencia de una alerta no garantiza que el objeto sea legítimo;
- una coincidencia visual es una señal, no una acusación.

#### Modo empresa

- inventario por espacio;
- miembros y roles;
- ubicaciones;
- asignación de equipos;
- check-in y check-out;
- mantenimiento;
- garantías;
- historial de responsabilidad;
- importación y exportación CSV;
- filtros, vistas tabulares e informes;
- auditoría de cambios.

El modo empresa puede usar sidebar, tablas, métricas y mayor densidad. El modo personal
no.

### 3.2 Fases posteriores

#### Fase 2

- valoraciones mediante proveedores;
- ficha externa avanzada;
- ofertas y reservas;
- hogar y círculos de confianza;
- primer espacio profesional completo;
- recordatorios de mantenimiento;
- importación desde correo o comercios con consentimiento.

#### Fase 3

- pago protegido mediante proveedor regulado;
- disputas transaccionales;
- etiquetas QR o NFC seguras;
- revisión avanzada de conflictos;
- integraciones con talleres y comercios;
- API para comprobación con consentimiento.

#### Fase 4

- pasaportes emitidos por fabricantes;
- interoperabilidad con estándares;
- aseguradoras y redes de reparación;
- comprobaciones de terceros;
- descubrimiento global solo si existe suficiente confianza y demanda.

### 3.3 Fuera de alcance inicial

- marketplace global con logística propia;
- custodia directa de dinero;
- ERP o contabilidad completa;
- comentarios abiertos y red social viral;
- blockchain o NFT como requisito;
- reconocimiento forense universal;
- promesas de recuperar físicamente un objeto;
- scraping indiscriminado de marketplaces;
- gestor de contraseñas.

Se permiten notas sensibles, pero las credenciales y contraseñas quedan fuera del MVP. Si
se incorporan más adelante, deben ser un módulo separado con cifrado de extremo a extremo,
recuperación de claves y auditoría de seguridad independiente.

## 4. Experiencia y línea gráfica

### 4.1 Personalidad

La marca debe sentirse:

- fiable;
- ordenada;
- contemporánea;
- humana;
- premium sin ser elitista;
- tecnológica sin parecer fintech;
- cercana sin resultar infantil.

Evitar:

- estética de panel administrativo en modo personal;
- interfaz de banco o broker;
- marketplace agresivo;
- exceso de gradientes;
- glassmorphism;
- sombras intensas;
- colores aleatorios por sección;
- cards dentro de cards;
- iconos de familias distintas;
- textos excesivamente técnicos.

### 4.2 Tokens de marca

Colores base:

| Token          | Valor   | Uso                                    |
| -------------- | ------- | -------------------------------------- |
| brand-primary  | #155EEF | Acción principal, selección y marca    |
| brand-soft     | #EEF4FF | Superficies seleccionadas y destacados |
| canvas         | #F7F7F5 | Fondo cálido general                   |
| surface        | #FFFFFF | Superficie principal                   |
| ink            | #101828 | Texto principal                        |
| text-secondary | #667085 | Texto secundario                       |
| border         | #E4E7EC | Divisores y bordes sutiles             |
| success        | #2F9E44 | Estados positivos reales               |
| warning        | #D97706 | Atención no crítica                    |
| danger         | #D92D20 | Error, robo o acción destructiva       |

Reglas:

- El cobalto es el único color principal.
- El verde solo comunica éxito o evolución positiva.
- Warning y danger no se usan como decoración.
- Los colores suaves de categorías deben derivar de una paleta limitada y documentada.
- Todo contraste debe cumplir WCAG 2.2 AA.

### 4.3 Tipografía

- Familia de marca y producto: Manrope.
- Pesos permitidos: 400, 500, 600 y 700.
- Cifras patrimoniales con numerales tabulares.
- Evitar más de tres tamaños tipográficos principales por pantalla.
- Usar la misma familia en web, iOS, Android, publicidad y piezas de marca.
- La futura palabra-marca puede personalizarse, pero debe conservar parentesco con
  Manrope.

Escala orientativa:

| Rol     | Web              | Móvil            |
| ------- | ---------------- | ---------------- |
| Display | 48/56, 700       | 36/42, 700       |
| H1      | 36/44, 700       | 30/36, 700       |
| H2      | 26/34, 700       | 24/30, 700       |
| H3      | 20/28, 600       | 18/24, 600       |
| Body    | 16/24, 400 o 500 | 16/22, 400 o 500 |
| Small   | 14/20, 500       | 13/18, 500       |
| Caption | 12/16, 500       | 12/16, 500       |

### 4.4 Espaciado, radios y sombra

- Cuadrícula base de 4 px; espaciado habitual en múltiplos de 8 px.
- Radio de card principal: 22 px.
- Radio de card de colección o categoría: 16 px.
- Radio de controles: 12 px.
- Radio de miniaturas: 10 px.
- Píldoras: radio completo solo cuando el componente sea realmente una etiqueta o filtro.
- Sombras casi imperceptibles y solo en superficies principales.

### 4.5 Regla de cards

Una card representa una idea o tarea autónoma. No se utiliza únicamente para llenar
espacio.

- No colocar cards dentro de otras cards.
- Usar separadores para listas.
- Usar una superficie abierta para encabezados, navegación y estadísticas simples.
- En el Home personal, reservar el peso principal para patrimonio y una recomendación o
  estado.
- Las categorías pueden ser cubiertas visuales, no tarjetas KPI.
- En empresa, permitir más cards si mejoran comparación y operación.

### 4.6 Iconografía e imagen

- Usar Lucide en web y Lucide React Native en móvil.
- Trazo visual de 2 px, extremos redondeados y tamaños consistentes.
- Importar cada icono de manera directa; no cargar el catálogo completo.
- Fotografías de producto con fondo limpio y proporción coherente.
- Ilustración lineal propia, sobria y basada en el cobalto.
- Nunca mezclar iconos rellenos, outline, 3D y emojis en una misma pantalla.

### 4.7 Movimiento

- Transición breve: 150 ms.
- Transición estándar: 220 ms.
- Entrada de panel o cambio importante: 280–320 ms.
- Respetar reduced motion.
- Usar animación para explicar continuidad, transferencia o confirmación, no para decorar.
- Añadir haptics sutiles en móvil para alta, escaneo, confirmación y error.

## 5. Pantallas y navegación

### 5.1 Móvil personal

Barra inferior de cinco elementos:

1. Inicio
2. Bóveda
3. Añadir
4. Actividad
5. Perfil

El botón Añadir:

- ocupa la posición central;
- está completamente contenido en la barra;
- nunca flota sobre el contenido;
- no tapa filas ni controles;
- conserva etiqueta visible.

Home móvil:

- cabecera abierta con avatar, saludo y acceso a privacidad;
- una card principal de patrimonio con cifra, tendencia y gráfico ligero;
- estadísticas abiertas mediante columnas y divisores;
- una card secundaria de valor dormido;
- actividad como lista con separadores;
- sin cards individuales para cada actividad;
- contenido por encima de la safe area y la barra inferior.

Pantallas mínimas:

- onboarding;
- acceso;
- inicio;
- bóveda con búsqueda, filtros y categorías;
- alta guiada;
- detalle de objeto;
- edición;
- visor privado de documentos;
- garantía;
- préstamo;
- transferencia;
- publicación y privacidad;
- actividad;
- perfil propio;
- perfil público;
- ajustes y espacios.

### 5.2 Web personal

Usar navegación horizontal, no sidebar administrativo:

- wordmark provisional;
- Inicio;
- Mis cosas;
- Compartido;
- Descubrir;
- búsqueda “Buscar entre tus cosas”;
- selector de espacio;
- avatar;
- botón Añadir objeto.

Home web:

- saludo abierto;
- solo dos paneles principales en el hero;
- resumen patrimonial ligero, no gráfica financiera completa;
- bloque “Todo bajo control” con filas simples;
- categorías visuales en “Explora tus cosas”;
- objetos recientes como estantería horizontal;
- recomendación de valor dormido en una franja suave;
- mucho espacio en blanco y fotografías de objetos;
- sin sidebar, tablas, cuadrícula de KPIs ni timeline denso.

La web personal debe recordar a una biblioteca de fotos, una colección o un hogar digital.
No a un ERP.

### 5.3 Web empresa

Puede usar:

- sidebar;
- tablas;
- filtros persistentes;
- métricas;
- acciones masivas;
- responsables y ubicaciones;
- vencimientos;
- informes;
- auditoría.

La identidad visual sigue siendo la misma. Cambia la densidad, no la marca.

### 5.4 Rutas web propuestas

    /
    /login
    /onboarding
    /app
    /app/things
    /app/things/new
    /app/things/[itemId]
    /app/activity
    /app/shared
    /app/settings
    /app/spaces
    /u/[handle]
    /p/[publicPassportId]
    /v/[shareToken]
    /business
    /business/assets
    /business/people
    /business/locations
    /business/maintenance
    /business/reports

Los tokens públicos deben ser aleatorios, revocables y sin información sensible embebida.

## 6. Pila técnica seleccionada

### 6.1 Estrategia

Usar un monorepo TypeScript. Compartir:

- design tokens;
- tipos;
- esquemas Zod;
- reglas de dominio;
- cliente y contratos de API;
- utilidades de fecha, moneda e internacionalización.

No forzar el mismo componente renderizado entre web y React Native. Crear componentes
específicos por plataforma que consuman los mismos tokens y contratos.

### 6.2 Monorepo

- pnpm workspaces;
- Turborepo para tareas y caché;
- TypeScript estricto;
- ESLint;
- Prettier;
- cambios de esquema mediante migraciones;
- lockfile confirmado.

Estructura objetivo:

    apps/
      web/
      mobile/
    packages/
      design-tokens/
      domain/
      schemas/
      api-client/
      ui-web/
      ui-mobile/
      i18n/
      config/
    supabase/
      migrations/
      functions/
      seed.sql
      tests/
    docs/
      adr/
      product/
      security/

### 6.3 Web

- Next.js estable con App Router.
- React y TypeScript.
- Tailwind CSS estable.
- Server Components por defecto.
- Client Components solo para interacción real.
- Route Handlers o Server Actions únicamente cuando aporten una frontera de servidor
  clara.
- next/image para imágenes.
- next/font para Manrope.

### 6.4 Móvil

- Expo SDK estable.
- React Native.
- Expo Router.
- Development builds para probar Face ID, cámara y módulos nativos.
- EAS Build y EAS Update cuando se configure distribución.
- No usar Expo Go como prueba final de funciones biométricas.

### 6.5 Backend

Supabase:

- Postgres como fuente de verdad;
- Auth;
- Storage;
- Realtime solo donde exista un caso claro;
- Edge Functions para operaciones privilegiadas, webhooks y transferencias;
- CLI y migraciones versionadas.

No acceder directamente a Supabase desde componentes visuales. Encapsular consultas y
mutaciones en repositorios o servicios de dominio.

## 7. Librerías de UI y experiencia

### 7.1 Selección recomendada

| Área                    | Librería                     | Decisión                                                                                                      |
| ----------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Web primitives          | shadcn/ui                    | Base de código editable para Button, Dialog, Sheet, Dropdown, Select, Tabs, Tooltip, Popover, Form y Skeleton |
| Accesibilidad web       | Radix Primitives             | Comportamiento accesible de primitives complejos                                                              |
| Estilos web             | Tailwind CSS                 | Implementación de tokens y responsive                                                                         |
| Variantes web           | class-variance-authority     | Variantes tipadas                                                                                             |
| Iconos web              | lucide-react                 | Sistema outline común                                                                                         |
| Animación web           | Motion                       | Microinteracciones puntuales                                                                                  |
| Carrusel web            | Embla Carousel               | Estanterías y categorías                                                                                      |
| Gráfico web             | Recharts                     | Solo sparklines y gráficos simples                                                                            |
| Formularios             | React Hook Form + Zod        | Formularios y validación compartida                                                                           |
| Datos cliente           | TanStack Query               | Caché, mutaciones y sincronización                                                                            |
| Toasts web              | Sonner                       | Feedback no bloqueante                                                                                        |
| Estilos móvil           | NativeWind estable           | Tokens y utilidades coherentes con web                                                                        |
| Primitives móvil        | React Native Reusables       | Punto de partida copy-and-own; adaptar por completo a la marca                                                |
| Iconos móvil            | lucide-react-native          | Paridad de iconografía                                                                                        |
| Navegación móvil        | Expo Router                  | Rutas y deep links                                                                                            |
| Imágenes móvil          | expo-image                   | Caché y render de imágenes                                                                                    |
| Cámara                  | expo-camera                  | Captura de objetos, códigos y documentos                                                                      |
| Biometría               | expo-local-authentication    | Face ID, Touch ID y biometría Android                                                                         |
| Almacenamiento de clave | expo-secure-store            | Claves y secretos pequeños del dispositivo                                                                    |
| Gestos                  | react-native-gesture-handler | Interacción nativa                                                                                            |
| Animación móvil         | Animated nativo / Reanimated | Usar Animated para efectos simples; incorporar Reanimated solo cuando un gesto lo justifique                  |
| Bottom sheets           | @gorhom/bottom-sheet         | Flujos móviles contextuales                                                                                   |
| Listas grandes          | @shopify/flash-list          | Bóveda con muchos objetos                                                                                     |
| Estado servidor         | TanStack Query               | Misma estrategia conceptual en web y móvil                                                                    |
| Estado local            | Zustand, solo si hace falta  | Borradores y estado transitorio; no duplicar datos de servidor                                                |

### 7.2 Reglas de uso

- shadcn/ui y React Native Reusables son una base editable, no el aspecto final.
- Crear ui-web y ui-mobile con componentes propios de la marca.
- No instalar simultáneamente varias librerías de UI completas.
- No usar MUI, Ant Design, Chakra, React Native Paper o kits de dashboard para el modo
  personal.
- El modo empresa reutiliza los mismos primitives; no introduce otra identidad.
- NativeWind v5 figura como prerelease en el momento de redactar este documento. Usar la
  versión estable compatible, no la prerelease.
- Instalar módulos Expo mediante expo install para resolver versiones compatibles con el
  SDK.
- Importar iconos Lucide de forma individual.
- No añadir Redux si TanStack Query, React Hook Form y estado local pequeño cubren el
  caso.

### 7.3 Componentes propios obligatorios

Web y móvil deben tener equivalentes con API coherente, aunque su implementación sea
distinta:

- AppShell;
- PersonalNavigation;
- BusinessNavigation;
- Button;
- IconButton;
- TextField;
- SearchField;
- Card;
- InsightCard;
- CategoryCover;
- ObjectCover;
- ObjectRow;
- StatusBadge;
- VerificationBadge;
- PrivacyIndicator;
- ValueDisplay;
- EmptyState;
- Skeleton;
- ConfirmDialog;
- BottomSheet;
- ObjectForm;
- DocumentViewer;
- TransferStepper;
- PassportTimeline;
- VisibilityFieldPicker;
- ErrorState.

Para cada componente:

- estados normal, hover o pressed, focus, disabled, loading y error;
- accesibilidad y teclado;
- test básico;
- ejemplo de uso;
- tokens, sin valores visuales arbitrarios repetidos.

## 8. Arquitectura de datos

### 8.1 Principio central

Separar:

- producto canónico: el modelo general;
- item o unidad: el ejemplar físico concreto;
- pasaporte: identidad e historial persistente;
- publicación: proyección pública;
- titularidad: relación actual entre unidad y espacio;
- evidencia: señal que aumenta o reduce confianza.

No guardar todo en una tabla items gigante ni en un JSON opaco.

### 8.2 Entidades iniciales

#### Identidad y espacios

- profiles;
- spaces;
- space_members;
- invitations;
- user_preferences.

#### Catálogo y objetos

- canonical_products;
- product_categories;
- category_field_definitions;
- items;
- item_attributes;
- item_media;
- item_documents;
- item_identifiers;
- item_locations;
- item_conditions.

#### Patrimonio y ciclo de vida

- valuations;
- warranties;
- maintenance_events;
- loans;
- loan_events;
- transfers;
- transfer_events;
- ownership_receipts.

#### Confianza

- passports;
- passport_events;
- ownership_claims;
- ownership_evidence;
- verification_checks;
- theft_reports;
- identifier_conflicts;
- moderation_cases.

#### Público y operaciones

- public_profiles;
- collections;
- collection_items;
- item_publications;
- share_links;
- interest_requests;
- listings;
- activity_events;
- notifications.

No crear todas las tablas vacías el primer día. Introducirlas en la migración del hito que
las utiliza.

### 8.3 Campos comunes

Toda tabla de dominio debería considerar:

- UUID generado por base de datos;
- created_at y updated_at en UTC;
- created_by cuando sea relevante;
- space_id cuando pertenezca a un espacio;
- estado explícito;
- metadatos limitados y documentados;
- índices sobre claves foráneas y filtros frecuentes;
- borrado lógico solo cuando exista una necesidad de negocio real.

La moneda se guarda como código ISO y cantidad en minor units o decimal definido. Nunca
usar float para dinero.

### 8.4 Estados del objeto

Estados orientativos:

- draft;
- active;
- loaned;
- transfer_pending;
- lost;
- stolen;
- disputed;
- transferred;
- archived.

Validar transiciones en el dominio y, para operaciones sensibles, también en base de datos
o función transaccional.

### 8.5 Niveles de confianza

No utilizar una única bandera verified.

Dimensiones independientes:

- identidad de modelo;
- identidad de unidad;
- posesión;
- propiedad;
- procedencia del historial.

Niveles orientativos:

- declared;
- possession_checked;
- document_supported;
- transferred_in_platform;
- issuer_verified.

La UI debe indicar qué se ha comprobado exactamente.

### 8.6 Identificadores

- El ID público de pasaporte debe ser aleatorio y no secuencial.
- El identificador interno nunca se presenta como prueba de propiedad.
- Seriales, IMEI y VIN no se exponen públicamente.
- Para detectar coincidencias, no usar hash simple de identificadores de baja entropía.
- Calcular una huella HMAC en entorno servidor con una clave privada.
- Conservar el valor revelable únicamente si existe una necesidad legítima y mediante
  cifrado de aplicación.
- Registrar qué usuario añadió el identificador, cuándo y con qué evidencia.
- Una coincidencia abre un caso; no condena automáticamente a ninguna persona.

### 8.7 Publicación separada

item_publications debe contener o referenciar únicamente campos autorizados:

- título público;
- descripción pública;
- imágenes públicas;
- categoría;
- condición visible;
- datos seleccionados del modelo;
- señales de confianza saneadas;
- intención de venta, préstamo, regalo o trueque;
- precio opcional;
- visibilidad;
- fecha de publicación.

No construir la página pública seleccionando directamente todos los campos de items y
ocultándolos después en cliente.

### 8.8 Eventos y auditoría

Los eventos sensibles son append-only:

- creación de pasaporte;
- cambio de anclaje;
- verificación;
- préstamo;
- devolución;
- oferta de transferencia;
- aceptación;
- transferencia final;
- reporte de robo;
- apertura y resolución de conflicto;
- publicación y revocación.

Un evento registra actor, espacio, tipo, fecha, referencia y datos mínimos. No duplicar
secretos en el log.

## 9. Supabase y seguridad

### 9.1 Reglas obligatorias

- Habilitar RLS en toda tabla expuesta.
- Conceder únicamente los privilegios necesarios.
- Combinar rol autenticado con predicado real de pertenencia o permiso.
- Las políticas UPDATE requieren USING y WITH CHECK.
- No usar user_metadata para autorización.
- No exponer service_role ni secret keys a web o móvil.
- Mantener claves públicas/publishable separadas de secretos de servidor.
- Las vistas expuestas deben respetar RLS mediante security_invoker cuando corresponda.
- Evitar SECURITY DEFINER. Si fuera imprescindible, ubicar la función fuera de esquemas
  expuestos, revocar EXECUTE por defecto y validar auth.uid.
- Usar Storage API para archivos, no modificar el esquema storage manualmente.
- Probar políticas con al menos dos usuarios y dos espacios.
- Ejecutar los advisors de seguridad y rendimiento antes de cerrar una migración.

### 9.2 Modelo de autorización

Crear funciones auxiliares pequeñas y testeadas para:

- saber si el usuario pertenece a un espacio;
- comprobar un permiso;
- comprobar si es propietario o administrador;
- comprobar si un enlace público está activo.

Las políticas deben ser explícitas por operación:

- SELECT;
- INSERT;
- UPDATE;
- DELETE.

Casos de prueba mínimos:

- usuario A no puede leer objetos de usuario B;
- miembro viewer no puede modificar;
- manager no puede transferir titularidad si no tiene permiso;
- publicación pública no revela tabla privada;
- enlace revocado deja de funcionar;
- anterior propietario pierde acceso después de transferencia;
- nuevo propietario recibe solo los campos aceptados;
- reporte activo bloquea publicación y transferencia.

### 9.3 Storage

Buckets orientativos:

- item-media-private;
- item-media-public;
- item-documents;
- avatars;
- evidence-private.

Reglas:

- privado por defecto;
- rutas basadas en space_id e item_id;
- tamaño y MIME permitidos por bucket;
- imágenes procesadas para eliminar metadatos EXIF sensibles cuando se publiquen;
- documentos mediante URL firmada y corta;
- miniaturas separadas;
- borrado coordinado mediante API;
- malware scanning o proveedor equivalente antes de aceptar documentos en producción.

### 9.4 Autenticación

- PKCE en móvil y web cuando corresponda.
- Deep links y redirect URLs permitidos explícitamente.
- CAPTCHA y rate limits en registro, login, recuperación e invitaciones.
- Sesiones cortas para operaciones sensibles y reautenticación antes de revelar
  identificadores, exportar o transferir.
- MFA opcional en personal y configurable u obligatorio en empresa.
- Revocar sesiones antes de eliminar una cuenta.

### 9.5 Biometría y datos sensibles

Face ID, Touch ID o biometría Android:

- desbloquean una clave o una acción local;
- no sustituyen la autorización de servidor;
- requieren development build para pruebas reales;
- deben tener alternativa mediante credencial del dispositivo.

expo-secure-store:

- se usa para tokens o claves pequeñas;
- no se usa como base de datos;
- no almacena documentos grandes;
- no es la única copia de información irrecuperable;
- debe considerar el distinto comportamiento tras desinstalar en iOS y Android.

### 9.6 Cifrado

- TLS en tránsito.
- Cifrado gestionado por proveedor en reposo.
- Cifrado de aplicación para campos extremadamente sensibles cuando sea necesario.
- Claves de aplicación fuera de cliente y base de datos.
- Rotación documentada.
- Nunca registrar texto plano sensible en logs, analytics o errores.

No implementar criptografía casera. Si el producto llega a almacenar credenciales,
realizar un diseño de cifrado de extremo a extremo y revisión profesional antes de
producción.

### 9.7 Privacidad y cumplimiento

Preparar:

- consentimiento granular;
- exportación;
- eliminación;
- retención;
- revocación de enlaces;
- registro de finalidades;
- minimización de datos;
- centro de privacidad claro;
- textos legales separados por país.

Este README no sustituye revisión jurídica sobre RGPD, pagos, seguros, denuncias,
moderación o compraventa.

## 10. Operaciones críticas

### 10.1 Transferencia

Implementar como función transaccional o servicio privilegiado:

1. Validar autenticación.
2. Validar titular actual y permiso.
3. Comprobar que el objeto no está robado, disputado o transferido.
4. Comprobar estado y expiración de la oferta.
5. Comprobar aceptación del receptor.
6. Bloquear filas relevantes.
7. Crear recibos para ambas partes.
8. Cambiar titular.
9. Copiar únicamente campos transferibles acordados.
10. Revocar permisos y enlaces del anterior propietario.
11. Añadir evento append-only.
12. Confirmar de forma idempotente.

Usar idempotency key y restricción que impida dos transferencias finales concurrentes.

### 10.2 Préstamo

- La titularidad no cambia.
- El responsable o custodio temporal sí puede cambiar.
- Las fechas y confirmaciones son auditables.
- Finalizar préstamo restaura custodia.
- Una disputa no elimina el historial.

### 10.3 Reporte de robo

- Requiere objeto previo o proceso de reclamación con evidencia.
- Congela acciones internas.
- Los matches se hacen en servidor.
- La persona que intenta registrar un posible match no ve datos de la víctima.
- El sistema permite error, disputa y apelación.
- Reportes falsos o abusivos tienen límites y moderación.
- No enviar acusaciones automáticas a terceros.

### 10.4 Duplicados

Señales posibles:

- HMAC de serial, IMEI o VIN;
- etiqueta segura;
- transferencia anterior;
- factura;
- fotografías históricas;
- marcas o defectos declarados;
- fingerprint visual con confianza.

Resultado:

- no match;
- posible match;
- match fuerte;
- conflicto en revisión.

Nunca convertir un posible match visual en bloqueo definitivo sin revisión y evidencia
adicional.

### 10.5 Valoración

Definir una interfaz:

    ValuationProvider
      estimate(product, condition, region, date)
      returns low, midpoint, high, currency, source, observedAt, confidence

Crear inicialmente:

- ManualValuationProvider;
- DemoValuationProvider solo para seed y desarrollo.

No mezclar el proveedor demo con producción. Mostrar siempre fuente y fecha.

### 10.6 Reconocimiento de producto

Definir una interfaz:

    ProductRecognitionProvider
      recognize(image or barcode or receipt)
      returns candidates, extractedFields, confidence

Reglas:

- el usuario confirma;
- no se crea identificación fuerte por una foto;
- consentimiento antes de enviar imágenes a terceros;
- eliminación o retención documentada;
- proveedor simulado en desarrollo;
- fallback manual siempre disponible.

## 11. Arquitectura de aplicación

### 11.1 Capas

- UI por plataforma;
- casos de uso;
- dominio;
- repositorios;
- cliente Supabase y adaptadores externos;
- infraestructura.

Los componentes no contienen reglas de transferencia, autorización o valoración.

### 11.2 Datos y estado

- TanStack Query para estado de servidor.
- React Hook Form para formularios.
- Zod como contrato de entrada y salida.
- Estado local mínimo para navegación y borradores.
- Optimistic updates solo en operaciones reversibles.
- No aplicar optimistic update a transferencia, robo o cambio de permisos.

### 11.3 Tipos

- Generar tipos de base de datos desde Supabase.
- No editar manualmente el archivo generado.
- Mapear filas de persistencia a entidades de dominio.
- Compartir schemas de dominio entre web, móvil y servidor.
- Evitar any.

### 11.4 Fechas, moneda e idioma

- UTC en persistencia.
- Zona del usuario para presentación.
- Español como idioma inicial.
- Arquitectura preparada para i18n.
- EUR como moneda inicial, sin asumirla globalmente.
- Intl para formato.
- Textos de interfaz fuera de componentes cuando sea razonable.

### 11.5 Rendimiento

- paginación por cursor para objetos y actividad;
- índices en space_id, item_id, estados y fechas;
- no usar SELECT * en rutas críticas;
- miniaturas y tamaños responsive;
- lazy loading;
- FlashList en móvil para bóvedas grandes;
- Server Components para carga inicial web;
- evitar suscripciones Realtime globales;
- caché con invalidación explícita.

### 11.6 Observabilidad

- errores estructurados sin datos sensibles;
- correlation ID en operaciones críticas;
- auditoría separada de analytics;
- métricas de latencia, error y éxito;
- alertas para fallos de transferencia, subida y notificación;
- consentimiento para analytics de producto.

## 12. Plan de implementación para Codex

### Hito 0 — Fundaciones

Entregables:

- monorepo;
- apps web y mobile ejecutables;
- paquetes compartidos;
- TypeScript estricto;
- lint, format, test y build;
- variables de entorno documentadas;
- Supabase local;
- CI;
- ADR inicial de arquitectura.

Criterio de salida:

- una orden levanta web, móvil y servicios locales;
- el repositorio pasa todas las comprobaciones;
- no existen secretos confirmados.

### Hito 1 — Design system y prototipo funcional

Entregables:

- tokens compartidos;
- Manrope;
- iconos Lucide;
- ui-web y ui-mobile;
- Home personal web;
- Home personal móvil;
- pantalla de Bóveda;
- detalle de objeto;
- alta guiada con datos seed;
- selector personal o empresa;
- modo empresa estático diferenciado.

Criterio de salida:

- la web personal no parece un dashboard;
- el móvil no presenta cards anidadas;
- el botón Añadir no tapa contenido;
- ambas plataformas comparten identidad;
- navegación, formularios y estados funcionan con datos locales tipados.

### Hito 2 — Auth, espacios y seguridad base

Entregables:

- Supabase Auth;
- perfiles;
- espacios;
- miembros;
- creación automática de espacio personal;
- selector de espacio;
- migraciones;
- RLS y tests;
- Storage privado inicial.

Criterio de salida:

- dos usuarios no pueden acceder a datos cruzados;
- un usuario puede cambiar de espacio sin mezclar datos;
- rutas privadas y sesión funcionan en web y móvil.

### Hito 3 — Objeto vertical completo

Entregables:

- producto canónico;
- unidad;
- fotografías;
- campos por categoría;
- documento;
- garantía;
- valor manual;
- búsqueda y filtros;
- Home conectado a datos reales;
- borrador de alta.

Criterio de salida:

- el usuario añade, consulta, edita, archiva y busca un objeto;
- puede adjuntar una foto y un documento privado;
- el Home recalcula sus resúmenes.

### Hito 4 — Privacidad y publicación

Entregables:

- perfil;
- colecciones;
- item_publications;
- selector de campos visibles;
- preview pública;
- enlace revocable;
- solicitudes de interés.

Criterio de salida:

- un objeto privado no aparece públicamente;
- solo los campos marcados se publican;
- revocar el enlace invalida el acceso;
- no existen valores, seriales ni documentos en respuestas públicas.

### Hito 5 — Préstamo y transferencia

Entregables:

- estados y eventos de préstamo;
- estados y eventos de transferencia;
- invitaciones;
- confirmaciones;
- operación transaccional;
- recibos;
- actividad;
- notificaciones.

Criterio de salida:

- el préstamo conserva titularidad;
- la transferencia cambia titularidad una sola vez;
- el antiguo propietario pierde acceso;
- los tests cubren concurrencia e idempotencia.

### Hito 6 — Confianza, pérdida y robo

Entregables:

- identificadores privados;
- HMAC de coincidencia;
- evidencias;
- niveles de confianza;
- reportes;
- conflictos;
- moderación básica;
- bloqueos internos.

Criterio de salida:

- un reporte activo bloquea venta y transferencia;
- un posible match no revela datos;
- se puede resolver un falso positivo;
- el ID interno no se presenta como propiedad verificada.

### Hito 7 — Empresa

Entregables:

- dashboard empresarial;
- roles ampliados;
- asignaciones;
- ubicaciones;
- check-in y check-out;
- mantenimiento;
- importación y exportación;
- acciones masivas;
- informes.

Criterio de salida:

- la densidad aumenta sin romper los tokens de marca;
- los permisos empresariales están cubiertos por RLS;
- la experiencia personal sigue intacta.

### Hito 8 — Endurecimiento y beta

Entregables:

- accesibilidad;
- rendimiento;
- observabilidad;
- backups y recuperación;
- rate limits;
- escaneo de documentos;
- revisión de seguridad;
- builds de TestFlight y Android;
- plan de migración y rollback;
- textos legales revisables.

## 13. Pruebas y calidad

### 13.1 Herramientas

- Vitest para unidades y dominio.
- Testing Library para componentes.
- Playwright para flujos web.
- React Native Testing Library para móvil.
- Maestro o herramienta E2E estable y compatible para recorridos móviles.
- pgTAP o pruebas SQL para RLS y funciones.
- Supabase local para integración.

### 13.2 Pirámide

Prioridad:

1. Reglas de dominio.
2. RLS y funciones transaccionales.
3. Repositorios.
4. Componentes críticos.
5. Flujos E2E esenciales.

### 13.3 Flujos E2E obligatorios

- crear cuenta y espacio;
- añadir objeto manual y con foto;
- editar valor;
- adjuntar factura;
- publicar campos seleccionados;
- revocar publicación;
- prestar y devolver;
- transferir entre dos cuentas;
- marcar robo;
- intentar transferencia bloqueada;
- resolver conflicto;
- cambiar a espacio empresa;
- asignar objeto a miembro.

### 13.4 Accesibilidad

- WCAG 2.2 AA;
- foco visible;
- navegación completa por teclado en web;
- etiquetas accesibles;
- VoiceOver y TalkBack;
- tamaños táctiles mínimos;
- Dynamic Type cuando sea viable;
- contraste;
- reduced motion;
- mensajes de error vinculados al campo.

### 13.5 Presupuestos orientativos

Web personal:

- evitar JavaScript de cliente innecesario;
- LCP objetivo menor de 2,5 s en condiciones razonables;
- CLS menor de 0,1;
- imágenes optimizadas.

Móvil:

- listas fluidas;
- no bloquear el hilo JS con procesamiento de imagen;
- progreso visible en subidas;
- reintento seguro;
- borradores recuperables.

## 14. Datos de demostración

Crear seed coherente para Alex:

- patrimonio estimado: 12.480 €;
- 86 objetos;
- 4 garantías;
- 3 préstamos;
- 840 € de valor dormido;
- PlayStation 5 transferida;
- Canon EOS R6 prestada a Marta;
- MacBook Pro con garantía;
- categorías Tecnología, Hogar y Fotografía.

Los datos demo:

- se identifican claramente;
- no se mezclan con producción;
- pueden restablecerse;
- incluyen dos usuarios, dos espacios y un negocio para probar RLS.

## 15. Monetización preparada, no forzada

Planes como hipótesis configurables:

| Plan       | Hipótesis                                                            |
| ---------- | -------------------------------------------------------------------- |
| Gratis     | 20–30 objetos, pasaportes básicos, perfil, préstamo y transferencia  |
| Plus       | Más objetos, documentos, valoración, alertas, círculos y exportación |
| Pro        | Espacio profesional, asignaciones, informes y soporte                |
| Equipo     | Miembros, roles, ubicaciones, operaciones e integraciones            |
| Protección | Tarifa opcional de una operación protegida mediante proveedor        |

Reglas:

- no codificar límites en componentes;
- usar tabla de entitlements o configuración;
- no bloquear exportación y eliminación;
- no vender datos;
- no mostrar anuncios invasivos;
- no integrar pagos hasta completar análisis legal y elegir proveedor.

## 16. Métricas de producto

Métrica norte:

**Objetos activos que generan al menos una acción útil al mes.**

Eventos:

- item_draft_started;
- item_created;
- item_identified;
- document_added;
- value_updated;
- publication_created;
- share_opened;
- interest_requested;
- loan_started;
- loan_returned;
- transfer_started;
- transfer_completed;
- theft_report_created;
- conflict_resolved.

No enviar a analytics:

- nombre libre del objeto;
- imágenes;
- documentos;
- seriales;
- ubicación;
- precio exacto de un objeto individual;
- notas;
- destinatarios.

## 17. Variables de entorno

Crear .env.example sin valores reales.

Web:

    NEXT_PUBLIC_SUPABASE_URL=
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
    SUPABASE_SECRET_KEY=
    APP_BASE_URL=http://localhost:3000

Móvil:

    EXPO_PUBLIC_SUPABASE_URL=
    EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
    EXPO_PUBLIC_WEB_URL=

Proveedores futuros:

    PRODUCT_RECOGNITION_PROVIDER=demo
    VALUATION_PROVIDER=manual
    NOTIFICATION_PROVIDER=local

Toda clave privilegiada es server-only. Verificar la nomenclatura vigente de Supabase
antes de implementar y no exponer una variable por llevar prefijo público.

### 17.1 Inicio rápido del prototipo

Requisitos:

- Node.js 22.13 o posterior y anterior a 25;
- pnpm 11.7.0 mediante Corepack;
- Docker Desktop únicamente para levantar Supabase local y ejecutar pgTAP.

Preparación inicial:

    corepack enable
    corepack prepare pnpm@11.7.0 --activate
    pnpm install --frozen-lockfile

El Hito 1 utiliza datos locales de demostración y no necesita claves. Se puede copiar
`.env.example` a `.env` para dejar preparados los valores locales de los hitos
posteriores.

Arranque por superficie:

    pnpm dev:web
    pnpm dev:mobile

La web personal queda en `http://localhost:3000/app` y el modo empresa en
`http://localhost:3000/business`. Expo muestra en la terminal las opciones para abrir la
app en navegador, emulador o dispositivo. Los objetos añadidos se guardan en
`localStorage` en web y AsyncStorage en móvil; Perfil permite restablecer los datos demo.

Para levantar web, móvil y Supabase con una sola orden, iniciar antes Docker Desktop y
ejecutar:

    pnpm dev

Comprobaciones principales:

    pnpm check
    pnpm test:e2e
    pnpm db:test

## 18. Scripts esperados

En raíz:

    pnpm dev
    pnpm dev:web
    pnpm dev:mobile
    pnpm lint
    pnpm typecheck
    pnpm test
    pnpm test:e2e
    pnpm build
    pnpm db:start
    pnpm db:reset
    pnpm db:test
    pnpm db:types

Cada script debe documentarse y fallar con un mensaje claro.

## 19. Criterios globales de aceptación

El producto cumple esta especificación cuando:

- web, iOS y Android comparten marca y dominio;
- personal y empresa se distinguen por densidad, no por identidad;
- el modo personal es comprensible sin formación;
- añadir un objeto manualmente requiere pocos pasos;
- ningún dato se publica sin consentimiento explícito;
- una transferencia es segura, idempotente y auditable;
- un préstamo no cambia titularidad;
- un objeto robado no puede venderse o transferirse dentro de la plataforma mientras el
  reporte esté activo;
- los posibles duplicados abren revisión sin acusación automática;
- el antiguo propietario pierde acceso tras transferir;
- la app no promete verificar lo que no puede demostrar;
- RLS impide acceso cruzado;
- documentos e identificadores permanecen privados;
- todas las pantallas tienen carga, vacío, error y reintento;
- builds, tipos y pruebas pasan;
- la documentación permite a otra persona ejecutar el proyecto.

## 20. Definición de terminado por funcionalidad

Una función no está terminada hasta incluir:

- UI web cuando aplique;
- UI móvil cuando aplique;
- reglas de dominio;
- persistencia y migración;
- autorización;
- estados de carga, vacío, éxito y error;
- accesibilidad;
- analytics saneado si procede;
- pruebas;
- documentación;
- rollback o migración segura cuando afecte datos.

## 21. Protocolo ante decisiones ambiguas

Codex debe decidir sin bloquearse cuando la elección sea reversible y de bajo riesgo. Debe
detenerse y pedir dirección cuando la decisión:

- publique datos;
- cambie titularidad;
- implique pagos;
- envíe mensajes a terceros;
- elimine datos;
- introduzca un proveedor con coste;
- cambie el alcance del MVP;
- requiera una promesa legal o de seguridad.

Toda decisión arquitectónica duradera debe quedar en un ADR con:

- contexto;
- opciones;
- decisión;
- consecuencias;
- forma de revertir.

## 22. Referencias técnicas oficiales

Comprobar estas fuentes antes de instalar o actualizar:

- Next.js: https://nextjs.org/docs
- Expo: https://docs.expo.dev/
- Expo Router: https://docs.expo.dev/router/introduction/
- Expo SecureStore: https://docs.expo.dev/versions/latest/sdk/securestore/
- Expo LocalAuthentication:
  https://docs.expo.dev/versions/latest/sdk/local-authentication/
- shadcn/ui: https://ui.shadcn.com/docs
- Radix Primitives: https://www.radix-ui.com/primitives/docs/overview/introduction
- Tailwind CSS: https://tailwindcss.com/docs
- NativeWind: https://www.nativewind.dev/
- React Native Reusables: https://reactnativereusables.com/
- React Native Reanimated: https://docs.swmansion.com/react-native-reanimated/
- Gorhom Bottom Sheet: https://gorhom.dev/react-native-bottom-sheet/
- Lucide React Native: https://lucide.dev/guide/packages/lucide-react-native
- TanStack Query: https://tanstack.com/query/latest/docs
- Supabase: https://supabase.com/docs
- Supabase security: https://supabase.com/docs/guides/security/product-security
- Supabase RLS: https://supabase.com/docs/guides/database/postgres/row-level-security
- Supabase API security: https://supabase.com/docs/guides/api/securing-your-api

Instantánea de compatibilidad al redactar, 11 de julio de 2026:

- La documentación de Next.js muestra la rama estable 16.
- La documentación de Expo muestra SDK 57 como estable.
- Tailwind CSS muestra la rama estable 4.
- NativeWind anuncia v5 como prerelease; no adoptarla sin ADR.

Estas referencias no sustituyen comprobar la compatibilidad exacta en el momento de
instalar.

## 23. Estado de implementación

| Hito                         | Estado    | Notas                                                                                                                                                                                                                                                                                                    |
| ---------------------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0. Fundaciones               | En cierre | Monorepo, scripts, CI, Supabase local y ADR implementados. `pnpm check` pasa; falta ejecutar pgTAP con Docker y validar una sesión nativa.                                                                                                                                                               |
| 1. Design system y prototipo | En cierre | Web y móvil comparten tokens, seed, navegación, alta, persistencia local, detalle, selector y modo empresa. E2E web y revisión visual pasan; falta smoke en dispositivo o emulador nativo.                                                                                                               |
| 2. Auth y espacios           | En cierre | Proyecto remoto conectado; registro, contraseña, recuperación, magic link, sesiones web/Expo, selector real y creación/cambio de empresa implementados. Las 19 pruebas pgTAP, RLS, Storage privado y tipos generados están verificados. Falta validar el deep link en dispositivo y dos sesiones reales. |
| 3. Objeto vertical           | Pendiente |                                                                                                                                                                                                                                                                                                          |
| 4. Privacidad y publicación  | Pendiente |                                                                                                                                                                                                                                                                                                          |
| 5. Préstamo y transferencia  | Pendiente |                                                                                                                                                                                                                                                                                                          |
| 6. Confianza y robo          | Pendiente |                                                                                                                                                                                                                                                                                                          |
| 7. Empresa                   | Pendiente |                                                                                                                                                                                                                                                                                                          |
| 8. Beta y endurecimiento     | Pendiente |                                                                                                                                                                                                                                                                                                          |

### Verificación del 12 de julio de 2026

- `pnpm check`: formato, lint, TypeScript estricto, pruebas unitarias y builds web/móvil
  correctos.
- `pnpm test:e2e`: seis recorridos desktop/mobile-web y comprobaciones axe correctos.
- Revisión renderizada: Home personal en 1440 px y 390 px, y empresa en ambas anchuras,
  sin errores de consola.
- Supabase CLI 2.109.1 y `supabase/config.toml` válidos; el smoke pgTAP queda bloqueado
  porque este equipo no dispone de Docker Desktop ni del daemon `docker_engine`.
- El export de Expo web es correcto. La ejecución Android/iOS queda pendiente de un
  emulador o dispositivo; iOS requiere además un host macOS para el simulador nativo.
- Hito 2 incorpora una migración versionada y 19 comprobaciones pgTAP de aislamiento,
  roles y Storage. Las migraciones y pruebas se han ejecutado contra el proyecto remoto
  `MyThings`; los clientes usan una clave publicable y conservan el fallback explícito a
  la demo.
- La web permite registro, acceso con contraseña, recuperación PKCE y magic link
  alternativo. También permite crear espacios empresariales mediante el RPC autorizado y
  cambiar entre los espacios reales de la cuenta. La suite contiene 47 pruebas unitarias.
- Expo comparte la cuenta real, protege sus rutas, persiste la sesión, procesa deep links
  de confirmación/recuperación y permite crear o cambiar espacios. La configuración y la
  prueba manual están documentadas en `docs/mobile-auth.md`.
- La pasada de rendimiento y acabado reduce el bundle web de Expo de 4.622.508 a 2.013.023
  bytes (−56,45 %) mediante imports directos de iconos y evitando cargar un runtime de
  animación para efectos que resuelve `Animated`. Las fuentes incluidas bajan de unos
  662,5 a 378,4 KiB (−43 %) y las listas de la bóveda evitan renderizados repetidos.
- La cabecera web, la navegación inferior móvil y las tarjetas de patrimonio incorporan
  estados activos, feedback de interacción y movimiento respetuoso con
  `prefers-reduced-motion`. La gráfica móvil comparte los periodos 1M/6M/1A y la
  interacción por puntos de la versión web.

## 24. Primera tarea para Codex

Si el repositorio está vacío:

1. Crea el monorepo descrito en el Hito 0.
2. Documenta las versiones estables elegidas.
3. Configura tokens y primitives.
4. Implementa primero el Home personal web y el Home personal móvil con seed tipado.
5. Implementa después Bóveda, alta manual y detalle de objeto.
6. No conectes reconocimiento, valoración externa, pagos ni marketplace real todavía.
7. Ejecuta todas las comprobaciones y presenta el resultado.

Si el repositorio ya contiene código:

1. Audítalo contra este README.
2. No lo reescribas sin necesidad.
3. Identifica el primer hito incompleto.
4. Propón la migración mínima.
5. Continúa desde ahí.

---

**Recordatorio final:** el valor diferencial no es almacenar más campos. Es crear una
identidad útil y privada para cada objeto, mantenerla durante su vida y transferirla con
honestidad sobre lo que está —y no está— verificado.
