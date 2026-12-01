# Tropicana: publicar web y API de conversiones

El código de la API ya está en `apps/vite/netlify/functions/meta-capi.mjs`. Esta copia agrega `netlify.toml` en la raíz para que Netlify encuentre la carpeta de Functions cuando compila desde la raíz del proyecto.

## Publicar

1. Descomprime este ZIP. La carpeta resultante debe contener directamente `netlify.toml`, `package.json`, `pnpm-lock.yaml`, `apps/` y `packages/`.
2. En el proyecto **somostropicana** de Netlify, deja **Base directory** vacío; no sobrescribas el comando de build, el directorio de publicación ni el de Functions en la interfaz. Usa el `netlify.toml` de la raíz.
3. Crea `META_CAPI_ACCESS_TOKEN` en **Environment variables** de Netlify, con alcance **Functions**. Su valor es el token generado para el conjunto de datos `2127467711467756` en el Administrador de eventos de Meta. No lo pongas en código, en el ZIP ni en un mensaje.
4. Publica desde la raíz descomprimida con **Git conectado a Netlify** o **Netlify CLI**. Arrastrar el ZIP a Netlify Drop publicó antes la web estática, pero no la Function. Para la CLI: instala la CLI oficial, inicia sesión, ejecuta `netlify link` y elige el proyecto existente `somostropicana`; luego `netlify deploy --build` para vista previa y, cuando la compruebes, `netlify deploy --build --prod`.
5. En Netlify > Functions comprueba que aparece `meta-capi`. Una visita GET a `https://somostropicana.shop/.netlify/functions/meta-capi` debe responder JSON de error de método (405), no `index.html` ni 404.
6. En Meta > Eventos de prueba, haz un clic de carrito y otro de WhatsApp. Comprueba los eventos del navegador y servidor con el mismo ID, y la deduplicación. La tienda no debe emitir `Purchase` por abrir WhatsApp.

Si la CLI pide autenticar, hazlo en tu navegador; no compartas el token de acceso conmigo ni con Firefly.
