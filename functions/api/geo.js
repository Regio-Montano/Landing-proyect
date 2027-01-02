export async function onRequest({request}) {
  const raw=String(request.cf?.country || '').toUpperCase();
  const country=/^[A-Z]{2}$/.test(raw) && raw!=='XX' ? raw : null;
  return Response.json({country},{headers:{'cache-control':'no-store'}});
}
