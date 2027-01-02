# KPIs de operación

Estado: diccionario preparado; no contiene métricas observadas de campañas. Fuente: plataforma para medios, D1 para eventos únicos, IREV para aceptación y FTD, contabilidad para costes e ingresos cobrados. Fecha de corte UTC; mostrar zona del informe. Agrupar por fecha original, país, plataforma, campaña, anuncio, formulario, creatividad, variante y producto. Atribución desconocida queda sin asignar.

| Indicador | Fórmula |
| --- | --- |
| CPM / CPC / CTR | gasto / impresiones × 1000; gasto / clics; clics / impresiones |
| Frecuencia | impresiones / alcance único (mismo período) |
| CPV / retención | gasto / vistas según definición de plataforma; vistas al hito / vistas iniciales |
| Conversión landing | registros únicos / sesiones elegibles |
| Abandono | (inicios − finalizaciones) / inicios; por etapa usar entradas a etapa |
| Duplicados | registros duplicados / registros brutos |
| OTP | aprobados / enviados únicos; informar fallos y caducados aparte |
| CPL bruto / válido / verificado | gasto / respectivos registros; verificar evidencia por categoría |
| Aceptación | aceptados IREV / enviados conciliados; pendientes aparte |
| Lead/FTD | FTD / leads aceptados de la misma cohorte y ventana de maduración |
| CPA | gasto / FTD atribuidos |
| Ingresos | unidades aceptadas y facturables × precio contractual por producto |
| Margen bruto | (ingresos − costes directos) / ingresos |
| Beneficio neto | ingresos − costes directos − costes operativos − comisiones − impuestos aplicables |
| ROAS / ROI | ingresos atribuidos / gasto publicitario; beneficio neto / costes totales |
| Meta | entregados válidos / objetivo del período |

Divisor cero o dato ausente: sin dato. Separar vistas, alcance, interacción e intención de conversiones; no sumar alcance entre plataformas. Registrar moneda, tipo de cambio y fecha. Fuentes y ventanas deben coincidir antes de comparar cohortes.

## Escenarios de planificación, no resultados

Referencias USD: P1 precio 5/coste estimado 0,45; P2 14/6; P3 20/8–9. Con 9.000 unidades facturables al mes, mezcla hipotética 100% de cada producto, margen directo antes de otros costes: P1 ingresos 45.000, coste 4.050, diferencia 40.950; P2 126.000, 54.000, 72.000; P3 180.000, 72.000–81.000, 99.000–108.000. Confirmar si los costes estimados incluyen publicidad antes de sumar gastos.

Escenarios conservador/base/optimista para P3: 4.500/9.000/9.000 unidades, costes unitarios 9/8,5/8; diferencia directa 49.500/103.500/108.000. Aplicar después costes reales no incluidos, impuestos y comisiones. No son previsiones de ventas. El 3% Lead/FTD histórico no está validado; no usarlo como aceptación garantizada.

Alertas propuestas: errores de entrega o conciliación >0 inmediatamente; caída de aceptación y aumento de CPL frente a cohorte comparable requieren volumen suficiente y revisión humana. Sin datos no emitir alertas de rendimiento.
