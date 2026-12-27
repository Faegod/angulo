import {RADIUS} from './strafe.js';

export const scene = `<svg class="range" viewBox="0 0 880 428" aria-label="Campo de tiro. Mire no círculo vermelho e dispare com o botão esquerdo." role="img">
  <defs>
    <radialGradient id="visor" cx=".35" cy=".25" r=".73">
      <stop stop-color="#bacdd5"/><stop offset=".45" stop-color="#607b8d"/><stop offset=".9" stop-color="#35485a"/><stop offset="1" stop-color="#18242e"/>
    </radialGradient>
    <radialGradient id="beacon">
      <stop stop-color="#ff4127" stop-opacity=".85"/><stop offset="1" stop-color="#ff4127" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="flare">
      <stop stop-color="white"/><stop offset=".2" stop-color="#ffe8a1"/><stop offset="1" stop-color="#ff8020" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <g class="turret">
    <ellipse rx="52" ry="43" cy="12" fill="#05121a" opacity=".6"/>
    <circle r="84" fill="url(#beacon)"/>
    <path d="M-45-23-24-41H24L45-23V29L24 47H-24L-45 29Z" fill="#252b30" stroke="#0b151c" stroke-width="5"/>
    <path d="M-41-21-21-38H21L41-21V23L23 39H-23L-41 23Z" fill="#653b39" stroke="#c26e55" stroke-width="3"/>
    <path d="M-44-14V16M44-14V16" stroke="#ff633f" stroke-width="6"/>
    <path d="M-7 27V57H7V27" fill="#34424d" stroke="#0c161d" stroke-width="4"/>
    <path d="M-3 27V53" stroke="#8e999f" stroke-width="3"/>
    <path d="M-6 55H6" stroke="#ff8069" stroke-width="4"/>
    <circle class="bull" r="${RADIUS}" fill="#f7492c" stroke="#151a1d" stroke-width="5"/>
    <circle r="30" fill="none" stroke="#ffd2c5" stroke-width="2"/>
    <circle r="19" fill="#ff5d39" stroke="#fff1e7" stroke-width="5"/>
    <circle r="7" fill="#fff7ee"/>
    <path d="M-55-16V-33L-35-51H-19M55-16V-33L35-51H19M-55 16V34L-36 52H-19M55 16V34L36 52H19" fill="none" stroke="#ff8169" stroke-width="3"/>
  </g>
  <g class="agent">
    <ellipse rx="48" ry="35" cx="4" cy="8" fill="#081017" opacity=".55"/>
    <g class="boots" fill="#151f26" stroke="#080f15" stroke-width="3">
      <rect x="-26" y="-13" width="16" height="38" rx="7"/>
      <rect x="10" y="-13" width="16" height="38" rx="7"/>
    </g>
    <path d="M-45 0a45 45 0 0 0 90 0" fill="none" stroke="#bffa52" stroke-width="3"/>
    <path d="m-10 55 10-6 10 6-10 6z" fill="#c4fa55"/>
    <g class="torso" stroke="#101820" stroke-width="3" stroke-linejoin="round">
      <rect x="-24" y="-14" width="48" height="47" rx="10" fill="#242f38"/>
      <path d="M-17 23H17V31H-17Z" fill="#799646"/>
      <path d="M-27 3-34-8-22-35-4-43 2-30-13-20-14 2Z" fill="#7f925b"/>
      <path d="M17 4 33-5 29-21 9-33-1-25 16-12Z" fill="#7f925b"/>
      <rect x="-37" y="-14" width="18" height="27" rx="7" fill="#485b47"/>
      <rect x="19" y="-14" width="18" height="27" rx="7" fill="#485b47"/>
      <path d="M-33-7H-23M23-7H33" stroke="#c4fa55" stroke-width="5"/>
      <path d="M-3-76H3V-35H-3Z" fill="#82919a"/>
      <path d="M-5-66H5V-56H-5ZM-6-49H6V-17H-6Z" fill="#17242e"/>
      <path d="M0-47V-21" stroke="#aab7ba"/>
      <rect x="-11" y="-45" width="13" height="12" rx="4" fill="#26333a"/>
      <path d="M-17-14Q0-35 17-14V8H-17Z" fill="#101c25"/>
      <rect x="-14" y="-20" width="28" height="7" rx="3" fill="#91b9c6"/>
      <circle r="20" cy="1" fill="url(#visor)"/>
      <path d="M-20-7V8M20-7V8" stroke-width="7"/>
      <path d="M-13 11Q0 17 13 11" stroke="#25333e" fill="none"/>
      <path d="M-7 14Q0 16 7 14" stroke="#c4fa55" fill="none"/>
    </g>
  </g>
  <g class="tracer" stroke-linecap="round">
    <line stroke="#fff3b4" stroke-width="3"/>
    <circle r="34" fill="url(#flare)"/>
  </g>
  <g class="rangeCrosshair" fill="none">
    <g>
      <path d="M-14 0H-5M5 0H14M0-14V-5M0 5V14" stroke="#07111a" stroke-width="6"/>
      <path d="M-14 0H-5M5 0H14M0-14V-5M0 5V14" stroke="currentColor" stroke-width="3"/>
    </g>
    <circle class="lock" r="22" stroke="currentColor" stroke-width="4"/>
    <circle r="2" fill="#152012"/>
  </g>
</svg>`;
