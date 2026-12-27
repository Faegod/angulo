// Arquivos locais da prévia. Sem escudo confirmado, o nome continua visível.
const logos = new Map([
  ['Astralis', 'astralis.svg'],
  ['CSDIILIT', 'csdiilit.webp'],
  ['ENCE', 'ence.svg'],
  ['ENCE Academy', 'ence-academy.webp'],
  ['EYEBALLERS', 'eyeballers.png'],
  ['FURIA', 'furia.svg'],
  ['FUT', 'fut.svg'],
  ['Falcons', 'falcons.svg'],
  ['MOUZ', 'mouz.svg'],
  ['NAVI', 'navi.svg'],
  ['PARIVISION', 'parivision.svg'],
  ['STATE', 'state.webp'],
  ['The MongolZ', 'the-mongolz.svg'],
  ['Time Waves', 'time-waves.webp'],
  ['UNiTY', 'unity.webp'],
  ['Vitality', 'vitality.svg'],
  ['Zomblers', 'zomblers.webp'],
  ['regain', 'regain.webp']
]);

export function teamLogo(name){
  const file = logos.get(name);
  return file ? `<img class="teamLogo" src="./map/teams/${file}" width="23" height="23" alt="">` : '';
}
