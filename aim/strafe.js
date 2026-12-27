// Passos fixos para que o mesmo toque tenha o mesmo efeito a 60 e 144 Hz.
export const MAX_SPEED = 215;
export const PRECISE = MAX_SPEED * 0.34;
export const RADIUS = 33;
const TICK = 1000 / 64;
const FRICTION = 5.2, STOP_SPEED = 80, ACCELERATION = 5.5 * 250;
const BRAKE_MS = 65;

export function newDuel(target = {x:604, y:120}) {
  return {
    target, x:440, velocity:0, a:false, d:false, brake:false,
    reversed:false, lastTick:null, brakeUntil:0, result:null
  };
}

function step(s) {
  if (s.lastTick < s.brakeUntil) return;
  const direction = Number(s.d) - Number(s.a);
  const speed = Math.abs(s.velocity);
  const drop = Math.max(speed, STOP_SPEED) * FRICTION / 64;
  const velocity = Math.sign(s.velocity) * Math.max(0, speed - drop) + direction * ACCELERATION / 64;
  s.velocity = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, velocity));
  if (Math.abs(s.velocity) > PRECISE && s.brake) {
    s.reversed = true;
    s.brake = false;
  }
  s.x += s.velocity * 1.65 / 64;
  if (s.x < 64 || s.x > 816) {
    s.x = Math.max(64, Math.min(816, s.x));
    s.velocity = 0;
    s.brake = false;
  }
}

export function advance(s, now) {
  if (s.result) return;
  if (s.lastTick === null || (!s.velocity && s.a === s.d)) {
    s.lastTick = now;
    return;
  }
  while (s.lastTick + TICK <= now) {
    s.lastTick += TICK;
    step(s);
  }
}

export function key(s, button, down, now) {
  advance(s, now);
  if (s.result || s[button] === down) return;
  s[button] = down;
  const direction = Number(s.d) - Number(s.a);
  // A freada responde no evento de teclado, inclusive antes do próximo quadro.
  // O intervalo curto distingue um toque de uma troca de direção sustentada.
  if (direction * s.velocity < 0) {
    s.velocity = 0;
    s.brake = true;
    s.reversed = false;
    s.brakeUntil = now + BRAKE_MS;
  } else if (!direction) {
    s.brakeUntil = 0;
  }
}

export function shoot(s, point, now) {
  advance(s, now);
  if (s.result) return;
  const dx = point.x - s.target.x, dy = point.y - s.target.y;
  const aimed = Math.hypot(dx, dy) <= RADIUS;
  let reason = aimed ? 'hit' : 'aim';
  let impact = point;
  if (!s.brake) {
    reason = s.reversed ? 'reverse' : s.a !== s.d && s.velocity ? 'moving' : 'coast';
    // Um erro de movimento sempre desvia o tiro, mesmo com a mira no centro.
    const offset = RADIUS + 18 + Math.abs(s.velocity) * 0.2;
    impact = {x:point.x + (dx < 0 ? -offset : offset), y:point.y};
  }
  s.result = {reason, impact, at:now};
}

export function nextTarget(s) {
  if (s.result?.reason !== 'hit') return;
  const lanes = [156, 290, 440, 590, 724].filter(x => Math.abs(x - s.target.x) >= 110);
  s.target = {x:lanes[Math.floor(Math.random()*lanes.length)], y:89+Math.random()*64};
  s.result = null;
  s.brake = false;
  s.reversed = false;
}
