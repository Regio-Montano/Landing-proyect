const campaignKeys = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term',
  'campaign_id','adset_id','ad_id','form_id','funnel','adset','ad','campaign','sub'];
const clickKeys = ['gclid','gbraid','wbraid','ttclid','fbclid','twclid'];

// Preserve observed values only. Never infer a campaign or send click IDs without consent.
export function readAttribution(query, measurementConsent) {
  const params = new URLSearchParams(query);
  const result = {};
  for (const key of [...campaignKeys, ...(measurementConsent ? clickKeys : [])]) {
    const value = params.get(key)?.trim();
    if (value && value.length <= 150 && !/[@\x00-\x1f\x7f]/.test(value) && !value.includes('://')) {
      result[key] = value;
    }
  }
  if (!result.campaign && result.utm_campaign) result.campaign = result.utm_campaign;
  return result;
}
