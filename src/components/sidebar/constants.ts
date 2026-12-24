import { DeliveryType } from '../../types';

export const VECTORS = [
  {
    id: "icbm" as DeliveryType,
    name: "ICBM",
    example: "Minuteman III",
    speedKmh: 24000,
    rangeKm: 13000,
    altitudeKm: 1200,   // apogée typique
    phases: ["Boost (3 min)", "Midcourse (25 min)", "Terminal (30 sec)"],
    color: "#ef4444"
  },
  {
    id: "slbm" as DeliveryType,
    name: "SLBM",
    example: "Trident II D5",
    speedKmh: 29000,
    rangeKm: 12000,
    altitudeKm: 1300,
    phases: ["Boost (2 min)", "Midcourse (18 min)", "Terminal (30 sec)"],
    color: "#f97316"
  },
  {
    id: "bomber" as DeliveryType,
    name: "Bombardier",
    example: "B-2 Spirit",
    speedKmh: 1010,
    rangeKm: 11000,
    altitudeKm: 15,
    phases: ["Approche", "Pénétration", "Largage"],
    color: "#6366f1"
  },
  {
    id: "cruise" as DeliveryType,
    name: "Missile de croisière",
    example: "Tomahawk",
    speedKmh: 880,
    rangeKm: 2500,
    altitudeKm: 0.1,    // vole en rase-mottes
    phases: ["Lancement", "Guidage terrain", "Terminal"],
    color: "#8b5cf6"
  },
  {
    id: "houthi" as DeliveryType,
    name: "Missile Houthi (Quds-1)",
    example: "Quds-1",
    speedKmh: 900,
    rangeKm: 2000,
    altitudeKm: 12,
    phases: ["Boost (1 min)", "Midcourse (2h)", "Terminal (30 sec)"],
    color: "#ec4899"
  },
  {
    id: "custom" as DeliveryType, // Clé UI associée à VECTOR_DEFAULTS.custom dans nuclearMath.ts (saisie libre utilisateur)
    name: "Hypothétique",
    example: "Personnalisé",
    speedKmh: null,     // saisie utilisateur
    rangeKm: 99999,
    altitudeKm: null,
    phases: ["Phase 1", "Phase 2", "Phase 3"],
    color: "#22c55e"
  }
];
