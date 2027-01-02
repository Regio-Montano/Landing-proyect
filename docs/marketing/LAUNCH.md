# Checklist de lanzamiento

Estado: preparación parcial. Sin autorización de gasto, publicación ni envío comercial. Las casillas indican evidencia de esta lista, no hitos adicionales de los 24 originales.

## Evidencia disponible

- [x] Rama y preview aislados; build y pruebas locales de mercados y atribución en GitHub Actions. Consultar STATE.md y PREVIEW.md.
- [x] GET autenticado IREV histórico HTTP 200; no acredita aceptación de POST.
- [ ] Validar que la versión y guardas desplegadas coinciden con el código aprobado y conservar rollback.

## Puertas pendientes

- [ ] Obtener de Jane y Lee registro BR autorizado completo, atribución, IP de origen y confirmación de whitelist Make EU1. No inventar datos.
- [ ] Ejecutar una sola prueba autorizada en Make EU1, comprobar HTTP, request ID, lead_uuid y conciliación; limitar GET. Mantener envíos comerciales bloqueados.
- [ ] Confirmar OTP real y persistencia D1, deduplicación, recuperación, sincronización Notion y evidencias de WhatsApp/correo según producto. Evitar pruebas con coste sin autorización.
- [ ] Confirmar acceso al centro Notion 4475f837705b80908439d21d09f3bdf1; no duplicar centro ni CRM.
- [ ] Confirmar rotación segura de TWILIO_AUTH_TOKEN y NOTION_TOKEN si estuvieron expuestos; verificar consumidores antes de revocar.
- [ ] Verificar identidad y contacto corporativo operativo, aviso y consentimientos, acuerdos de transferencia, permisos del anunciante y revisión legal por mercado.
- [ ] Revisar activos, permisos, formularios, píxeles y eventos por plataforma sin activar campañas. Definir presupuesto y límites con aprobación expresa.
- [ ] Revisar calidad por producto USD 5/14/20; no promover sin evidencia de cada verificación.
- [ ] Aprobar lanzamiento explícitamente después de las pruebas externas y controles anteriores.

## Rollback y seguimiento

Conservar main y versiones anteriores; revertir solo mediante procedimiento aprobado. Ante fallos bloquear entrega, conciliar solicitudes ambiguas antes de reintentar y registrar errores sin secretos. Hitos originales: 11/24 (45,8 %) según última evidencia; no recalcular por documentos preparados.
