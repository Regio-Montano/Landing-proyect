# Puertas de integración · 2027-01-02

Fuentes: STATE.md e INFRASTRUCTURE.md del registro histórico local y [contexto](CONTEXT.md). La vista previa usa simulación: no acredita entrega. No guardar secretos ni datos personales en este registro.

| Flujo | Evidencia disponible | Puerta pendiente |
| --- | --- | --- |
| Pages / Worker | Producción Pages d4ee002 y Worker 489d6fa8 según estado previo; rollback Pages 6178069 | Verificar versión activa antes de cambios. El check automático del Worker en la rama preview falló; no acredita despliegue. |
| OTP / D1 | Simulación histórica; D1 vinculada según índice | No hay nueva prueba real acreditada. Verificar persistencia de fecha original, país declarado, idioma, GEO comercial, IDs, UTM, consentimiento y estado OTP. |
| Make EU1 | GET autenticado histórico 200; escenario 9554505 reportado inactivo | Confirmar estado, IP de salida y guardas en configuración segura. No activar entrega comercial. |
| Notion | Conector sin acceso al centro 4475f837705b80908439d21d09f3bdf1 | Conceder acceso a la página correcta; hacer upsert por ID estable, preservar fecha y atribución. No duplicar CRM. |
| IREV | GET 200 histórico no acredita aceptación de lead | Jane/Lee deben confirmar fixture BR, IP de origen, atribución, whitelist y autorización de prueba. Conservar token; verificar respuesta y lead_uuid únicamente tras autorización. |
| WhatsApp / correo | Sin evidencia nueva de entrega | Confirmar consentimiento y recibos independientes; no elevar a USD 20 por simple envío. |

## Lista operativa

1. Revisar que cada evento tenga ID estable y fecha UTC original. Conservar fuente, campaña, subcampaña, anuncio, formulario, funnel y UTM disponibles; desconocido queda vacío.
2. Verificar OTP antes de clasificar USD 14; USD 5 requiere formulario nativo; USD 20 requiere OTP, WhatsApp y correo con evidencia individual. No inferir aceptación IREV.
3. Mantener reserva persistente D1 antes del POST, clave idempotente y registro de intento sin secretos. Bloquear POST idéntico durante dos minutos.
4. En timeout o respuesta ambigua, marcar pendiente de conciliación. Consultar por ventana UTC y `is_test=true` en prueba autorizada; máximo diez GET por tres segundos. No reintentar hasta resolver ambigüedad.
5. Tras autorización y fixture completo, usar Make EU1, verificar HTTP y lead_uuid, registrar request ID si existe y conciliar recepción con Jane. No confundir éxito de conexión con aceptación.
6. Sincronizar Notion por ID estable y reintentar actualizaciones de forma idempotente. Registrar fallos y estado de entrega sin exponer contactos en evidencias.
7. Para cambios sensibles conservar versión previa, migración reversible y ruta de rollback; solicitar aprobación antes de producción. No activar campañas, gastos ni envíos comerciales.
