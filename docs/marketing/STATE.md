# MarketCorp · estado incremental · 2027-01-02

- Base acreditada: 11/24 hitos (45,8 %). No se cambió el denominador ni se acreditaron nuevos hitos externos.
- Producción main d4ee002 conservada. Rama growth-preview-20270102: rediseño aislado, preview con OTP simulado, 27 países y 11 idiomas. CI previa compiló y validó; el check de Workers Builds falló y no acredita despliegue de Worker.
- Investigación: INTELLIGENCE.md documenta fuentes públicas y limitaciones. Sin datos verificados de conversión, series Trends ni audiencias privadas.
- Nueve perfiles aplicados en tareas especializadas coordinadas, máximo dos concurrentes; once skills reconocidas previamente por Codex 0.180.0. No se acredita invocación de los perfiles TOML por el CLI del usuario.
- Creatividades: 6 videos verticales, 3 horizontales, 4 carruseles de 6 láminas, 8 estáticos y 3 miniaturas locales. JPEG, AVI/MJPEG sin audio y SRT. Verificación de estructura de archivos correcta; falta revisión humana, voz autorizada y transcodificación a MP4 según plataforma.
- Plantillas locales de campañas PAUSED, dashboard y monitor de agregados. No se crearon campañas en plataformas ni se autorizó gasto.
- Notion: fetch del centro 4475f837705b80908439d21d09f3bdf1 devuelve object_not_found. No se crearon centros alternativos. Cola local en NOTION-SYNC.md.
- IREV: conexión HTTP 200 histórica; falta registro BR autorizado completo y confirmación remota. No se repitió GET ni se ejecutó POST. Token intacto.
- Pendientes: acceso al centro Notion, validación IREV, identidad/licencias y clasificación de oferta, aprobación jurídica y de plataforma, revisión de creatividades, controles de producción y autorización de lanzamiento.
- Rama de preview f91a44b: Cloudflare Pages y validación GitHub Actions finalizaron correctamente. El check automático Workers Builds falló; no se cambió código de Worker. Dashboard y biblioteca visual disponibles en /growth-dashboard.html y /growth-studio.html.
- Verificados localmente 9 contenedores AVI, 35 JPEG y 9 SRT; el monitor se validó con un agregado sintético separado de producción. Los costos y KPI reales siguen sin importar.

## 2027-01-02 · Privacidad y verificación TikTok

Ticket 4654386: último estado conocido en espera de asignación; sin confirmación de causa ni de aceptación de documentos para persona física. La guía oficial permite editar información de verificación según permisos; no acredita que el contrato haya fallado por el tipo Business. Pendiente respuesta de soporte. No se cambiaron tipo de cuenta ni activos.

Se prepara control de acceso de Pages para Creative Studio y dashboard mediante JWT de Cloudflare Access. Requiere configurar una aplicación Access y las variables CF_ACCESS_TEAM_DOMAIN y CF_ACCESS_AUD; sin ellas las rutas protegidas deniegan acceso. Validación local de firma, caducidad y audiencia realizada. No se acredita despliegue ni configuración de Access en producción. Hitos: 11/24 (45,8 %).

- Privacidad: guardas Pages para Studio y dashboard añadidas al commit 5358817bf8f3df6ace16970165a5e11461c2d89f; prueba local de JWT correcta. GitHub Actions 53318847433 completó correctamente. Falta configurar Cloudflare Access y verificar acceso en el preview desplegado. Producción sin modificar.
- No se pudo actualizar el ticket ni Notion desde las conexiones disponibles. Google y X sin cambios; ocho locuciones pendientes. Sin nuevos hitos acreditados.
