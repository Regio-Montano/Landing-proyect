# Monitor de tendencias

Abrir [Trends Brasil](https://trends.google.com/trends/explore?geo=BR). Comparar hasta cinco términos por grupo con una referencia común: educação financeira, investimentos, planejamento financeiro, mercado financeiro, gestão de risco, diversificação, trading, planejamento para aposentadoria, tecnologia financeira, como funcionam os mercados.

Exportar búsqueda web y YouTube para 7, 30, 90 y 365 días. Guardar fecha UTC, geografía, tipo, términos, referencia, CSV original y consultas relacionadas. El índice 0–100 es relativo a cada consulta; no representa volumen. No comparar series independientes sin normalizar. Si hay datos insuficientes, registrar ausencia. Repetir manualmente cada semana hasta disponer de acceso oficial autorizado; no usar endpoints privados.

Registrar hallazgo → hipótesis → creatividad → anuncio → landing → experimento → resultado. Distinguir interés de búsqueda, interacción, alcance y aceptación comercial. No afirmar rentabilidad sin costos y aceptación.

## Dashboard local

Exportar agregados diarios autorizados por fecha, país, plataforma, campaña, creatividad, variante y producto. Cada fila debe ser disjunta; no sumar alcance único entre campañas. Campos de medidas: consultar monitor.mjs. Usar una moneda común documentada. Ausencia se representa con null.

Los costes directos deben incluir el gasto publicitario una sola vez. Los costes operativos, comisiones e impuestos se registran por separado. CPA usa FTD; Lead/FTD usa aceptados de la misma cohorte. El script no concilia datos automáticamente.

`node monitor.mjs aggregates.json dashboard.json` y abrir dashboard.html para importar el resultado. No incluye datos personales ni conexiones externas. Los impuestos y comisiones deben incorporarse a costos operativos antes de interpretar el resultado como neto. Los datos de IREV requieren conciliación previa.
