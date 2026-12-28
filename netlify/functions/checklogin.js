// Valida la clave de acceso contra la variable privada CLAVES_AUDIOS de Netlify.
// Formato de la variable (una línea por audio):  id=clave
exports.handler = async function(event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }
  let code = '';
  try {
    code = String((JSON.parse(event.body || '{}').code) || '').trim();
  } catch (e) {
    code = '';
  }
  const map = {};
  (process.env.CLAVES_AUDIOS || '').split(/\r?\n/).forEach(line => {
    const i = line.indexOf('=');
    if (i > 0) {
      map[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
  });
  const id = code ? Object.keys(map).find(k => map[k] && map[k] === code) : null;
  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: id || null })
  };
};
