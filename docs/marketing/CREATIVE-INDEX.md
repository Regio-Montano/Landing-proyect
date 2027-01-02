# Biblioteca creativa · Brasil

Fuentes editables: `creative/Studio.cs`, `creative/assets/*.jpg`. Guiones y evidencia: CREATIVES.md, COPY.md, INTELLIGENCE.md.

Inventario: 6 reels verticales (15 y 20 segundos), 3 videos horizontales (15 segundos), 4 carruseles de 6 láminas, 8 estáticos y 3 miniaturas. Formatos locales AVI/MJPEG, JPEG, SRT. Los videos son piezas gráficas sin voz; revisar compatibilidad y transcodificar a MP4/H.264 antes de publicar. No se afirma rendimiento comercial.

Vista de imágenes en [Creative Studio](/growth-studio.html). Los JPEG publicados en la rama están en public/growth-studio; los videos se entregan en el paquete local.

En Windows con System.Drawing, ejecutar el código C# mediante PowerShell autorizado por la política local: `Add-Type -Path ./creative/Studio.cs -ReferencedAssemblies System.Drawing`, seguido de `[Studio]::Run((Resolve-Path ./creative).Path,$false)` para imágenes o `$true` para videos. `node creative/package.cjs` crea subtítulos e inventario; `node creative/verify.cjs` verifica contenedores. Los AVI se entregan localmente; las fuentes permiten regenerarlos.

Antes de usar: confirmar naturaleza de oferta y destinatario, licencias, texto legal y aprobaciones de cada plataforma. Ninguna pieza está autorizada para publicación.
