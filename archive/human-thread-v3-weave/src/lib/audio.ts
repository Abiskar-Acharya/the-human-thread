"use client";

import { visualFor } from "./era-visuals";

/**
 * The generative score. One synth per era created lazily on first
 * enable (Tone.js requires a user gesture). Scrolling crossfades the
 * drones; a low-pass filter opens with scroll velocity.
 *
 * Tone is imported dynamically so the audio engine costs nothing until
 * the user opts in.
 */

type ToneModule = typeof import("tone");

let tone: ToneModule | null = null;
let filter: import("tone").Filter | null = null;
const synths = new Map<string, import("tone").Synth>();
let currentSection = "";
let enabled = false;

export async function enableAudio(): Promise<void> {
  if (!tone) {
    tone = await import("tone");
    await tone.start();
    filter = new tone.Filter(400, "lowpass").toDestination();
  }
  enabled = true;
}

export function disableAudio(): void {
  enabled = false;
  for (const [, s] of synths) s.volume.rampTo(-80, 0.6);
}

/** Called from the scroll loop (throttled by section change + velocity). */
export function updateAudio(sectionId: string, velocity: number): void {
  if (!enabled || !tone || !filter) return;

  // Velocity opens the filter — fast scroll = brighter sound
  const cutoff = Math.min(400 + Math.abs(velocity) * 40, 9000);
  filter.frequency.rampTo(cutoff, 0.15);

  if (sectionId === currentSection) return;
  currentSection = sectionId;

  const vis = visualFor(sectionId);

  let synth = synths.get(sectionId);
  if (!synth) {
    synth = new tone.Synth({
      oscillator: { type: vis.audio.synthType },
      envelope: { attack: 1.2, decay: 0.4, sustain: 0.8, release: 2.5 },
    }).connect(filter);
    synth.volume.value = -80;
    synths.set(sectionId, synth);
    synth.triggerAttack(vis.audio.note);
  }

  // Crossfade: everything down, current era up
  for (const [id, s] of synths) {
    s.volume.rampTo(id === sectionId ? vis.audio.volume : -80, 2.5);
  }
}
