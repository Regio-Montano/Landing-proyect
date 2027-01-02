# Aceptación UX · preview Growth

Revisión de código del prototipo aislado, 2027-01-02. Los criterios pendientes no acreditan disponibilidad comercial ni aprobación de producción.

| Área | Evidencia disponible | Criterio de aceptación pendiente |
| --- | --- | --- |
| Navegación | CTA desplaza y enfoca la sección de registro; selector persistente. | Recorrer con Tab/Shift+Tab y Enter; foco visible en cada control y tras cada paso. |
| Móvil | CSS apila columnas a 780 px y oculta el arte decorativo; controles de entrada de al menos 46 px en CSS de Growth. | Probar 320, 375, 768, 1024 y 1440 px, zoom al 200%, sin desbordamiento horizontal ni campos tapados. |
| Formularios | Etiquetas asociadas a nombre, correo y teléfono; OTP con autocomplete y alertas para errores; validación HTML y teléfono. | Probar teclado y lector de pantalla, selector telefónico y retorno de foco tras cambios de pregunta/OTP; anunciar errores y éxito. |
| Consentimiento | Casillas independientes inicialmente desmarcadas; procesamiento obligatorio, publicidad opcional; enlace de privacidad y casillas inmediatamente antes del botón. | Verificar enlace y texto legal local, consentimiento rechazado sin publicidad y ausencia de rastreadores opcionales antes de consentir. |
| Idioma y RTL | Dirección y atributo lang se actualizan; pruebas de mercados, traducciones y RTL en CI. CSS usa propiedades lógicas en varios controles. | Revisar árabe y textos largos con lector de pantalla y selector telefónico; comprobar que controles externos respetan RTL. |
| Rendimiento | Imágenes JPEG decorativas con dimensiones declaradas; en móvil ocultas mediante CSS. No hay medición de campo acreditada. | Medir LCP, INP y CLS en móvil y escritorio; verificar descarga real de imágenes ocultas y peso JS. Objetivos de referencia: LCP ≤2,5 s, INP ≤200 ms, CLS ≤0,1. |
| Privacidad de prueba | PREVIEW_ONLY impide envío OTP y persistencia en la ruta de preview; código simulado 000000. | Inspeccionar Network en preview al recorrer todo el flujo: cero solicitudes de envío y cero conversiones reales. No validar producción con datos ficticios. |

No se acredita conformidad WCAG ni mejoras de conversión sin pruebas con usuarios y métricas reales. Verificar contraste de texto y estados, tamaño de objetivos, movimiento reducido y errores antes de aprobar lanzamiento.
