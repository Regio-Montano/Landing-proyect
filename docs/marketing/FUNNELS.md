# Embudos y contrato de eventos

Diseño operativo propuesto. Los eventos se deben contrastar con el esquema desplegado; no acredita entregas ni campañas activas.

## Recorrido

| Etapa | Entrada → salida | Responsable | Error o abandono |
|---|---|---|---|
| Descubrimiento | Anuncio contextual → visita con UTM disponibles | Plataforma / landing | Conservar solo atribución recibida; ausencia explícita |
| Consideración | Información y riesgos → registro voluntario | Landing / formulario nativo | Mostrar aviso y contacto; no registrar consentimiento por defecto |
| Registro | Campos y consentimiento requerido → registro pendiente | Worker / plataforma | Validar campos; reintento idempotente, sin crear otro lead |
| Verificación | Solicitud OTP → evidencia de validación | Twilio / Worker | Código inválido o vencido: informar y respetar límites; nunca registrar el código |
| Seguimiento | Consentimiento aplicable → mensajes autorizados | Automatización | Reintentar solo con clave idempotente y límites; conservar estado por canal |
| Persistencia | Registro durable → réplica CRM | D1 / Make / Notion | Cola durable, conciliación y reintento sin duplicar |
| Entrega | Lead elegible → aceptación explícita | Make EU1 / IREV | Bloqueado hasta prueba autorizada y lanzamiento; conciliar respuestas ambiguas |

## Productos

| Producto | Requisitos de evidencia |
|---|---|
| P5 / USD 5 | Formulario nativo recibido y consentimiento verificable |
| P14 / USD 14 | Landing y OTP aprobado con evidencia |
| P20 / USD 20 | Landing, OTP aprobado, WhatsApp y correo verificados según contrato comercial |

No elevar por envío de mensaje sin evidencia de la verificación requerida. Separar país detectado, declarado, idioma y GEO comercial autorizado.

## Eventos y trazabilidad

Nombres propuestos: landing_view, form_start, form_submit, otp_requested, otp_verified, whatsapp_verified, email_verified, crm_synced, delivery_accepted, delivery_rejected. Eventos de medición sujetos a consentimiento; los operativos indispensables tienen su propia base y retención.

Cada transición usa identificador estable de registro, hora original UTC y hora del evento; conservar plataforma, campaña, subcampaña, anuncio, formulario, funnel y UTM solo si existen. Mantener estado comercial, estado OTP, evidencias por canal y estado IREV. No enviar datos personales a píxeles ni registrar códigos, tokens o secretos. Registrar consentimiento, versión, momento y finalidad por separado.

## Puertas de entrega

Validar esquema y autorización GEO; aplicar deduplicación persistente y bloqueo por registro antes de POST. Mantener identificadores de campaña reales para aff_sub, aff_sub2 y aff_sub3; no inventarlos. En timeout o respuesta ambigua, consultar y conciliar antes de reintentar. Respetar límite GET de 10 solicitudes por 3 segundos y no repetir POST idéntico en dos minutos. Guardar request ID y lead_uuid cuando existan, sin secretos. Prueba BR solo con datos autorizados e is_test=true; envío comercial bloqueado hasta autorización.

## Medición

Tasas por cohorte: formularios completados/iniciados, OTP aprobados/solicitados, leads aceptados/enviados y FTD/aceptados. Identificar abandonos por etapa y distinguir eventos observados de entregas confirmadas. Sin datos suficientes, mostrar «sin datos».
