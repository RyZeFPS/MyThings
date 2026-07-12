# Autenticación móvil y enlaces profundos

La aplicación Expo utiliza la misma cuenta y las mismas políticas RLS que la web. La
sesión se persiste en AsyncStorage y los enlaces de confirmación, magic link y
recuperación se procesan dentro de Expo Router sin registrar ni mostrar los tokens.

## Redirect URLs necesarias en Supabase

En el Dashboard del proyecto `MyThings`, abre **Authentication > URL Configuration** y
añade estas entradas a **Redirect URLs**:

```text
mis-cosas-demo://**
exp://**
http://localhost:8081/**
```

- `mis-cosas-demo://**` corresponde a una development build o aplicación instalada.
- `exp://**` permite probar el retorno desde Expo Go; la URL concreta cambia según la red
  o el túnel.
- `http://localhost:8081/**` cubre la compilación web de la aplicación móvil.

Para producción se sustituirá el esquema provisional y se configurarán Universal Links o
App Links con el dominio definitivo. Expo recomienda no depender de una URL de Expo Go
como callback estable para una aplicación publicada.

## Prueba manual mínima

1. Abrir la app sin sesión y comprobar que aparece `/auth`.
2. Entrar con la misma cuenta de la web.
3. Verificar en Perfil el nombre y el espacio personal reales.
4. Crear una empresa, comprobar que se abre su panel y volver al espacio personal.
5. Cerrar sesión y confirmar que las pestañas privadas dejan de estar accesibles.
6. Solicitar recuperación, abrir el correo en el dispositivo, guardar la contraseña y
   volver a iniciar sesión.

Los objetos continúan siendo datos locales de demostración hasta Hito 3; la etiqueta se
mantiene visible aunque la identidad y los espacios ya sean reales.
