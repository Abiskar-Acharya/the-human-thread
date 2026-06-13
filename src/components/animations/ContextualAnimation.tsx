"use client";

import type { AnimationType } from "@/data/eras";
import dynamic from "next/dynamic";

export interface AnimationProps {
  accent: string;
  isPlaying: boolean;
}

const FireAnimation = dynamic(() => import("./FireAnimation"));
const WheelAnimation = dynamic(() => import("./WheelAnimation"));
const CuneiformAnimation = dynamic(() => import("./CuneiformAnimation"));
const ForgeAnimation = dynamic(() => import("./ForgeAnimation"));
const CompassAnimation = dynamic(() => import("./CompassAnimation"));
const PrintingPressAnimation = dynamic(() => import("./PrintingPressAnimation"));
const TelescopeAnimation = dynamic(() => import("./TelescopeAnimation"));
const DNAAnimation = dynamic(() => import("./DNAAnimation"));
const FlightAnimation = dynamic(() => import("./FlightAnimation"));
const AtomAnimation = dynamic(() => import("./AtomAnimation"));
const CircuitAnimation = dynamic(() => import("./CircuitAnimation"));
const RocketAnimation = dynamic(() => import("./RocketAnimation"));
const StoneToolsAnimation = dynamic(() => import("./StoneToolsAnimation"));
const MigrationAnimation = dynamic(() => import("./MigrationAnimation"));
const AgricultureAnimation = dynamic(() => import("./AgricultureAnimation"));
const ArchitectureAnimation = dynamic(() => import("./ArchitectureAnimation"));
const TradeAnimation = dynamic(() => import("./TradeAnimation"));
const WarAnimation = dynamic(() => import("./WarAnimation"));
const IndustryAnimation = dynamic(() => import("./IndustryAnimation"));
const NetworkAnimation = dynamic(() => import("./NetworkAnimation"));
const AIAnimation = dynamic(() => import("./AIAnimation"));
const EnlightenmentAnimation = dynamic(() => import("./EnlightenmentAnimation"));
const GearsAnimation = dynamic(() => import("./GearsAnimation"));
const EruptionAnimation = dynamic(() => import("./EruptionAnimation"));

const animationMap: Record<string, React.ComponentType<AnimationProps>> = {
  fire: FireAnimation,
  wheel: WheelAnimation,
  cuneiform: CuneiformAnimation,
  forge: ForgeAnimation,
  compass: CompassAnimation,
  "printing-press": PrintingPressAnimation,
  telescope: TelescopeAnimation,
  dna: DNAAnimation,
  flight: FlightAnimation,
  atom: AtomAnimation,
  circuit: CircuitAnimation,
  rocket: RocketAnimation,
  "stone-tools": StoneToolsAnimation,
  migration: MigrationAnimation,
  agriculture: AgricultureAnimation,
  architecture: ArchitectureAnimation,
  trade: TradeAnimation,
  war: WarAnimation,
  industry: IndustryAnimation,
  network: NetworkAnimation,
  ai: AIAnimation,
  enlightenment: EnlightenmentAnimation,
  gears: GearsAnimation,
  eruption: EruptionAnimation,
};

interface ContextualAnimationProps {
  type: AnimationType;
  accent: string;
  isPlaying: boolean;
}

export default function ContextualAnimation({
  type,
  accent,
  isPlaying,
}: ContextualAnimationProps) {
  const Component = animationMap[type];
  if (!Component) return null;
  return <Component accent={accent} isPlaying={isPlaying} />;
}
