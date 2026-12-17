import React, { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Compass, Globe, Waves, X, Zap } from 'lucide-react';
import portalBackdropUrl from '../assets/images/nukemap_og_banner_1795541369287.jpg';

export type LandingScenarioMode = 'instant' | 'ballistic' | 'tsunami';

type MethodologyTab = 'physics' | 'sources' | 'disclaimer';

interface LandingPageProps {
  onLaunchSimulator: (scenario: LandingScenarioMode) => void;
}

const SCENARIO_OPTIONS: Array<{
  id: LandingScenarioMode;
  label: string;
  detail: string;
  icon: React.ReactNode;
}> = [
  {
    id: 'instant',
    label: 'Impact instantané',
    detail: 'Paris · W88 475 kt · Tactique',
    icon: <Zap className="w-4 h-4 shrink-0" />,
  },
  {
    id: 'ballistic',
    label: 'Salve balistique',
    detail: 'New York → Paris · ICBM · Orbite',
    icon: <Globe className="w-4 h-4 shrink-0" />,
  },
  {
    id: 'tsunami',
    label: 'Tsunami 3D',
    detail: 'Haute mer · Tsar 50 Mt · Vagues 3D',
    icon: <Waves className="w-4 h-4 shrink-0" />,
  },
];

export function LandingPage({ onLaunchSimulator }: LandingPageProps) {
  const [selectedMode, setSelectedMode] = useState<LandingScenarioMode>('instant');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<MethodologyTab>('physics');
  const [imgFailed, setImgFailed] = useState(false);

  const openMethodology = (tab: MethodologyTab) => {
    setDrawerTab(tab);
    setIsDrawerOpen(true);
  };

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen]);

  const activeScenario = SCENARIO_OPTIONS.find((s) => s.id === selectedMode) ?? SCENARIO_OPTIONS[0];

  return (
    <div className="relative min-h-dvh lg:h-dvh w-full bg-zinc-950 text-zinc-100 flex flex-col justify-between overflow-x-hidden lg:overflow-hidden font-sans selection:bg-red-600 selection:text-white">
      {/* Arrière-plan immersif : illustration 3D orbitale + fallback stylisé + scrim de contraste */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden bg-zinc-950">
        {!imgFailed ? (
          <img
            src={portalBackdropUrl}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-right opacity-80"
          />
        ) : (
          <div className="w-full h-full bg-[radial-gradient(circle_at_75%_45%,rgba(220,38,38,0.18),rgba(14,165,233,0.08)_40%,#09090b_78%)]" />
        )}

        {/* Grille cartographique très discrète */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:4.5rem_4.5rem]" />

        {/* Scrim asymétrique garantissant un contraste >= 7:1 sous le texte */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/90 via-zinc-950/80 to-zinc-950/95 lg:bg-gradient-to-r lg:from-zinc-950 lg:via-zinc-950/88 lg:to-zinc-950/20" />
      </div>

      {/* Barre supérieure sobre : 3 zones strictes sur une seule ligne */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-10 py-5 flex items-center justify-between gap-8">
        <span className="text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 font-[family-name:var(--font-display)]">
          NUKEMAP <span className="text-red-500">EDU</span>
        </span>

        <nav
          aria-label="Documentation scientifique"
          className="hidden md:flex items-center gap-6 text-sm text-zinc-300"
        >
          <button
            type="button"
            onClick={() => openMethodology('physics')}
            className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Modèles physiques
          </button>
          <button
            type="button"
            onClick={() => openMethodology('sources')}
            className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Sources &amp; API
          </button>
          <button
            type="button"
            onClick={() => openMethodology('disclaimer')}
            className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Cadre pédagogique
          </button>
        </nav>

        <button
          type="button"
          onClick={() => onLaunchSimulator(selectedMode)}
          className="px-4 py-2.5 min-h-10 rounded-lg border border-zinc-700/80 bg-zinc-900/80 hover:bg-zinc-800 hover:border-zinc-500 text-xs sm:text-sm font-medium text-zinc-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer backdrop-blur-sm"
        >
          Ouvrir la carte
        </button>
      </header>

      {/* Portail central plein écran sans scroll */}
      <main className="relative z-10 flex-1 flex items-center w-full max-w-7xl mx-auto px-5 sm:px-10 py-4 sm:py-6">
        <div className="w-full max-w-xl flex flex-col gap-5 sm:gap-6">
          {/* Ligne d'accroche sobre sans pilule ni point décoratif */}
          <p className="text-xs sm:text-sm text-zinc-400 font-medium">
            Simulateur scientifique 2D/3D <span aria-hidden="true">·</span> Glasstone &amp; Dolan (1977)
          </p>

          {/* Titre principal contenu et équilibré */}
          <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.08] text-white text-balance font-[family-name:var(--font-display)]">
            Visualisez l'onde, la trajectoire et la vague en 3D.
          </h1>

          {/* Description courte et sans jargon */}
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-lg">
            Modélisez en direct la surpression barométrique, les retombées portées par les vents réels, les tirs balistiques sur globe et les tsunamis côtiers.
          </p>

          {/* 3 indicateurs clés en une ligne, typographie tabulaire sans pilules */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-400 font-mono tabular-nums">
            <span className="text-zinc-200 whitespace-nowrap">279 villes</span>
            <span aria-hidden="true" className="text-zinc-600">·</span>
            <span className="whitespace-nowrap">Météo &amp; relief en direct</span>
            <span aria-hidden="true" className="text-zinc-600">·</span>
            <span className="whitespace-nowrap">Mode hors ligne</span>
          </div>

          {/* Sélecteur rapide du scénario d'entrée */}
          <div className="flex flex-col gap-2.5 pt-1">
            <span className="text-xs font-medium text-zinc-400">
              Scénario de démarrage
            </span>
            <div
              role="radiogroup"
              aria-label="Mode de lancement du simulateur"
              className="grid grid-cols-1 sm:grid-cols-3 gap-2"
            >
              {SCENARIO_OPTIONS.map((option) => {
                const active = selectedMode === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelectedMode(option.id)}
                    className={`min-h-11 px-3.5 py-2.5 rounded-lg border text-left transition-all duration-150 cursor-pointer flex items-center sm:flex-col sm:items-start gap-2.5 sm:gap-1 ${
                      active
                        ? 'bg-zinc-900/95 border-red-500/80 text-white shadow-sm'
                        : 'bg-zinc-950/75 border-zinc-800 text-zinc-300 hover:border-zinc-700 hover:text-white'
                    }`}
                  >
                    <span className={`${active ? 'text-red-400' : 'text-zinc-400'} shrink-0`}>
                      {option.icon}
                    </span>
                    <span className="text-xs sm:text-[13px] font-semibold leading-tight whitespace-nowrap">
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-xs font-mono text-zinc-400 tabular-nums truncate">
              Préréglage : <span className="text-zinc-200">{activeScenario.detail}</span>
            </p>
          </div>

          {/* Action principale unique + accès discret à la méthodologie */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 pt-1">
            <button
              type="button"
              onClick={() => onLaunchSimulator(selectedMode)}
              className="group min-h-12 px-7 py-3.5 rounded-lg bg-red-600 hover:bg-red-500 active:scale-[0.99] text-white text-sm font-semibold transition-all duration-150 flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap shrink-0 shadow-lg shadow-red-950/30"
            >
              <span>Lancer la simulation</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => openMethodology('physics')}
              className="min-h-11 px-3 py-2 text-sm text-zinc-300 hover:text-white transition-colors flex items-center justify-center sm:justify-start gap-2 cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4 text-zinc-400 shrink-0" />
              <span className="underline underline-offset-4 decoration-zinc-700 hover:decoration-zinc-400">
                Méthodologie scientifique
              </span>
            </button>
          </div>
        </div>
      </main>

      {/* Pied de page discret */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-10 py-4 border-t border-zinc-900/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
        <span>NUKEMAP EDU · Outil pédagogique et d'analyse de risques</span>
        <span className="hidden sm:inline font-mono">
          Glasstone &amp; Dolan · Loi de Green · Open-Meteo &amp; OpenStreetMap
        </span>
      </footer>

      {/* Tiroir discret « Méthodologie » (fermé par défaut) */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setIsDrawerOpen(false)}
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Méthodologie et sources scientifiques"
            className="relative z-10 w-full max-w-md h-full bg-zinc-950 border-l border-zinc-800 flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Compass className="w-4 h-4 text-red-500" />
                <span>Méthodologie scientifique</span>
              </div>
              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                aria-label="Fermer la méthodologie"
                className="min-h-10 min-w-10 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Onglets du tiroir */}
            <div className="flex items-center gap-1 p-2 mx-6 mt-4 bg-zinc-900 rounded-lg border border-zinc-800">
              <button
                type="button"
                onClick={() => setDrawerTab('physics')}
                className={`flex-1 py-2 px-3 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  drawerTab === 'physics'
                    ? 'bg-zinc-800 text-white'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Modèles
              </button>
              <button
                type="button"
                onClick={() => setDrawerTab('sources')}
                className={`flex-1 py-2 px-3 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  drawerTab === 'sources'
                    ? 'bg-zinc-800 text-white'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Sources &amp; API
              </button>
              <button
                type="button"
                onClick={() => setDrawerTab('disclaimer')}
                className={`flex-1 py-2 px-3 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  drawerTab === 'disclaimer'
                    ? 'bg-zinc-800 text-white'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Cadre
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-5 text-sm text-zinc-300 leading-relaxed">
              {drawerTab === 'physics' && (
                <>
                  <div>
                    <h2 className="text-sm font-semibold text-white mb-1.5">
                      Surpression &amp; rayonnement thermique
                    </h2>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Les rayons critiques (boule de feu, 20 psi, 5 psi, 1–2 psi et brûlures des 1er, 2e et 3e degrés) suivent les lois d'échelle cubique de Samuel Glasstone &amp; Philip J. Dolan (1977), ajustées selon le tir aérien ou de surface et la rugosité du terrain (Manning).
                    </p>
                  </div>
                  <div className="border-t border-zinc-900 pt-4">
                    <h2 className="text-sm font-semibold text-white mb-1.5">
                      Balistique 3D &amp; énergie cinétique
                    </h2>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Les trajectoires sont calculées sur sphère (Haversine) avec profil d'apogée, durée de vol adaptative et prise en compte du couplage cinétique à la rentrée atmosphérique pour les frappes simples ou en salves multi-cibles.
                    </p>
                  </div>
                  <div className="border-t border-zinc-900 pt-4">
                    <h2 className="text-sm font-semibold text-white mb-1.5">
                      Hydrodynamique &amp; tsunami 3D
                    </h2>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Les impacts maritimes et côtiers génèrent un train d'ondes dispersif 3D amplifié à l'approche du littoral selon la loi de Green, la formule de Hunt et le frottement du sol.
                    </p>
                  </div>
                </>
              )}

              {drawerTab === 'sources' && (
                <>
                  <div>
                    <h2 className="text-sm font-semibold text-white mb-1.5">
                      Démographie &amp; infrastructures réelles
                    </h2>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Les populations locales croisent en direct OpenStreetMap Nominatim, Wikidata (P1082/P2046) et une base de référence vérifiée de 279 zones urbaines (UN WUP / Demographia). Les hôpitaux, écoles et axes critiques proches sont détectés via OSM.
                    </p>
                  </div>
                  <div className="border-t border-zinc-900 pt-4">
                    <h2 className="text-sm font-semibold text-white mb-1.5">
                      Météo &amp; relief en temps réel
                    </h2>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      L'API Open-Meteo fournit la direction et la vitesse des vents réels pour orienter le panache de retombées radioactives, ainsi que le profil d'altitude local (MOD 30 m).
                    </p>
                  </div>
                  <div className="border-t border-zinc-900 pt-4">
                    <h2 className="text-sm font-semibold text-white mb-1.5">
                      Continuité hors ligne
                    </h2>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Lorsque la connexion est indisponible, les calculs physiques, les profils démographiques embarqués et l'ensemble des rendus 2D/3D restent pleinement opérationnels.
                    </p>
                  </div>
                </>
              )}

              {drawerTab === 'disclaimer' && (
                <>
                  <div>
                    <h2 className="text-sm font-semibold text-white mb-1.5">
                      Vocation exclusivement pédagogique
                    </h2>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      NUKEMAP EDU est conçu pour l'enseignement scientifique, l'étude géopolitique et la sensibilisation aux risques majeurs. Il ne constitue en aucun cas un outil opérationnel militaire.
                    </p>
                  </div>
                  <div className="border-t border-zinc-900 pt-4">
                    <h2 className="text-sm font-semibold text-white mb-1.5">
                      Transparence des estimations
                    </h2>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      En haute mer, les pertes civiles humaines sont strictement nulles. Lorsque les services externes sont inaccessibles, le panneau d'analyse affiche explicitement le recours au modèle de repli local.
                    </p>
                  </div>
                </>
              )}
            </div>

            <div className="p-6 border-t border-zinc-800">
              <button
                type="button"
                onClick={() => {
                  setIsDrawerOpen(false);
                  onLaunchSimulator(selectedMode);
                }}
                className="w-full min-h-11 py-3 px-4 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <span>Lancer : {activeScenario.label}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
