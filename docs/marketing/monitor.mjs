// Local, offline aggregation. Input: JSON array of daily, disjoint, authorized aggregates.
import fs from 'node:fs';
const [input,output]=process.argv.slice(2);
if(!input||!output)throw Error('node monitor.mjs aggregates.json dashboard.json');
const rows=JSON.parse(fs.readFileSync(input,'utf8'));
if(!Array.isArray(rows))throw Error('Expected array');
const dimensions=['date','country','platform','campaign','creative','variant','product'];
const measures=['spend','impressions','clicks','visits','starts','leads','unique','otp_sent','otp_ok','accepted','rejected','ftd','revenue','direct_cost','operating_cost','commissions','taxes'];
const seen=new Set();
for(const r of rows){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(r.date||'')||!Number.isFinite(Date.parse(r.date)))throw Error('Invalid date');
 const key=JSON.stringify(dimensions.map(d=>r[d]??null));if(seen.has(key))throw Error('Duplicate aggregate '+key);seen.add(key);
 for(const k of measures)if(r[k]!=null&&(!Number.isFinite(r[k])||r[k]<0))throw Error('Invalid measure '+k);
}
const sum=Object.fromEntries(measures.map(k=>[k,rows.length&&rows.every(r=>r[k]!=null)?rows.reduce((a,r)=>a+r[k],0):null]));
const div=(a,b,m=1)=>a==null||b==null||b===0?null:a/b*m;
const sub=(a,b)=>a==null||b==null?null:a-b;
const metrics={ctr_pct:div(sum.clicks,sum.impressions,100),cpm:div(sum.spend,sum.impressions,1000),cpc:div(sum.spend,sum.clicks),
 landing_pct:div(sum.unique,sum.visits,100),otp_pct:div(sum.otp_ok,sum.otp_sent,100),
 cpl:div(sum.spend,sum.leads),cpl_verified:div(sum.spend,sum.otp_ok),lead_ftd_pct:div(sum.ftd,sum.accepted,100),
 cpa:div(sum.spend,sum.ftd),roas:div(sum.revenue,sum.spend),
 gross_before_operating:sub(sum.revenue,sum.direct_cost),net_after_tax:sub(sub(sub(sub(sum.revenue,sum.direct_cost),sum.operating_cost),sum.commissions),sum.taxes)};
fs.writeFileSync(output,JSON.stringify({updated_utc:new Date().toISOString(),source:input,dimensions,rows:rows.length,sum,metrics},null,2));
