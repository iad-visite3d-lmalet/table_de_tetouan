// Mini-plan : plans du diagnostiqueur (Reflex Diagnostic, sept. 2026), colorés par logement.
// Positions estimées. "offset" à null = pas de cône de vue (orientation non calée).
window.PLAN_CONFIG = {
  floors: {
    "rdc": { label: "Plan · Rez-de-chaussée", short: "RDC", image: "iad-theme/plan-rdc.png", width: 620, height: 474 },
    "et":  { label: "Plan · Étage", short: "Étage", image: "iad-theme/plan-etage.png", width: 620, height: 490 }
  },
  scenes: {
    "1-salle-restaurant": { floor: "rdc", x: 423, y: 130, offset: null },
    "2-salle-cote-jardin": { floor: "rdc", x: 363, y: 164, offset: null },
    "3-bar": { floor: "rdc", x: 480, y: 108, offset: null },
    "4-cuisine-pro": { floor: "rdc", x: 557, y: 99, offset: null },
    "5-reserve-sanitaires": { floor: "rdc", x: 346, y: 268, offset: null },
    "23-appt2-sejour": { floor: "rdc", x: 190, y: 190, offset: null },
    "24-appt2-coin-nuit": { floor: "rdc", x: 281, y: 194, offset: null },
    "26-appt3-couloir": { floor: "rdc", x: 302, y: 313, offset: null },
    "27-appt3-sejour": { floor: "rdc", x: 60, y: 264, offset: null },
    "13-appt1-sejour": { floor: "et", x: 326, y: 256, offset: null },
    "14-appt1-cuisine": { floor: "et", x: 460, y: 175, offset: null },
    "15-appt1-salon": { floor: "et", x: 245, y: 262, offset: null },
    "17-appt1-coin-salon": { floor: "et", x: 396, y: 117, offset: null },
    "16-appt1-chambre": { floor: "et", x: 280, y: 408, offset: null },
    "18-appt1-terrasse": { floor: "et", x: 472, y: 402, offset: null },
    "19-studio-cuisine": { floor: "et", x: 82, y: 280, offset: null },
    "20-studio-sejour": { floor: "et", x: 76, y: 408, offset: null },
    "21-studio-salle-eau": { floor: "et", x: 172, y: 358, offset: null }
  }
};
