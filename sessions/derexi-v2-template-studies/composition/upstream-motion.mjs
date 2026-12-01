// Modified from the Apache-2.0 source files identified in ../templates.md.
import {gsap} from 'gsap';

// Orbit Launch: pure seek math from source/preview.html, with retimed clocks and output as coordinates.
export function orbit(t, radius) {
  const progress = (time, start, length) => Math.max(0, Math.min(1, (time - start) / length));
  const ease = x => 1 - (1 - x) ** 3;
  const angle = (-270 + 270 * ease(progress(t, 0.2, 1.6))) * Math.PI / 180;
  return [Math.cos(angle) * radius, Math.sin(angle) * radius];
}

// HyperFrames camera-dolly-zoom: preserve focal length/distance and animate the original GSAP proxy.
// Project SVG planes with perspective / (distance - depth), instead of assigning CSS perspective.
const camera = {u: 0};
const dolly = gsap.timeline({paused: true}).to(camera, {u: 1, duration: 4, ease: 'power2.inOut'}, 0);
export function planeScale(t, depth) {
  dolly.seek(Math.max(0, Math.min(4, t)), true);
  const d0 = 1400, d1 = d0 / 2;
  const d = d0 + (d1 - d0) * camera.u;
  return d / (d - depth);
}

// HyperFrames ai-chat-reveal: recorded cadence replayed as GSAP textContent steps.
const KEY_GAPS = [
          0.1, 0.033, 0.2, 0.133, 0.2, 0.033, 0.067, 0.033, 0.1, 0.067, 0.033, 0.067, 0.067, 0.067,
          0.133, 0.067, 0.033, 0.067, 0.1, 0.1, 0.067, 0.133, 0.1, 0.033, 0.1, 0.033, 0.167, 0.033,
          0.1, 0.1, 0.067, 0.133, 0.033, 0.067, 0.1, 0.033, 0.1, 0.067,
        ];
const userMessage = 'How do I handle a hypothetical policy exception?';
const composer = {textContent: ''};
const chat = gsap.timeline({paused: true});
chat.set(composer, {textContent: ''}, .001);
let at = .8637;
for (let n = 2; n <= userMessage.length; n += 1) {
  chat.set(composer, {textContent: userMessage.slice(0,n)}, at);
  at += KEY_GAPS[(n - 2) % KEY_GAPS.length];
}
export const sendAt = at + .1667;
export function typedQuestion(t) {
  if (t < .8637) return '';
  chat.seek(Math.max(0, Math.min(chat.duration(), t)), true);
  return composer.textContent;
}
