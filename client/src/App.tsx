import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SafeAreaTopScrim, useSpaceViewer } from "@hatch/space-sdk/client";
import {
  BookOpen, ChevronLeft, ChevronRight, Download, Dumbbell, Gem, Home, Layers, ListTodo, Lock, Menu, RefreshCw, Sparkles,
  Swords, Trash2, Trophy, Upload, Users, Volume2, VolumeX, X,
} from "lucide-react";
import { api, type ApiResponse } from "./api";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../server/src/actions";
import {
  BANNERS, bannerDescription, bannerPoolForGender as bannerPool, CARDS, RARITY_ORDER, isCardVisibleForGender,
  RARITY_TIER_XP, RARITY_XP_PER_DUPE, effectiveRarity,
  getCard, learnset, leagueFor, maxRarityTier, statsAt, ultimateMove, xpForLevel,
  SEASON_REWARD_TIERS, seasonEndMs, seasonLabel, seasonRewardForRank,
  type CardDef, type Rarity,
} from "../../server/src/catalog";
import {
  CHAPTERS, STORY_ARCS, renderStoryText, spouseFighters, swapSpouseCardId, type SceneId,
} from "../../server/src/story";
import { SAGA1_DIALOGUE } from "../../server/src/story-saga1-dialogue";
import { SAGA2_DIALOGUE } from "../../server/src/story-saga2";
import { SAGA3_DIALOGUE } from "../../server/src/story-saga3";
import { SAGA4_DIALOGUE } from "../../server/src/story-saga4";
import { SAGA5_DIALOGUE } from "../../server/src/story-saga5";
import { SAGA6_DIALOGUE } from "../../server/src/story-saga6";
import { BATTLE_CUT } from "../../server/src/battle-cuts";
import { allMissionStates } from "../../server/src/missions";
import type { BattleState, Choice, Difficulty, FighterInput } from "../../server/src/engine";
import { Arena, PvEBattle, type PveRewards } from "./Battle";
import { MangaReader } from "./MangaReader";
import { music } from "./music";
import {
  CardTile, CardZoom, CharacterArt, FiguraGiro, tieneGiro, DragonBallIcon, DragonRadar, Modal, RARITY_STYLE, RarityBadge, SCENES, SceneBg,
  TYPE_LABEL, TypeEmblem, cardCategory, cardName, setHeroGender, type HeroGender
} from "./ui";

const FIELDS = actionFields<typeof Actions>();

type State = ApiResponse<typeof api, "getState">;
type Owned = State["owned"][number];
type Tab = "inicio" | "historia" | "equipo" | "cartas" | "invocar" | "misiones" | "mas";

interface BattleSession {
  title: string; difficulty?: Difficulty;
  mode: "story" | "training" | "tower"; scene: SceneId; chapterId?: number;
}
interface ZoomState { card: CardDef; level?: number; rarityTier?: number }

function moveName(card: CardDef, moveId: string): string {
  const moves = learnset(card);
  const exact = moves.find((m) => m.id === moveId);
  if (exact) return exact.name;
  // Ids antiguos (hero-m1, hero-m5): mismo nivel de aprendizaje en la carta
  // actual. Nunca mostrar un id interno como nombre de técnica.
  const level = Number(moveId.match(/-m(\d+)$/i)?.[1]);
  return moves.find((m) => m.learnLevel === level)?.name ?? "Técnica";
}

export function App() {
  useSpaceViewer();
  const queryClient = useQueryClient();
  const stateQ = useQuery({ queryKey: ["state"], queryFn: () => api.getState({}) });
  const [tab, setTab] = useState<Tab>("inicio");
  const [battle, setBattle] = useState<BattleSession | null>(null);
  const [resultMsg, setResultMsg] = useState<string[] | null>(null);
  const [notice, setNotice] = useState("");
  const [zoom, setZoom] = useState<ZoomState | null>(null);
  const [detail, setDetail] = useState<CardDef | null>(null);
  const [soundOn, setSoundOn] = useState(music.enabled);
  const [masInitialView, setMasInitialView] = useState<"hub" | "pvp">("hub");
  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["state"] });

  const inBattle = !!battle || stateQ.data?.pvp?.status === "active";
  const pvpLive = !!stateQ.data?.inQueue || stateQ.data?.pvp?.status === "active";
  useEffect(() => {
    if (!pvpLive) return;
    const t = setInterval(() => queryClient.invalidateQueries({ queryKey: ["state"] }), 1000);
    return () => clearInterval(t);
  }, [pvpLive, queryClient]);
  useEffect(() => { music.setMode(inBattle ? "battle" : "menu"); }, [inBattle]);
  useEffect(() => {
    const unlock = () => { if (music.enabled) music.setMode(inBattle ? "battle" : "menu"); };
    window.addEventListener("pointerdown", unlock, { once: true });
    return () => window.removeEventListener("pointerdown", unlock);
  }, [inBattle]);

  const handleRewards = (r: PveRewards) => {
    invalidate();
    const heroName = stateQ.data?.profile.heroName ?? null;
    const lines: string[] = [];
    lines.push(r.won ? "¡Victoria!" : "Derrota. Aun así, se aprende de la pelea.");
    lines.push(`+${r.xp} XP`, `+${r.zeni.toLocaleString("es")} zeni`, `+${r.stones} gemas`);
    if (r.dragonBall) lines.push("¡Has encontrado una Bola de Dragón! El Radar Dragón la marca.");
    if (r.reminder) lines.push("Has conseguido un objeto recordador para recuperar ataques olvidados.");
    for (const l of r.leveled) lines.push(`${cardName(getCard(l.cardId), heroName)} sube del nivel ${l.from} al ${l.to}.`);
    for (const a of r.autoLearned) {
      const c = getCard(a.cardId);
      lines.push(`${cardName(c, heroName)} aprende ${moveName(c, a.moveId)} y lo equipa automáticamente.`);
    }
    for (const id of r.grantedCards) {
      lines.push(`Nueva figura desbloqueada: ${cardName(getCard(id), heroName)} · ${getCard(id).form}`);
    }
    if (r.dupeCard) lines.push(`Duplicado de ${cardName(getCard(r.dupeCard), heroName)}: +${RARITY_XP_PER_DUPE} XP de rareza.`);
    if (r.chapterId !== undefined) {
      const chapter = CHAPTERS.find((c) => c.id === r.chapterId);
      if (r.firstClear && chapter) {
        lines.push(`¡Capítulo ${chapter.id} completado: ${chapter.title}! Progreso de historia: ${r.storyChapter ?? chapter.id}/${CHAPTERS.length}.`);
      } else if (chapter) {
        lines.push(`Capítulo ${chapter.id} repetido: recompensa reducida, sin figuras nuevas.`);
      }
      if (r.bannerUnlocked) lines.push("¡Has completado la Saga 1 entera!");
      if (r.won) sessionStorage.setItem("db-post-chapter", String(r.chapterId));
      setTab("historia");
    }
    setBattle(null);
    setResultMsg(lines);
  };

  if (stateQ.isPending) {
    return <div className="flex min-h-dvh items-center justify-center"><p className="font-display text-3xl text-orange-300">Cargando tu leyenda…</p></div>;
  }
  if (stateQ.error || !stateQ.data) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-3 p-6 text-center">
        <p className="font-bold">No se pudo cargar el juego.</p>
        <button type="button" onClick={() => stateQ.refetch()} className="rounded-xl bg-[var(--accent)] px-5 py-2.5 font-bold text-white">Reintentar</button>
      </div>
    );
  }
  const data = stateQ.data;
  const heroName = data.profile.heroName;
  setHeroGender(data.profile.heroGender ?? "chico");
  const ownedMap = new Map(data.owned.map((o) => [o.cardId, o]));
  const teamIds = data.team.filter((id) => ownedMap.has(id));
  const playerTeam: FighterInput[] = teamIds.map((cardId) => {
    const o = ownedMap.get(cardId)!;
    const card = getCard(cardId);
    return { cardId, level: o.level, rarityTier: o.rarityTier, equipped: o.equipped, displayName: cardName(card, heroName) };
  });
  const openZoom = (card: CardDef) => {
    const o = ownedMap.get(card.id);
    setZoom({ card, level: o?.level, rarityTier: o?.rarityTier });
  };

  if (!heroName) return <Onboarding onDone={invalidate} />;

  // Batalla PvP en su propia pantalla completa, fuera del menú PvP.
  if (data.pvp) {
    return (
      <PvPBattleScreen data={data} invalidate={invalidate} setNotice={setNotice}
        onExit={() => { setMasInitialView("pvp"); setTab("mas"); }} />
    );
  }

  if (battle) {
    if (battle.mode !== "story" && playerTeam.length === 0) {
      return (
        <div className="p-6 text-center">
          <p className="font-bold">Necesitas al menos una carta en tu equipo.</p>
          <button type="button" className="mt-3 rounded-xl bg-[var(--accent)] px-5 py-2.5 font-bold text-white" onClick={() => { setBattle(null); setTab("equipo"); }}>
            Ir a mi colección
          </button>
        </div>
      );
    }
    return (
      <div className="flex h-dvh flex-col overflow-hidden">
        <SafeAreaTopScrim backgroundColor="var(--bg)" />
        <PvEBattle
          title={battle.title} scene={battle.scene} mode={battle.mode} chapterId={battle.chapterId}
          difficulty={battle.mode === "training" ? battle.difficulty : undefined}
          onExit={() => setBattle(null)}
          onFinish={handleRewards}
        />
      </div>
    );
  }

  const tabs: { id: Tab; label: string; Icon: typeof Home }[] = [
    { id: "inicio", label: "Inicio", Icon: Home },
    { id: "historia", label: "Historia", Icon: BookOpen },
    { id: "invocar", label: "Summons", Icon: Sparkles },
  ];
  const pendingOwned = data.owned.find((o) => o.pendingLearn.length > 0);

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <SafeAreaTopScrim backgroundColor="var(--bg)" />
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070b1e]/92 pt-safe backdrop-blur">
        <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-2 px-3 py-2 lg:max-w-6xl lg:px-6 xl:max-w-7xl">
          <p className="font-display min-w-0 flex-1 truncate text-lg leading-tight text-orange-300 sm:text-xl lg:text-2xl">
            {heroName} <span className="hidden text-sm text-[var(--dim)] sm:inline">· {leagueFor(data.profile.rankedPoints, data.profile.heroGender ?? "chico")}</span>
          </p>
          <div className="flex shrink-0 items-center gap-1 text-xs font-bold sm:gap-1.5 sm:text-sm">
            <span className="flex items-center gap-1 rounded-full bg-fuchsia-600/35 px-2 py-1 ring-1 ring-fuchsia-300/40 sm:px-2.5" aria-label={`${data.profile.stones} gemas`}>
              <Gem size={15} className="text-fuchsia-300" /> {data.profile.stones}
            </span>
            <span className="rounded-full bg-amber-500/25 px-2 py-1 ring-1 ring-amber-300/40 sm:px-2.5" aria-label={`${data.profile.zeni} zeni`}>
              <span className="hidden min-[420px]:inline">🪙 </span>{data.profile.zeni.toLocaleString("es")}
            </span>
            <span className="flex items-center gap-1 rounded-full bg-orange-500/25 px-2 py-1 ring-1 ring-orange-300/40" aria-label={`${data.profile.dragonBalls} Bolas de Dragón`}>
              <DragonBallIcon size={17} stars={4} /> {data.profile.dragonBalls}/7
            </span>
            <button type="button" onClick={() => setTab("mas")} aria-label="Más"
              className={`flex items-center gap-1 rounded-full px-3 py-1.5 font-black ring-1 ${tab === "mas" ? "bg-orange-500 text-white" : "bg-white/10 text-white ring-white/25"}`}>
              <Menu size={16} /> Más
            </button>
            <button type="button" aria-label={soundOn ? "Silenciar música y sonidos" : "Activar música y sonidos"}
              aria-pressed={soundOn}
              onClick={() => { const on = !soundOn; setSoundOn(on); music.setEnabled(on); if (on) music.setMode("menu"); }}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white">
              {soundOn ? <Volume2 size={17} /> : <VolumeX size={17} />}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto min-h-0 w-full max-w-4xl flex-1 overflow-hidden px-3 pb-[4.5rem] pt-2 lg:max-w-6xl lg:px-6 lg:pb-20 xl:max-w-7xl">
        {notice && (
          <p role="status" className="mb-3 rounded-2xl bg-red-900/70 p-3 font-bold">
            {notice} <button type="button" className="ml-2 underline" onClick={() => setNotice("")}>Cerrar</button>
          </p>
        )}
        {tab === "inicio" && <HomeTab data={data} go={setTab} startBattle={setBattle} openZoom={openZoom} openInfo={setDetail} invalidate={invalidate} setNotice={setNotice} />}
        {tab === "historia" && (
          <StoryTab data={data} go={setTab} startBattle={setBattle} invalidate={invalidate}
            setNotice={setNotice} onResult={setResultMsg} openZoom={openZoom} />
        )}
        {(tab === "equipo" || tab === "cartas") && (
          <Collection key={tab} mode={tab} data={data} invalidate={invalidate} setNotice={setNotice} openZoom={openZoom} openInfo={setDetail} />
        )}
        {tab === "invocar" && <Summon data={data} invalidate={invalidate} setNotice={setNotice} openZoom={openZoom} />}
        {tab === "misiones" && <RewardsPanel data={data} invalidate={invalidate} setNotice={setNotice} />}
        {tab === "mas" && (
          <MasHub key={masInitialView} initialView={masInitialView} data={data} invalidate={invalidate} setNotice={setNotice}
            startBattle={setBattle} openZoom={openZoom} openInfo={setDetail} />
        )}
      </main>

      <nav className="db-nav fixed inset-x-0 bottom-0 z-40 pb-safe" aria-label="Secciones del juego">
        <div className="mx-auto grid w-full max-w-4xl grid-cols-3 px-1 py-1 lg:max-w-6xl lg:px-6 xl:max-w-7xl">
          {tabs.map(({ id, label, Icon }) => (
            <button key={id} type="button" onClick={() => setTab(id)} aria-label={label} aria-current={tab === id ? "page" : undefined}
              className={`flex min-w-0 flex-col items-center gap-0.5 rounded-2xl px-0.5 py-1.5 text-[10px] font-bold transition min-[420px]:text-[11px] lg:py-2.5 lg:text-sm ${
                tab === id ? "bg-gradient-to-b from-orange-500 to-orange-700 text-white shadow-lg" : "text-[var(--dim)]"}`}>
              <Icon size={20} aria-hidden />{label}
            </button>
          ))}
        </div>
      </nav>

      {resultMsg && (
        <Modal title="Resultado" onClose={() => setResultMsg(null)}>
          <div className="space-y-2.5">
            {resultMsg.map((line, i) => (
              <p key={i} className={line.startsWith("Nueva figura")
                ? "rounded-2xl bg-amber-500/25 px-3 py-2 font-black leading-6 text-amber-100 ring-1 ring-amber-300/60"
                : "font-semibold leading-6"}>{line}</p>
            ))}
            <button type="button" onClick={() => setResultMsg(null)} className="w-full rounded-2xl bg-[var(--accent)] py-3 font-bold text-white">Seguir</button>
          </div>
        </Modal>
      )}
      {!resultMsg && pendingOwned && (
        <LearnModal owned={pendingOwned} data={data} invalidate={invalidate} setNotice={setNotice} />
      )}
      {detail && (
        <CardDetail card={detail} owned={ownedMap.get(detail.id)} data={data} invalidate={invalidate}
          setNotice={setNotice} onClose={() => setDetail(null)} openZoom={openZoom} />
      )}
      {zoom && (
        <CardZoom card={zoom.card} heroName={heroName} level={zoom.level} rarityTier={zoom.rarityTier} onClose={() => setZoom(null)} />
      )}
    </div>
  );
}

// Aprender ataque con 4 equipados: elegir sustituir uno u olvidar el nuevo
function LearnModal({ owned, data, invalidate, setNotice }: {
  owned: Owned; data: State; invalidate: () => void; setNotice: (s: string) => void;
}) {
  const card = getCard(owned.cardId);
  const moveId = owned.pendingLearn[0]!;
  const move = learnset(card).find((m) => m.id === moveId);
  const resolve = useMutation({
    mutationFn: (replaceMoveId: string | null) => api.resolveLearn({ cardId: card.id, moveId, replaceMoveId }),
    onSuccess: invalidate, onError: (e) => setNotice(String(e)),
  });
  if (!move) return null;
  return (
    <Modal title="¡Nuevo ataque!" onClose={() => setNotice("Tienes un ataque pendiente de aprender en tu colección.")}>
      <div className="space-y-3">
        <p className="font-semibold leading-6">
          {cardName(card, data.profile.heroName)} quiere aprender <strong className="text-yellow-300">{move.name}</strong>
          {" "}({move.kind === "apoyo" ? "Apoyo" : move.kind === "ki" ? "Ki" : "Físico"}
          {move.power ? ` · Pot ${move.power}` : ""} · {move.kiCost} Ki).
          Ya tiene 4 ataques equipados: elige cuál sustituye. El sustituido se olvida y solo
          podrá recordarse con un objeto recordador.
        </p>
        <div className="space-y-1.5">
          {owned.equipped.map((id) => {
            const m = learnset(card).find((x) => x.id === id);
            return (
              <button key={id} type="button" disabled={resolve.isPending} onClick={() => resolve.mutate(id)}
                aria-label={`Sustituir ${moveName(card, id)} por ${move.name}`}
                className="flex w-full items-center justify-between rounded-xl bg-[var(--surface2)] px-3 py-2.5 text-left font-bold ring-1 ring-white/15 disabled:opacity-50">
                <span>Sustituir: {moveName(card, id)}</span>
                <span className="text-xs text-[var(--dim)]">{m ? `${m.power ? `Pot ${m.power} · ` : ""}${m.kiCost} Ki` : ""}</span>
              </button>
            );
          })}
        </div>
        <button type="button" disabled={resolve.isPending} onClick={() => resolve.mutate(null)}
          aria-label={`Olvidar ${move.name} y no aprenderlo`}
          className="w-full rounded-xl bg-red-800 py-3 font-bold text-white disabled:opacity-50">
          Olvidar {move.name} (no aprenderlo)
        </button>
      </div>
    </Modal>
  );
}

function Onboarding({ onDone }: { onDone: () => void }) {
  const [error, setError] = useState("");
  const create = useMutation({ mutationFn: () => api.createHero({ gender: "chico" }), onSuccess: onDone, onError: (e) => setError(String(e)) });
  const hero = getCard("shion");
  return (
    <div className="relative h-dvh max-h-dvh overflow-hidden"><SceneBg scene="vacio" /><SafeAreaTopScrim backgroundColor="transparent" />
      <main className="relative mx-auto grid h-full w-full max-w-md grid-rows-[auto_auto_minmax(0,1fr)_auto_auto] items-center gap-[clamp(.3rem,1.2dvh,.8rem)] text-center lg:max-w-4xl" style={{paddingTop:"max(.5rem, env(safe-area-inset-top))",paddingBottom:"max(.5rem, env(safe-area-inset-bottom))",paddingLeft:"max(1rem, env(safe-area-inset-left))",paddingRight:"max(1rem, env(safe-area-inset-right))"}}>
        <p className="font-display text-[clamp(2rem,7dvh,4.5rem)] leading-[.9] text-orange-300 drop-shadow-[0_3px_3px_rgba(0,0,0,.8)]">Dragon Ball<br className="sm:hidden" /> La Última Leyenda</p>
        <p className="font-display text-[clamp(1.25rem,3.4dvh,2rem)] leading-none text-white drop-shadow-[0_2px_2px_rgba(0,0,0,.8)]">Saga 1 · El último saiyan</p>
        <div className="mx-auto h-full min-h-0 w-full max-w-sm overflow-hidden rounded-3xl bg-black/45 p-[clamp(.25rem,1dvh,.6rem)] ring-4 ring-orange-400 shadow-[0_0_24px_rgba(251,146,60,.65)] backdrop-blur-sm">
          <CharacterArt card={hero} displayName="Shion" className="h-full min-h-0 w-full" />
        </div>
        <p className="mx-auto w-full max-w-3xl rounded-2xl bg-black/55 p-[clamp(.45rem,1.4dvh,.8rem)] text-[clamp(.78rem,1.9dvh,1rem)] font-semibold leading-tight text-white/92 backdrop-blur-sm">Eres Shion, saiyan superviviente del exterminio de Glacier. Tu padre Daikon te salvó de bebé; ahora la Tierra es tu refugio… y Glacier viene a por ti.</p>
        <form className="mx-auto w-full max-w-xl space-y-[clamp(.25rem,1dvh,.6rem)]" onSubmit={(e)=>{e.preventDefault();create.mutate();}}>
          {error && <p role="alert" className="text-sm font-bold leading-tight text-red-300">{error}</p>}
          <button type="submit" disabled={create.isPending} className="anim-aura w-full rounded-2xl bg-[var(--accent)] py-[clamp(.55rem,1.7dvh,.9rem)] text-[clamp(1rem,2.4dvh,1.2rem)] font-bold leading-none text-white disabled:opacity-50">{create.isPending?"Creando…":"Empezar la leyenda"}</button>
          <p className="text-[clamp(.72rem,1.7dvh,.9rem)] font-semibold leading-tight text-white/80">Empiezas con Shion, 150 gemas y 20.000 zeni para summons y entrenamiento.</p>
        </form>
      </main></div>
  );
}

function towerBattle(data: State): BattleSession {
  const floor = data.profile.towerFloor;
  const scenes: SceneId[] = ["paramo", "namek", "demonio", "vacio", "bills", "laboratorio"];
  return {
    title: `Torre de entrenamiento · Piso ${floor}`,
    scene: scenes[floor % scenes.length]!,
    mode: "tower",
  };
}

function HomeTab({ data }: {
  data: State; go: (t: Tab) => void; startBattle: (b: BattleSession) => void;
  openZoom: (c: CardDef) => void; openInfo: (c: CardDef) => void;
  invalidate: () => void; setNotice: (s: string) => void;
}) {
  const heroName = data.profile.heroName;
  const heroOwned = [...data.owned]
    .filter((o) => o.cardId==="shion"||o.cardId==="legendario")
    .sort((a, b) => getCard(b.cardId).power - getCard(a.cardId).power)[0];
  const [homeId, setHomeId] = useState(() => localStorage.getItem("db-home-card") ?? "");
  const homeOwned = data.owned.find((o) => o.cardId === homeId);
  const heroCard = homeOwned ? getCard(homeOwned.cardId) : heroOwned ? getCard(heroOwned.cardId) : getCard("shion");
  const shownName = homeOwned ? cardName(heroCard, heroName) : heroName;
  return (
    <section className="fixed inset-x-0 bottom-16 top-14 overflow-hidden">
      <div className="anim-home-zoom absolute inset-0"><SceneBg scene="vacio" blur={false} /></div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#070b1e]/85 via-transparent to-black/30" />
      {[12, 30, 52, 74, 90].map((x, i) => (
        <span key={x} aria-hidden className="anim-ki-rise absolute bottom-[10%] rounded-full"
          style={{ left: `${x}%`, width: 7, height: 7, animationDelay: `${i * 0.55}s`,
            background: "radial-gradient(circle,#fffbe6,#f59e0b 70%,transparent)", boxShadow: "0 0 12px 3px rgba(245,158,11,.85)" }} />
      ))}
      <div className="relative flex h-full w-full min-w-0 flex-col items-center justify-end gap-1 overflow-hidden px-4 pb-2 sm:flex-row sm:justify-center sm:gap-2">
        <h1 className="font-display mb-0 max-w-full shrink-0 truncate text-5xl sm:mb-[8%] sm:min-w-0 sm:shrink leading-none sm:text-7xl text-white drop-shadow-[0_5px_5px_rgba(0,0,0,.95)] lg:text-8xl">{shownName}</h1>
        <CharacterArt key={heroCard.id} card={heroCard} heroName={heroName} rarityTier={(homeOwned ?? heroOwned)?.rarityTier ?? 0} showLabel={false}
          className="anim-floaty h-[72%] w-[min(78vw,420px)] min-w-0 shrink sm:h-[88%] sm:w-[min(42vw,520px)] lg:w-[min(34vw,560px)]" />
      </div>
      <select aria-label="Personaje de la pantalla principal" value={homeOwned ? homeId : ""}
        onChange={(e) => { setHomeId(e.target.value); localStorage.setItem("db-home-card", e.target.value); }}
        className="absolute bottom-3 right-3 z-20 w-11 rounded-full bg-black/55 px-2 py-1.5 text-sm font-bold text-white ring-1 ring-white/30 sm:w-auto sm:max-w-[220px] sm:px-3">
        <option value="">{heroName} (protagonista)</option>
        {[...data.owned].sort((a, b) => getCard(b.cardId).power - getCard(a.cardId).power).map((o) => (
          <option key={o.cardId} value={o.cardId}>{cardName(getCard(o.cardId), heroName)} · {getCard(o.cardId).form}</option>
        ))}
      </select>
    </section>
  );
}

function MasHub({ data, invalidate, setNotice, startBattle, openZoom, openInfo, initialView = "hub" }: {
  data: State; invalidate: () => void; setNotice: (s: string) => void;
  startBattle: (b: BattleSession) => void; openZoom: (c: CardDef) => void; openInfo: (c: CardDef) => void;
  initialView?: "hub" | "pvp";
}) {
  const [view, setView] = useState<"hub" | "pvp" | "entrenar" | "mazo" | "misiones" | "partida">(initialView);
  if (view !== "hub") {
    return (
      <div className="flex h-full min-h-0 flex-col">
        <button type="button" onClick={() => setView("hub")} className="mb-1 flex shrink-0 items-center gap-1 font-bold text-sky-300">
          <ChevronLeft size={18} /> Más
        </button>
        <div className="min-h-0 flex-1">
          {view === "pvp" && <Online data={data} invalidate={invalidate} setNotice={setNotice} />}
          {view === "entrenar" && <Training data={data} startBattle={startBattle} />}
          {view === "mazo" && <Collection mode="cartas" data={data} invalidate={invalidate} setNotice={setNotice} openZoom={openZoom} openInfo={openInfo} />}
          {view === "misiones" && <RewardsPanel data={data} invalidate={invalidate} setNotice={setNotice} />}
          {view === "partida" && <SaveManager invalidate={invalidate} setNotice={setNotice} />}
        </div>
      </div>
    );
  }
  const opts = [
    ["pvp", "PvP · Ranked", Trophy], ["entrenar", "Entrenamiento", Dumbbell],
    ["mazo", "Equipo y figuras", Layers], ["misiones", "Misiones", ListTodo],
    ["partida", "Partida", Menu],
  ] as const;
  return (
    <div className="grid h-full grid-cols-1 content-center gap-2 sm:grid-cols-2 sm:gap-3">
      {opts.map(([id, label, Icon]) => (
        <button key={id} type="button" onClick={() => setView(id)}
          className="db-plate flex h-20 flex-col sm:h-28 items-center justify-center gap-2 font-display text-3xl text-white">
          <Icon size={38} aria-hidden />{label}
        </button>
      ))}
    </div>
  );
}

// Exportar / importar / borrar partida. Borrar e importar sobrescriben la
// partida actual: ambos piden confirmación explícita y cancelar es fácil.
function SaveManager({ invalidate, setNotice }: {
  invalidate: () => void; setNotice: (s: string) => void;
}) {
  const [msg, setMsg] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleteText, setDeleteText] = useState("");
  const [pendingImport, setPendingImport] = useState<{ name: string; content: string } | null>(null);
  const [updating, setUpdating] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  // Actualizar a la última versión publicada en GitHub: pide al service
  // worker que busque versión nueva, limpia las cachés del juego (no la
  // partida, que vive en localStorage) y recarga saltándose la caché.
  const updateGame = async () => {
    setUpdating(true);
    setMsg("Buscando la última versión en GitHub…");
    try {
      if ("serviceWorker" in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg) {
          await reg.update();
          reg.waiting?.postMessage({ type: "SKIP_WAITING" });
        }
      }
      if ("caches" in window) {
        const keys = await caches.keys();
        await Promise.all(keys.filter((k) => k.startsWith("ultima-leyenda")).map((k) => caches.delete(k)));
      }
    } catch { /* sin red o sin SW: la recarga con ?v= sigue forzando fresco */ }
    const url = new URL(window.location.href);
    url.searchParams.set("v", String(Date.now()));
    window.location.replace(url.toString());
  };

  const installGame = async () => {
    const prompt = (window as unknown as { __dbInstallPrompt?: { prompt: () => Promise<void> } }).__dbInstallPrompt;
    if (prompt) { await prompt.prompt(); return; }
    setMsg("Para instalarla: abre el menú ⋮ de Chrome y toca «Instalar aplicación» o «Añadir a pantalla de inicio». Quedará como app, sin entrar al navegador.");
  };

  const exportSave = useMutation({
    mutationFn: () => api.exportSave({}),
    onSuccess: (r) => {
      const blob = new Blob([r.content], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `ultima-leyenda-partida-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setMsg("Partida exportada. Guarda el fichero en un sitio seguro: con él puedes recuperarla importándola.");
    },
    onError: (e) => setNotice(`No se pudo exportar la partida: ${String(e)}`),
  });
  const importSave = useMutation({
    mutationFn: (content: string) => api.importSave({ content }),
    onSuccess: (r) => {
      setPendingImport(null);
      setMsg(r.heroName
        ? `Partida importada: ${r.heroName} con ${r.cards} cartas. ¡A seguir la leyenda!`
        : "Partida importada. Crea tu protagonista para empezar.");
      invalidate();
    },
    onError: (e) => {
      setPendingImport(null);
      setNotice(`No se pudo importar: ${String(e)} Tu partida actual no se ha tocado.`);
    },
  });
  const deleteSave = useMutation({
    mutationFn: () => api.deleteSave({}),
    onSuccess: () => {
      setConfirmDelete(false);
      setDeleteText("");
      invalidate();
    },
    onError: (e) => setNotice(`No se pudo borrar la partida: ${String(e)}`),
  });

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    if (file.size > 5_000_000) {
      setNotice("Ese fichero es demasiado grande para ser una partida (máximo 5 MB). Tu partida actual no se ha tocado.");
      return;
    }
    try {
      const content = await file.text();
      JSON.parse(content);
      setPendingImport({ name: file.name, content });
    } catch {
      setNotice("Ese fichero no es un JSON válido. Elige el fichero de partida exportado por el juego. Tu partida actual no se ha tocado.");
    }
  };

  return (
    <section className="rounded-3xl bg-[var(--surface)] p-4 ring-1 ring-white/10" aria-label="Gestionar partida">
      <h2 className="font-display text-2xl text-orange-300">Tu partida</h2>
      <p className="mb-3 text-sm font-semibold leading-5 text-[var(--dim)]">
        Exporta una copia de seguridad en JSON, importa una partida guardada
        o borra la actual para empezar de cero.
      </p>
      <div className="mb-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
        <button type="button" disabled={updating} onClick={() => void updateGame()}
          className="flex items-center justify-center gap-2 rounded-2xl bg-orange-600 px-4 py-3 font-bold text-white ring-1 ring-orange-300/50 disabled:opacity-50">
          <RefreshCw size={18} aria-hidden /> {updating ? "Actualizando…" : "Actualizar a la última versión"}
        </button>
        <button type="button" onClick={() => void installGame()}
          className="flex items-center justify-center gap-2 rounded-2xl bg-[var(--surface2)] px-4 py-3 font-bold ring-1 ring-white/15">
          <Download size={18} aria-hidden /> Instalar app en el móvil
        </button>
      </div>
      <p className="mb-3 text-xs font-semibold leading-5 text-[var(--dim)]">
        Actualizar descarga la última versión de GitHub y recarga el juego;
        tu partida no se borra. Instalada, se abre desde su icono como una
        app, sin entrar al navegador, y funciona sin conexión.
      </p>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <button type="button" disabled={exportSave.isPending} onClick={() => exportSave.mutate()}
          className="flex items-center justify-center gap-2 rounded-2xl bg-[var(--surface2)] px-4 py-3 font-bold ring-1 ring-white/15 disabled:opacity-50">
          <Download size={18} aria-hidden /> {exportSave.isPending ? "Exportando…" : "Exportar partida"}
        </button>
        <button type="button" disabled={importSave.isPending} onClick={() => fileRef.current?.click()}
          className="flex items-center justify-center gap-2 rounded-2xl bg-[var(--surface2)] px-4 py-3 font-bold ring-1 ring-white/15 disabled:opacity-50">
          <Upload size={18} aria-hidden /> Importar partida
        </button>
        <button type="button" onClick={() => { setDeleteText(""); setConfirmDelete(true); }}
          className="flex items-center justify-center gap-2 rounded-2xl bg-red-950/60 px-4 py-3 font-bold text-red-300 ring-1 ring-red-500/40">
          <Trash2 size={18} aria-hidden /> Borrar partida
        </button>
      </div>
      <input ref={fileRef} type="file" accept="application/json,.json" className="hidden"
        aria-label="Elegir fichero de partida para importar"
        onChange={(e) => { void onFile(e.target.files?.[0]); e.target.value = ""; }} />
      {msg && <p role="status" className="mt-3 rounded-2xl bg-emerald-900/60 p-3 font-semibold">{msg}</p>}

      {pendingImport && (
        <Modal title="Importar partida" onClose={() => setPendingImport(null)}>
          <div className="space-y-3">
            <p className="font-semibold leading-6">
              Vas a importar <strong className="text-yellow-300">{pendingImport.name}</strong>.
              Esto <strong>sobrescribe tu partida actual</strong>: cartas, gemas, zeni,
              equipo y progreso pasarán a ser los del fichero. No hay vuelta atrás
              (exporta antes tu partida si quieres conservarla).
            </p>
            <button type="button" disabled={importSave.isPending}
              onClick={() => importSave.mutate(pendingImport.content)}
              className="w-full rounded-2xl bg-orange-600 py-3 font-bold text-white disabled:opacity-50">
              {importSave.isPending ? "Importando…" : "Sí, importar y sobrescribir"}
            </button>
            <button type="button" disabled={importSave.isPending} onClick={() => setPendingImport(null)}
              className="w-full rounded-2xl bg-[var(--surface2)] py-3 font-bold ring-1 ring-white/15 disabled:opacity-50">
              Cancelar
            </button>
          </div>
        </Modal>
      )}

      {confirmDelete && (
        <Modal title="Borrar partida" onClose={() => setConfirmDelete(false)}>
          <div className="space-y-3">
            <p className="font-semibold leading-6">
              Se borrará <strong>todo</strong>: tus cartas, gemas, zeni, equipo,
              logros y progreso, y volverás a crear protagonista desde cero.
              <strong className="text-red-300"> No hay vuelta atrás.</strong>
              {" "}Si quieres conservarla, cancela y exporta antes tu partida.
            </p>
            <label className="block font-bold" htmlFor="confirm-borrar">
              Escribe BORRAR para confirmar
            </label>
            <input id="confirm-borrar" value={deleteText} autoComplete="off"
              onChange={(e) => setDeleteText(e.target.value)}
              placeholder="BORRAR"
              className="w-full rounded-2xl bg-black/50 px-4 py-3 text-lg font-bold uppercase text-white ring-1 ring-white/30 outline-none focus:ring-red-400" />
            <button type="button"
              disabled={deleteText.trim().toUpperCase() !== "BORRAR" || deleteSave.isPending}
              onClick={() => deleteSave.mutate()}
              className="w-full rounded-2xl bg-red-700 py-3 font-bold text-white disabled:opacity-40">
              {deleteSave.isPending ? "Borrando…" : "Sí, borrar todo"}
            </button>
            <button type="button" disabled={deleteSave.isPending} onClick={() => setConfirmDelete(false)}
              className="w-full rounded-2xl bg-[var(--surface2)] py-3 font-bold ring-1 ring-white/15 disabled:opacity-50">
              Cancelar, conservar mi partida
            </button>
          </div>
        </Modal>
      )}
    </section>
  );
}

function StoryTab({ data, go, startBattle, invalidate, setNotice, onResult, openZoom }: {
  data: State; go: (t: Tab) => void; startBattle: (b: BattleSession) => void; invalidate: () => void;
  setNotice: (s: string) => void; onResult: (lines: string[]) => void;
  openZoom: (c: CardDef) => void;
}) {
  const heroName = data.profile.heroName;
  const gender = data.profile.heroGender ?? "chico";
  const progress = Math.min(CHAPTERS.length, Math.max(0, data.profile.storyChapter));
  const [selectedId, setSelectedId] = useState<number | null>(() => {
    const v = sessionStorage.getItem("db-post-chapter");
    return v ? Number(v) : null;
  });
  const [phase, setPhase] = useState<"pre" | "post">(() =>
    sessionStorage.getItem("db-post-chapter") ? "post" : "pre");
  useEffect(() => { sessionStorage.removeItem("db-post-chapter"); }, []);
  const [arcSel, setArcSel] = useState(() => (STORY_ARCS.find((a) => data.profile.storyChapter < a.to) ?? STORY_ARCS[STORY_ARCS.length - 1]!).arc);
  const [reachedEnd, setReachedEnd] = useState(false);
  useEffect(() => {
    document.body.classList.toggle("modal-open", selectedId !== null);
    return () => document.body.classList.remove("modal-open");
  }, [selectedId]);
  const selected = selectedId !== null
    ? CHAPTERS.find((c) => c.id === selectedId) ?? null : null;
  const complete = useMutation({
    mutationFn: (chapterId: number) => api.completeStoryChapter({ chapterId }),
    onSuccess: (r, chapterId) => {
      invalidate();
      const chapter = CHAPTERS.find((c) => c.id === chapterId);
      if (!r.firstClear) {
        setNotice("Ese capítulo ya estaba completado: no se vuelve a pagar la recompensa.");
        return;
      }
      const lines = [
        `¡Capítulo ${chapterId} completado${chapter ? `: ${renderStoryText(chapter.title, heroName, gender)}` : ""}!`,
        `+${r.stones} gemas`, `+${r.zeni.toLocaleString("es")} zeni`,
        ...r.grantedCards.map((id) =>
          `Nueva figura desbloqueada: ${cardName(getCard(id), heroName)} · ${getCard(id).form}`),
        `Progreso de historia: ${r.storyChapter}/${CHAPTERS.length}.`,
      ];
      if (r.bannerUnlocked) lines.push("¡Has completado la Saga 1 entera!");
      setSelectedId(null);
      onResult(lines);
    },
    onError: (e) => setNotice(String(e)),
  });

  if (selected) {
    const scenes = SAGA1_DIALOGUE[selected.id] ?? SAGA2_DIALOGUE[selected.id] ?? SAGA3_DIALOGUE[selected.id] ?? SAGA4_DIALOGUE[selected.id] ?? SAGA5_DIALOGUE[selected.id] ?? SAGA6_DIALOGUE[selected.id] ?? [];
    const done = selected.id <= progress;
    // El combate jugable va en el momento justo en que empieza la
    // pelea narrada: antes solo llegada/presentación del enemigo
    // («se van a pegar»), se juega el combate y después la narración
    // cuenta qué pasó en esa pelea. Corte auditado por capítulo.
    const cut = selected.noBattle ? undefined : BATTLE_CUT[selected.id];
    const cutScene = cut ? Math.min(cut[0], scenes.length) : scenes.length;
    const cutLine = cut ? cut[1] : 0;
    const rawShown = phase === "pre"
      ? [...scenes.slice(0, cutScene),
         ...(cutLine > 0 && scenes[cutScene]
           ? [{ ...scenes[cutScene], lines: scenes[cutScene].lines.slice(0, cutLine) }]
           : [])]
      : (scenes[cutScene]
          ? [{ ...scenes[cutScene], lines: scenes[cutScene].lines.slice(cutLine) },
             ...scenes.slice(cutScene + 1)]
          : []);
    // Fuera notas de producción («Semilla», cabeceras de arco y reglas
    // internas): no son narración para el jugador.
    const shownScenes = rawShown
      .map((sc) => ({ ...sc, lines: sc.lines.filter((l) =>
        l.speaker !== "Semilla" && !l.text.startsWith("# ") &&
        !/^(Tokens de género|Calendario del plazo|Regla de las grietas, visible|Escala de Yuna frente|Saga 2: Saga del Reino)/.test(l.text)) }))
      .filter((sc) => sc.lines.length > 0);
    const isLastScene = reachedEnd || shownScenes.length === 0;
    const render = (text: string) => renderStoryText(text, heroName, gender);
    return (
      <div className="fixed inset-0 z-[60] flex flex-col overflow-hidden bg-[#070b1e] px-2 pb-safe pt-safe sm:px-3">
        <div className="mx-auto flex h-full min-h-0 w-full max-w-4xl flex-col gap-3 px-1 py-3 lg:max-w-6xl lg:px-3 xl:max-w-7xl">
        <div className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1">
          <button type="button" onClick={() => { setSelectedId(null); setReachedEnd(false); setPhase("pre"); }}
            className="flex items-center gap-1 font-bold text-sky-300">
            <ChevronLeft size={18} /> Todos los capítulos
          </button>
          <nav className="flex flex-wrap items-center gap-1" aria-label="Secciones del juego">
            {([
              ["inicio", "Inicio", Home], ["equipo", "Equipo", Layers],
              ["invocar", "Invocar", Sparkles], ["mas", "Entrenar", Dumbbell],
              ["mas", "Ranked", Trophy],
            ] as [Tab, string, typeof Home][]).map(([id, label, Icon]) => (
              <button key={id} type="button" aria-label={label}
                onClick={() => { setSelectedId(null); setReachedEnd(false); setPhase("pre"); go(id); }}
                className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-xs font-bold text-white ring-1 ring-white/20">
                <Icon size={14} aria-hidden />{label}
              </button>
            ))}
          </nav>
        </div>
        {scenes.length > 0 && (
          <div className="min-h-0 flex-1">
          <MangaReader key={`${selected.id}-${phase}`} chapterId={selected.id} scene={selected.scene}
            scenes={shownScenes} sceneOffset={phase === "post" ? cutScene : 0}
            heroName={heroName} gender={gender}
            battleHeroForm={selected.team.find((f) => f.cardId==="shion"||f.cardId==="legendario")?.cardId}
            initialHeroForm={phase === "post"
              ? selected.team.find((f) => f.cardId==="shion"||f.cardId==="legendario")?.cardId
              : undefined}
            onReachEnd={setReachedEnd} />
          </div>
        )}

        {isLastScene && (
          <section className="flex shrink-0 flex-col gap-2 rounded-3xl bg-[var(--surface)] p-3 ring-1 ring-yellow-300/30">
            {!done && (
              <p className="rounded-2xl bg-amber-500/20 px-3 py-2 font-bold text-amber-100 ring-1 ring-amber-300/40">
                Recompensa al completar: +{selected.rewardStones} gemas · +{selected.rewardZeni.toLocaleString("es")} zeni
                {selected.grantCards.length > 0 && (
                  <> · Nueva figura: {selected.grantCards.map((id) => swapSpouseCardId(id, gender)).map((id) =>
                    `${cardName(getCard(id), heroName)} · ${getCard(id).form}`).join(", ")}</>
                )}
              </p>
            )}
            {selected.noBattle || phase === "post" ? (
              done ? (
                <>
                  <p className="font-semibold">Capítulo ya completado. Puedes releerlo cuando quieras.</p>
                  <button type="button" onClick={() => { setSelectedId(null); setReachedEnd(false); setPhase("pre"); }}
                    className="w-full rounded-2xl bg-[var(--accent)] py-3.5 font-bold text-white">
                    Volver a los capítulos
                  </button>
                </>
              ) : (
                <button type="button" disabled={complete.isPending}
                  onClick={() => complete.mutate(selected.id)}
                  className="anim-aura w-full rounded-2xl bg-[var(--accent)] py-3.5 text-lg font-bold text-white disabled:opacity-50">
                  {complete.isPending ? "Completando…" : `Completar capítulo ${selected.id} y recoger recompensas`}
                </button>
              )
            ) : (
              <>
                <p className="font-bold">
                  Equipo de historia de este capítulo ({selected.team.length}): luchan estos
                  personajes por guion. Tu equipo propio de Equipo va {data.team.length}/6 y no se toca.
                </p>
                <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6 sm:gap-2">
                  {spouseFighters(selected.team, gender).map((f, i) => (
                    <CardTile key={`t-${i}`} card={getCard(f.cardId)} heroName={heroName}
                      level={f.level} small onClick={() => openZoom(getCard(f.cardId))} />
                  ))}
                </div>
                <p className="text-sm font-bold text-red-300">
                  Rivales: {spouseFighters(selected.enemies, gender).map((f) =>
                    `${f.displayLabel ?? cardName(getCard(f.cardId), heroName)} Nv ${f.level}${f.boss ? " (jefe)" : ""}`,
                  ).join(" · ")}
                </p>
                <button type="button"
                  onClick={() => startBattle({
                    title: `Capítulo ${selected.id} · ${renderStoryText(selected.title, heroName, gender)}`,
                    scene: selected.scene, mode: "story", chapterId: selected.id,
                  })}
                  className="anim-aura flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-red-600 py-3.5 text-lg font-bold text-white">
                  <Swords size={20} /> {done ? "Repetir combate del capítulo" : "Ir al combate del capítulo"}
                </button>
                {done && (
                  <p className="text-sm font-semibold text-[var(--dim)]">
                    Al repetirlo ganas una parte de gemas, zeni y XP, sin figuras nuevas.
                  </p>
                )}
                {done && (
                  <button type="button"
                    onClick={() => { setReachedEnd(false); setPhase("post"); }}
                    className="w-full rounded-2xl bg-white/10 py-3 font-bold text-white ring-1 ring-white/25">
                    Leer el resto sin combatir
                  </button>
                )}
              </>
            )}
          </section>
        )}
        </div>
      </div>
    );
  }

  const arc = STORY_ARCS.find((a) => a.arc === arcSel) ?? STORY_ARCS[0];
  return (
    <div className="flex h-full min-h-0 flex-col gap-3 px-1 pb-3 sm:px-2">
      <div className="flex shrink-0 items-end justify-between gap-3 pt-1">
        <h1 className="font-display text-4xl text-orange-300">Historia</h1>
        <p className="font-bold text-yellow-200">{progress}/{CHAPTERS.length} · Siguiente: {Math.min(CHAPTERS.length, progress + 1)}</p>
      </div>
      <div className="grid shrink-0 grid-cols-1 gap-1 sm:grid-cols-7 lg:grid-cols-[repeat(21,minmax(0,1fr))]">
        {STORY_ARCS.map((a) => (
          <button key={a.arc} type="button" onClick={() => setArcSel(a.arc)}
            className={`rounded-xl px-3 py-2.5 font-display text-lg leading-tight ${a.arc === arcSel ? "bg-orange-600 text-white" : "bg-white/10 text-[var(--dim)]"}`}>
            Arco {a.arc}
          </button>
        ))}
      </div>
      <h2 className="shrink-0 font-display text-2xl text-white">
        {arc.title}
        <span className="ml-2 text-base text-[var(--dim)]">Capítulos {arc.from}-{arc.to}</span>
      </h2>
      <div className="grid min-h-0 flex-1 grid-cols-1 content-start gap-3 overflow-y-auto pb-4 pr-1 lg:grid-cols-2 xl:grid-cols-3">
        {CHAPTERS.filter((c) => c.arc === arc.arc).map((chapter) => {
          const done = chapter.id <= progress;
          const unlocked = chapter.id <= progress + 1;
          // La lista anuncia los rivales reales del combate, no el nivel
          // de referencia interno del capítulo: así lista, detalle y
          // combate dicen los mismos niveles.
          const rivalLevels = chapter.enemies.map((f) => f.level);
          const rivalLabel = rivalLevels.length === 0 ? "Solo historia"
            : `Rivales Nv ${Math.min(...rivalLevels)}${Math.max(...rivalLevels) > Math.min(...rivalLevels) ? `-${Math.max(...rivalLevels)}` : ""} · Combate`;
          return (
            <button key={chapter.id} type="button" disabled={!unlocked}
              onClick={() => { setSelectedId(chapter.id); setReachedEnd(false); setPhase("pre"); }}
              aria-label={unlocked ? `Capítulo ${chapter.id}: ${renderStoryText(chapter.title, heroName, gender)}` : `Capítulo ${chapter.id} bloqueado: completa el ${chapter.id - 1}`}
              className={`flex min-h-[84px] items-center gap-3 rounded-2xl p-4 text-left ring-1 ${done ? "bg-emerald-950/55 ring-emerald-400/35" : unlocked ? "bg-[var(--surface)] ring-orange-300/45" : "bg-[var(--surface)] opacity-55 ring-white/10"}`}>
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display ${done ? "bg-emerald-600 text-white" : unlocked ? "bg-orange-600 text-white" : "bg-white/10"}`}>
                {unlocked ? chapter.id : <Lock size={15} aria-hidden />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block break-words font-display text-lg leading-tight text-white sm:text-xl">{renderStoryText(chapter.title, heroName, gender)}</span>
                <span className="mt-1 block break-words text-sm font-semibold leading-snug text-[var(--dim)]">{rivalLabel}{done ? " · ✓" : unlocked ? " · Disponible" : ` · Completa el ${chapter.id - 1}`}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Collection({ mode, data, invalidate, setNotice, openZoom, openInfo }: {
  mode: "equipo" | "cartas";
  data: State; invalidate: () => void; setNotice: (s: string) => void;
  openZoom: (c: CardDef) => void; openInfo: (c: CardDef) => void;
}) {
  const heroName = data.profile.heroName;
  const ownedMap = new Map(data.owned.map((o) => [o.cardId, o]));
  const [search, setSearch] = useState("");
  const [rarity, setRarity] = useState<Rarity | "">("");
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");
  const [onlyOwned, setOnlyOwned] = useState(true);
  const [visible, setVisible] = useState(36);
  const setTeam = useMutation({
    mutationFn: (cardIds: string[]) => api.setTeam({ cardIds }),
    onSuccess: invalidate, onError: (e) => setNotice(String(e)),
  });
  const gender = data.profile.heroGender ?? "chico";
  const visibleCards = CARDS.filter((c) => isCardVisibleForGender(c.id, gender));
  const team = [...new Set(data.team)].filter((id) => ownedMap.has(id) && isCardVisibleForGender(id, gender));
  const toggleTeam = (cardId: string) => {
    if (team.includes(cardId)) setTeam.mutate(team.filter((id) => id !== cardId));
    else if (team.length >= 6) setNotice("El equipo ya tiene 6 figuras. Quita una antes de añadir otra.");
    else setTeam.mutate([...team, cardId]);
  };
  const cards = useMemo(() => visibleCards.filter((c) => {
    const o = ownedMap.get(c.id);
    if (onlyOwned && !o) return false;
    if (rarity && effectiveRarity(c, o?.rarityTier ?? 0) !== rarity) return false;
    if (type && c.type !== type) return false;
    if (category && cardCategory(c).id !== category) return false;
    if (search && !`${cardName(c, heroName)} ${c.form}`.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }).sort((a, b) =>
    RARITY_ORDER.indexOf(effectiveRarity(b, ownedMap.get(b.id)?.rarityTier ?? 0))
    - RARITY_ORDER.indexOf(effectiveRarity(a, ownedMap.get(a.id)?.rarityTier ?? 0)) || b.power - a.power),
  // eslint-disable-next-line react-hooks/exhaustive-deps
  [search, rarity, type, category, onlyOwned, data.owned, heroName, gender]);

  return (
    <div className="h-full min-h-0 space-y-2 overflow-y-auto pb-4 pr-1">
      <section>
        <h1 className="font-display text-xl text-orange-300 sm:text-2xl">Tu equipo ({team.length}/6) · Figuras ({data.owned.length}/{visibleCards.length})</h1>
        <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6 sm:gap-2">
          {team.map((id) => {
            const o = ownedMap.get(id);
            return (
              <div key={id} className="relative rounded-2xl bg-[var(--surface)] p-1.5 ring-1 ring-white/10">
                <button type="button" onClick={() => openZoom(getCard(id))}
                  aria-label={`Ver figura de ${cardName(getCard(id), heroName)}`}
                  className="block w-full transition-transform active:scale-[.97]">
                  <CharacterArt card={getCard(id)} heroName={heroName} rarityTier={o?.rarityTier}
                    showLabel={false} plain className="aspect-square w-full" />
                  <span className="mt-1 block truncate text-center text-xs font-bold leading-tight">
                    {cardName(getCard(id), heroName)}
                  </span>
                  <span className="block text-center text-[10px] font-semibold leading-tight text-[var(--dim)]">
                    Nv {o?.level ?? 1}
                  </span>
                </button>
                <button type="button" onClick={() => openInfo(getCard(id))}
                  aria-label={`Info de ${cardName(getCard(id), heroName)}: ataques y estadísticas`}
                  className="absolute left-1 top-1 z-30 flex h-6 w-6 items-center justify-center rounded-full bg-[#123a7a] text-xs font-bold text-white shadow ring-2 ring-yellow-300">i</button>
                <button type="button" onClick={() => toggleTeam(id)} aria-label={`Quitar a ${cardName(getCard(id), heroName)} del equipo`}
                  className="absolute right-1 top-1 z-30 flex h-6 w-6 text-xs items-center justify-center rounded-full bg-red-600 font-bold text-white shadow">✕</button>
              </div>
            );
          })}
          {Array.from({ length: 6 - team.length }).map((_, i) => (
            <div key={i} className="flex aspect-square items-center justify-center rounded-2xl border-2 border-dashed border-white/20 text-sm font-bold text-[var(--dim)]">Vacío</div>
          ))}
        </div>
      </section>
      <section className="flex flex-col gap-2">
        <div className="grid grid-cols-2 gap-1.5 pb-1 sm:flex">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar figura…" aria-label="Buscar figura"
            className="min-w-0 flex-1 basis-40 rounded-2xl bg-[var(--surface)] px-3 py-2 font-semibold ring-1 ring-white/15 outline-none" />
          <select value={rarity} onChange={(e) => setRarity(e.target.value as Rarity | "")} aria-label="Filtrar por rareza"
            className="rounded-2xl bg-[var(--surface)] px-3 py-2 font-bold ring-1 ring-white/15">
            <option value="">Rareza</option>
            {(["SR", "SSR", "UR", "LR", "DIVINA"] as Rarity[]).map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
          <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Filtrar por tipo"
            className="rounded-2xl bg-[var(--surface)] px-3 py-2 font-bold ring-1 ring-white/15">
            <option value="">Tipo</option>
            {["STR", "AGL", "TEQ", "INT", "PHY"].map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filtrar por categoría"
            className="rounded-2xl bg-[var(--surface)] px-3 py-2 font-bold ring-1 ring-white/15">
            <option value="">Categoría</option>
            {[["saiyan", "Saiyan"], ["divino", "Poder divino"], ["namekiano", "Namekiano"], ["androide", "Androide"],
              ["raza-freezer", "Raza de Freezer"], ["demonio", "Reino Demoníaco"], ["majin", "Majin"],
              ["humano", "Terrícola"], ["exploradores-hielo", "Exploradores de Hielo"], ["fusion", "Fusión"], ["maligno", "Maligno"],
              ["guerrero", "Guerrero"]].map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
          <button type="button" onClick={() => setOnlyOwned(!onlyOwned)} aria-pressed={onlyOwned}
            className={`rounded-2xl px-3 py-2 font-bold ring-1 ring-white/15 ${onlyOwned ? "bg-orange-600 text-white" : "bg-[var(--surface)]"}`}>
            {onlyOwned ? "Solo mías" : "Todas"}
          </button>
        </div>
        {cards.length === 0 && <p className="rounded-2xl bg-[var(--surface)] p-3 font-semibold">Ninguna figura con esos filtros.</p>}
        <div className="grid auto-rows-min grid-cols-3 content-start gap-2 pr-1 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10">
          {cards.slice(0, visible).map((c) => {
            const o = ownedMap.get(c.id);
            return (
              <div key={c.id} className="relative">
                <CardTile card={c} heroName={heroName} level={o?.level} owned={!!o} dupes={o?.dupes}
                  rarityTier={o?.rarityTier} pending={(o?.pendingLearn.length ?? 0) > 0} small
                  onClick={() => openZoom(c)} onInfo={() => openInfo(c)} />
                {o && !team.includes(c.id) && (
                  <button type="button" onClick={() => toggleTeam(c.id)} aria-label={`Añadir a ${cardName(c, heroName)} al equipo`}
                    className="absolute right-1 top-1 z-30 flex h-6 w-6 text-xs items-center justify-center rounded-full bg-emerald-600 font-bold text-white shadow">+</button>
                )}
                {team.includes(c.id) && (
                  <span className="absolute left-1 top-[15%] z-20 rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold text-white">EQUIPO</span>
                )}
              </div>
            );
          })}
        </div>
        {cards.length > visible && (
          <button type="button" onClick={() => setVisible(visible + 36)}
            aria-label={`Mostrar más figuras, quedan ${cards.length - visible}`}
            className="w-full rounded-2xl bg-white/10 py-3 font-bold ring-1 ring-white/20">
            Mostrar más figuras ({visible} de {cards.length})
          </button>
        )}
      </section>
    </div>
  );
}

function CardDetail({ card, owned, data, invalidate, setNotice, onClose, openZoom }: {
  card: CardDef; owned?: Owned; data: State; invalidate: () => void; setNotice: (s: string) => void;
  onClose: () => void; openZoom: (c: CardDef) => void;
}) {
  const heroName = data.profile.heroName;
  const level = owned?.level ?? 1;
  const rarityTier = owned?.rarityTier ?? 0;
  const eff = effectiveRarity(card, rarityTier);
  const stats = statsAt(card, level, rarityTier);
  const [remindTarget, setRemindTarget] = useState<string | null>(null);
  const train = useMutation({
    mutationFn: (sessions: number) => api.trainCard({ cardId: card.id, sessions, idempotencyKey: crypto.randomUUID() }),
    onSuccess: (r) => {
      invalidate();
      if (r.autoLearned.length) {
        setNotice(r.autoLearned.map((a) => `Aprende ${moveName(card, a.moveId)} y lo equipa automáticamente.`).join(" "));
      }
    },
    onError: (e) => setNotice(String(e)),
  });
  const remind = useMutation({
    mutationFn: (args: { moveId: string; replaceMoveId: string | null }) =>
      api.remindMove({ cardId: card.id, moveId: args.moveId, replaceMoveId: args.replaceMoveId, idempotencyKey: crypto.randomUUID() }),
    onSuccess: () => { setRemindTarget(null); invalidate(); },
    onError: (e) => setNotice(String(e)),
  });
  const all = learnset(card);
  const byId = new Map(all.map((m) => [m.id, m]));
  const equipped = owned?.equipped ?? [];
  const forgotten = owned?.forgotten ?? [];
  const pending = owned?.pendingLearn ?? [];
  const nextTierXp = rarityTier < maxRarityTier(card) ? RARITY_TIER_XP[rarityTier] : undefined;
  const statRows: [string, number][] = [
    ["Vida", stats.hp], ["Ataque", stats.atk], ["Defensa", stats.def],
    ["Ataque Ki", stats.kiAtk], ["Defensa Ki", stats.kiDef], ["Velocidad", stats.spd], ["Ki máximo", stats.kiMax],
  ];
  const moveLine = (id: string) => {
    const m = byId.get(id);
    if (!m) return id;
    return `${m.name} · ${m.kind === "apoyo" ? "Apoyo" : m.kind === "ki" ? "Ki" : "Físico"}${m.power ? ` · Pot ${m.power}` : ""} · ${m.kiCost} Ki · Nv ${m.learnLevel}`;
  };
  return (
    <Modal title={`${cardName(card, heroName)} · ${card.form}`} onClose={onClose}>
      <div className="space-y-4">
        <div className="flex gap-3 sm:gap-4">
          <div className="w-24 shrink-0 min-[420px]:w-32 sm:w-36">
            <CardTile card={card} heroName={heroName} level={owned ? level : undefined} owned={!!owned} small
              dupes={owned?.dupes} rarityTier={rarityTier} onClick={() => openZoom(card)} />
          </div>
          <div className="min-w-0 flex-1 space-y-1.5">
            <p className="flex flex-wrap gap-1.5">
              <span className="flex items-center gap-1.5 rounded-full bg-black/45 py-0.5 pl-0.5 pr-2 text-xs font-bold text-white ring-1 ring-white/25">
                <TypeEmblem type={card.type} size={24} /> {card.type} · {TYPE_LABEL[card.type]} · Poder {card.power}
              </span>
              <span className="rounded bg-black/50 px-2 py-0.5 text-xs font-bold ring-1 ring-white/25" style={{ color: cardCategory(card).bolt }}>
                {cardCategory(card).label}
              </span>
              <span className="flex items-center gap-1.5 text-xs font-bold">
                <RarityBadge rarity={eff} tier={rarityTier} size={13} />
                {rarityTier > 0 ? <span className="text-[var(--dim)]">base {card.rarity}</span> : null}
              </span>
              <span className="rounded-full bg-black/45 px-2 py-0.5 text-xs font-bold text-yellow-300 ring-1 ring-white/25"
                role="img" aria-label={`${RARITY_STYLE[eff].stars} estrellas`}>
                <span aria-hidden>{"★".repeat(RARITY_STYLE[eff].stars)}</span>
              </span>
              {card.transformTo && <span className="rounded bg-yellow-600 px-2 py-0.5 text-xs font-bold text-white">Forma siguiente: figura aparte</span>}
            </p>
            {owned ? (
              <>
                <p className="text-sm font-semibold text-[var(--dim)]">
                  Nivel {level}/200 · XP {owned.xp}/{level >= 200 ? "—" : xpForLevel(level)}
                </p>
                <div>
                  <p className="text-sm font-bold text-fuchsia-200">
                    XP de rareza: {owned.rarityXp}{nextTierXp ? ` / ${nextTierXp} para subir a ${effectiveRarity(card, rarityTier + 1)}` : " · rareza máxima"}
                  </p>
                  <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-black/60 ring-1 ring-white/20">
                    <div className="h-full bg-gradient-to-r from-fuchsia-500 to-yellow-300 transition-all"
                      style={{ width: `${nextTierXp ? Math.min(100, (owned.rarityXp / nextTierXp) * 100) : 100}%` }} />
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[var(--dim)]">
                    Cada duplicado da +{RARITY_XP_PER_DUPE} XP de rareza. Mejor rareza = +9% stats por tier.
                    {owned.dupes > 0 ? ` Duplicados: ${owned.dupes}.` : ""}
                  </p>
                </div>
              </>
            ) : (
              <p className="text-sm font-semibold text-[var(--dim)]">
                Aún no la tienes. Stats mostradas a nivel 1.
              </p>
            )}
            <div className="grid grid-cols-1 gap-x-3 gap-y-1 min-[420px]:grid-cols-2">
              {statRows.map(([label, v]) => (
                <p key={label} className="flex justify-between text-sm font-bold">
                  <span className="text-[var(--dim)]">{label}</span>{v.toLocaleString("es")}
                </p>
              ))}
            </div>
            <p className="text-sm font-semibold">★ Ultimate: <span className="text-fuchsia-300">{ultimateMove(card).name}</span> (con el Ki al 80% o más, repetible al volver el Ki al 80%)</p>
          </div>
        </div>

        {owned && (
          <>
            <div className="flex flex-wrap gap-2">
              <button type="button" disabled={train.isPending || level >= 200} onClick={() => train.mutate(1)}
                className="rounded-2xl bg-sky-700 px-4 py-2.5 font-bold text-white disabled:opacity-50">
                Entrenar (600 zeni)
              </button>
              <button type="button" disabled={train.isPending || level >= 200} onClick={() => train.mutate(10)}
                className="rounded-2xl bg-sky-900 px-4 py-2.5 font-bold text-white disabled:opacity-50">
                Entrenar x10 (6.000 zeni)
              </button>
              <span className="flex items-center rounded-2xl bg-white/10 px-3 py-2.5 text-sm font-bold">
                Objetos recordadores: {data.profile.moveReminders}
              </span>
            </div>

            {pending.length > 0 && (
              <p className="rounded-2xl bg-fuchsia-700/50 p-3 font-bold">
                Tiene un ataque pendiente de aprender: {pending.map((id) => moveName(card, id)).join(", ")}.
                Cierra esta ficha y elige qué sustituir u olvidar.
              </p>
            )}

            <div>
              <h3 className="font-display text-xl text-orange-300">Ataques equipados ({equipped.length}/4)</h3>
              <p className="mb-2 text-sm font-semibold text-[var(--dim)]">
                Aprende un ataque cada 5 niveles hasta el 100 y cada 10 después. Si tiene hueco se equipa solo;
                con 4 equipados eliges sustituir uno u olvidar el nuevo. Solo cuestan Ki, sin PP.
              </p>
              <div className="space-y-1.5">
                {equipped.map((id) => (
                  <p key={id} className="rounded-xl bg-orange-600/70 px-3 py-2 text-sm font-bold text-white ring-1 ring-orange-300/60">
                    ✓ {moveLine(id)}
                  </p>
                ))}
                {equipped.length === 0 && <p className="text-sm font-semibold text-[var(--dim)]">Sin ataques equipados todavía.</p>}
              </div>
            </div>

            {forgotten.length > 0 && (
              <div>
                <h3 className="font-display text-xl text-orange-300">Ataques olvidados</h3>
                <p className="mb-2 text-sm font-semibold text-[var(--dim)]">
                  Un ataque olvidado no se puede recordar salvo con un objeto recordador
                  (tienes {data.profile.moveReminders}).
                </p>
                <div className="space-y-1.5">
                  {forgotten.map((id) => (
                    <div key={id} className="rounded-xl bg-[var(--surface2)] px-3 py-2 ring-1 ring-white/10">
                      <div className="flex items-center justify-between gap-2">
                        <span className="min-w-0 text-xs font-bold leading-snug sm:text-sm">{moveLine(id)}</span>
                        <button type="button" disabled={data.profile.moveReminders < 1 || remind.isPending}
                          aria-label={`Recordar ${moveName(card, id)} con un objeto recordador`}
                          onClick={() => {
                            if (equipped.length < 4) remind.mutate({ moveId: id, replaceMoveId: null });
                            else setRemindTarget(remindTarget === id ? null : id);
                          }}
                          className="shrink-0 rounded-xl bg-fuchsia-600 px-3 py-1.5 text-sm font-bold text-white disabled:opacity-40">
                          Recordar
                        </button>
                      </div>
                      {remindTarget === id && equipped.length >= 4 && (
                        <div className="mt-2 space-y-1.5">
                          <p className="text-sm font-semibold text-[var(--dim)]">Elige qué ataque equipado sustituye (pasará a olvidado):</p>
                          {equipped.map((eqId) => (
                            <button key={eqId} type="button" disabled={remind.isPending}
                              aria-label={`Sustituir ${moveName(card, eqId)} por ${moveName(card, id)}`}
                              onClick={() => remind.mutate({ moveId: id, replaceMoveId: eqId })}
                              className="w-full rounded-lg bg-black/40 px-3 py-2 text-left text-sm font-bold ring-1 ring-white/15 disabled:opacity-50">
                              Sustituir: {moveLine(eqId)}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h3 className="font-display text-xl text-orange-300">Ataques que aprenderá</h3>
              <div className="modal-scroll max-h-52 space-y-1.5 pr-1">
                {all.filter((m) => m.learnLevel > level).map((m) => (
                  <p key={m.id} className="flex items-center justify-between gap-2 rounded-lg bg-[var(--surface2)] px-3 py-2 text-sm font-bold opacity-70 ring-1 ring-white/10">
                    <span className="leading-snug">{m.name}</span>
                    <span className="shrink-0 text-xs text-white/70">
                      Nv {m.learnLevel} · {m.kind === "apoyo" ? "Apoyo" : m.kind === "ki" ? "Ki" : "Físico"}
                      {m.power ? ` · Pot ${m.power}` : ""} · {m.kiCost} Ki
                    </span>
                  </p>
                ))}
                {all.every((m) => m.learnLevel <= level) && (
                  <p className="text-sm font-semibold text-[var(--dim)]">Ya ha aprendido todos sus ataques.</p>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}



function RewardsPanel({ data, invalidate, setNotice }: {
  data: State; invalidate: () => void; setNotice: (s: string) => void;
}) {
  const daily = useMutation({
    mutationFn: () => api.claimDaily({}),
    onSuccess: (r) => { invalidate(); setNotice(`Recompensa diaria: +${r.stones} gemas y +${r.zeni.toLocaleString("es-ES")} zeni.`); },
    onError: (e) => setNotice(String(e)),
  });
  const claim = useMutation({
    mutationFn: (achievementId: string) => api.claimAchievement({ achievementId }),
    onSuccess: (r) => {
      invalidate();
      setNotice(`¡Misión reclamada (nivel ${r.level})! +${r.stones} gemas y +${r.zeni.toLocaleString("es")} zeni. Ya está el siguiente nivel, con tu progreso contado.`);
    },
    onError: (e) => setNotice(String(e)),
  });
  const claimAll = useMutation({
    mutationFn: () => api.claimAllMissions({}),
    onSuccess: (r) => {
      invalidate();
      setNotice(r.count > 0
        ? `¡Todas las recompensas cogidas! ${r.count} niveles de misión: +${r.stones} gemas y +${r.zeni.toLocaleString("es")} zeni.`
        : "No había recompensas pendientes de misiones.");
    },
    onError: (e) => setNotice(String(e)),
  });
  const pity = data.profile.summonPity;
  const missions = allMissionStates({
    towerFloor: data.profile.towerFloor,
    cards: data.owned.length,
    wins: data.profile.wins,
    storyChapter: data.profile.storyChapter,
    maxLevel: data.owned.reduce((max, o) => Math.max(max, o.level), 0),
  }, data.profile.achievements);
  const pendingCount = missions.reduce((sum, m) => sum + m.pendingLevels.length, 0);
  const pendingStones = missions.reduce((sum, m) => sum + m.pendingStones, 0);
  const pendingZeni = missions.reduce((sum, m) => sum + m.pendingZeni, 0);
  return (
    <section className="flex h-full min-h-0 flex-col gap-2 rounded-3xl bg-[var(--surface)] p-3 ring-1 ring-yellow-300/30">
      <div>
        <p className="font-display text-xl text-yellow-200">Garantía SSR+ (pity): {pity}/30</p>
        <div className="mt-1 h-3 overflow-hidden rounded-full bg-black/60 ring-1 ring-white/20">
          <div className="h-full bg-gradient-to-r from-fuchsia-500 to-yellow-300 transition-all" style={{ width: `${(pity / 30) * 100}%` }} />
        </div>
      </div>
      <button type="button" disabled={!data.profile.dailyAvailable || daily.isPending}
        onClick={() => daily.mutate()} aria-label="Recoger recompensa diaria de 25 gemas y 6000 zeni"
        className="anim-aura w-full rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 py-3 font-bold text-white disabled:opacity-45">
        {data.profile.dailyAvailable ? "🎁 Recompensa diaria: +25 gemas · +6.000 zeni" : "Recompensa diaria recogida · vuelve mañana"}
      </button>
      <div className="flex min-h-0 flex-1 flex-col gap-1.5">
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
          <p className="font-display text-xl text-orange-300">Misiones infinitas</p>
          <span className="text-sm font-bold text-[var(--dim)]">
            
          </span>
        </div>
        <button type="button" disabled={pendingCount === 0 || claimAll.isPending}
          onClick={() => claimAll.mutate()}
          aria-label={pendingCount > 0
            ? `Coger todas las recompensas: ${pendingCount} niveles, ${pendingStones} gemas y ${pendingZeni} zeni`
            : "Coger todas las recompensas: no hay ninguna pendiente"}
          className="anim-aura w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 py-3 font-bold text-white disabled:opacity-45">
          {claimAll.isPending
            ? "Cogiendo recompensas…"
            : pendingCount > 0
              ? `Coger todas las recompensas (${pendingCount} niveles · +${pendingStones} 💎 · +${pendingZeni.toLocaleString("es")} zeni)`
              : "Coger todas las recompensas (ninguna pendiente)"}
        </button>
        {missions.map((m) => (
          <div key={m.def.id} className="rounded-xl bg-[var(--surface2)] px-2.5 py-1 ring-1 ring-white/10">
            <div className="flex items-center justify-between gap-2">
              <span className="min-w-0 text-xs font-bold leading-snug sm:text-sm">
                {m.def.label} · <span className="text-yellow-200">Nivel {m.level}</span>
                <span className="block text-[var(--dim)]">
                  Progreso {Math.min(m.progress, m.goal)}/{m.goal} {m.def.unit}
                  {" "}· Recompensa +{m.stones} 💎 · +{m.zeni.toLocaleString("es")} zeni
                  {m.pendingLevels.length > 1
                    ? ` · y ${m.pendingLevels.length - 1} niveles más en cadena`
                    : ""}
                </span>
              </span>
              <button type="button" disabled={!m.claimable || claim.isPending}
                onClick={() => claim.mutate(m.def.id)}
                aria-label={`Reclamar misión ${m.def.label}, nivel ${m.level}: ${m.stones} gemas y ${m.zeni} zeni`}
                className="shrink-0 rounded-full bg-orange-600 px-3 py-1.5 text-xs font-bold text-white disabled:opacity-40">
                {m.claimable ? `Reclamar +${m.stones} 💎` : "En curso"}
              </button>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-black/60 ring-1 ring-white/15">
              <div className="h-full bg-gradient-to-r from-emerald-500 to-yellow-300 transition-all"
                style={{ width: `${Math.min(100, (m.progress / Math.max(1, m.goal)) * 100)}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

type SummonResult = { cardId: string; isNew: boolean; dupes: number; rarityTier: number; rarityTierUp: boolean };

function Summon({ data, invalidate, setNotice, openZoom }: {
  data: State; invalidate: () => void; setNotice: (s: string) => void; openZoom: (c: CardDef) => void;
}) {
  const heroName = data.profile.heroName;
  const [phase, setPhase] = useState<"idle" | "charging" | "reveal" | "summary">("idle");
  const [results, setResults] = useState<SummonResult[]>([]);
  const [idx, setIdx] = useState(0);
  const [shenron, setShenron] = useState(false);
  const summon = useMutation({
    mutationFn: (args: { bannerId: string; count: 1 | 10 }) => api.summon({ ...args, idempotencyKey: crypto.randomUUID() }),
    onSuccess: (r, args) => {
      setShenron(args.bannerId === "shenron");
      setResults(r.results);
      setIdx(0);
      setPhase("charging");
      music.sfx("summon");
      invalidate();
      setTimeout(() => { setPhase("reveal"); music.sfx("reveal"); }, 1700);
    },
    onError: (e) => setNotice(String(e)),
  });
  useEffect(() => {
    if (phase === "idle") return;
    document.body.classList.add("modal-open");
    return () => document.body.classList.remove("modal-open");
  }, [phase]);
  const balls = data.profile.dragonBalls;
  const current = results[idx];
  const currentCard = current ? getCard(current.cardId) : null;

  const b = BANNERS[0]; // banner único
  const featured = bannerPool(b, data.profile.heroGender ?? "chico", data.profile.storyChapter)
    .sort((x, y) => y.power - x.power).slice(0, 4);
  return (
    <div className="flex h-full min-h-0 flex-col gap-2">
      <div className="flex shrink-0 flex-wrap gap-1.5">
        <button type="button" disabled={summon.isPending || balls < 7}
          onClick={() => summon.mutate({ bannerId: "shenron", count: 1 })}
          className="ml-auto rounded-xl bg-emerald-700 px-3 py-2 font-display text-lg text-white disabled:opacity-45">
          Shenron {balls}/7
        </button>
      </div>
      <section className="relative min-h-0 flex-1 overflow-hidden rounded-3xl ring-1 ring-yellow-300/50">
        <SceneBg scene="vacio" blur={false} />
        <div className="relative flex h-full flex-col p-4">
          <h1 className="font-display text-3xl text-white drop-shadow sm:text-5xl drop-shadow-[0_3px_3px_rgba(0,0,0,.9)]">{b.name}</h1>
          <p className="max-w-2xl font-semibold text-white/90 drop-shadow">{bannerDescription(b, data.profile.storyChapter)}</p>
          <p className="text-sm font-bold text-orange-200">{b.rates.map(([r, w]) => `${r} ${w}%`).join(" · ")} · Pity SSR+ cada 30</p>
          <div className="flex min-h-0 flex-1 items-end justify-center gap-2">
            {featured.map((c, i) => (
              <div key={c.id} className={`anim-floaty flex min-w-0 flex-1 items-end justify-center ${i === 0 ? "max-w-[240px]" : "max-w-[200px]"}`}>
                <div className="w-full">
                  <CardTile card={c} heroName={heroName} onClick={() => openZoom(c)} />
                </div>
              </div>
            ))}
          </div>
          <div className="grid shrink-0 grid-cols-2 gap-2">
              <button type="button" disabled={summon.isPending || data.profile.stones < b.cost1}
                onClick={() => summon.mutate({ bannerId: b.id, count: 1 })}
                aria-label={`Invocar 1 en ${b.name} por ${b.cost1} gemas`}
                className="flex items-center justify-center gap-1.5 rounded-2xl bg-sky-700 py-3.5 font-display text-2xl text-white disabled:opacity-40">
                Invocar x1 · <Gem size={18} /> {b.cost1}
              </button>
              <button type="button" disabled={summon.isPending || data.profile.stones < b.cost10}
                onClick={() => summon.mutate({ bannerId: b.id, count: 10 })}
                aria-label={`Invocar 10 en ${b.name} por ${b.cost10} gemas`}
                className="anim-aura flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-orange-500 to-fuchsia-600 py-3.5 font-display text-2xl text-white disabled:opacity-40">
                Invocar x10 · <Gem size={18} /> {b.cost10}
              </button>
          </div>
        </div>
      </section>

      {/* Animación de invocación y revelación 1 a 1 */}
      {phase !== "idle" && (
        <div className="overlay-contain fixed inset-0 z-[65] overflow-hidden bg-black" role="dialog" aria-modal="true" aria-label="Invocación">
          <SceneBg scene={shenron ? "demonio" : "vacio"} blur={false} />
          {phase === "charging" && (
            <div className="relative flex h-full flex-col items-center justify-center gap-5 p-6 text-center">
              <div className="anim-summon-flash absolute inset-0 bg-white/70" aria-hidden /><div className="anim-summon-beams absolute inset-[-40%]" aria-hidden />
              <div className="anim-summon-portal relative h-52 w-52 rounded-full ring-4 ring-sky-300/70" style={{background:"conic-gradient(from 0deg,rgba(56,189,248,.0),rgba(56,189,248,.55),rgba(250,204,21,.65),rgba(56,189,248,0))"}} aria-hidden>
                {[0, 1, 2, 3, 4, 5, 6].map((n) => {
                  const angle = (n / 7) * Math.PI * 2;
                  return (
                    <span key={n} className="absolute" style={{
                      left: `${50 + Math.cos(angle) * 42}%`, top: `${50 + Math.sin(angle) * 42}%`,
                      transform: "translate(-50%,-50%)",
                    }}>
                      <DragonBallIcon size={40} stars={n + 1} />
                    </span>
                  );
                })}
                <span className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-300/80 blur-md" />
              </div>
              <p className="font-display text-4xl text-white drop-shadow-[0_3px_3px_rgba(0,0,0,.9)]">
                {shenron ? "¡Shenron, concede mi deseo!" : "¡Invocando…!"}
              </p>
              <p className="font-bold text-yellow-200">El cielo se oscurece y la energía se concentra…</p>
            </div>
          )}
          {phase === "reveal" && current && currentCard && (
            <div className="perspective-card modal-scroll relative flex h-full flex-col items-center justify-center gap-3 p-4 pb-safe pt-safe">
              <p className="font-display text-2xl text-white drop-shadow-[0_2px_3px_rgba(0,0,0,.9)]">
                Figura {idx + 1} de {results.length}
              </p>
              <div key={idx} className="anim-card-reveal w-[min(78vw,340px,calc((100dvh-13rem)*0.736))] shrink-0">
                {tieneGiro(currentCard) ? (
                  <FiguraGiro card={currentCard} heroName={heroName} className="aspect-[640/869] w-full" />
                ) : (
                  <CardTile card={currentCard} heroName={heroName} level={1} full
                    rarityTier={current.rarityTier} dupes={current.isNew ? 0 : current.dupes}
                    onClick={() => openZoom(currentCard)} />
                )}
              </div>
              <p className={`anim-pop rounded-full px-4 py-1.5 font-display text-2xl ring-1 ${
                current.rarityTierUp ? "bg-fuchsia-600 text-white ring-yellow-300"
                : current.isNew ? "bg-emerald-600 text-white ring-emerald-200"
                : "bg-black/65 text-yellow-200 ring-yellow-300/60"}`}>
                {current.rarityTierUp
                  ? `¡Rareza subida a ${effectiveRarity(currentCard, current.rarityTier)}!`
                  : current.isNew ? "¡Figura nueva!"
                  : `Duplicado convertido en +${RARITY_XP_PER_DUPE} XP de rareza`}
              </p>
              <div className="flex w-full max-w-sm gap-2">
                {results.length > 1 && (
                  <button type="button" onClick={() => setPhase("summary")} aria-label="Saltar revelación y ver todas"
                    className="rounded-2xl bg-black/65 px-4 py-3 font-bold text-white ring-1 ring-white/30">
                    Saltar
                  </button>
                )}
                <button type="button" aria-label={idx + 1 < results.length ? "Siguiente figura" : "Ver resumen de la invocación"}
                  onClick={() => {
                    if (idx + 1 < results.length) { setIdx(idx + 1); music.sfx("reveal"); }
                    else setPhase("summary");
                  }}
                  className="flex-1 rounded-2xl bg-[var(--accent)] py-3 text-lg font-bold text-white">
                  {idx + 1 < results.length ? "Siguiente figura" : "Ver todas"}
                </button>
              </div>
            </div>
          )}
          {phase === "summary" && (
            <div className="modal-scroll relative mx-auto flex h-full w-full max-w-2xl flex-col gap-3 p-4 pb-safe pt-safe lg:max-w-4xl">
              <h2 className="font-display mt-auto text-center text-4xl text-white drop-shadow-[0_3px_3px_rgba(0,0,0,.9)]">
                {shenron ? "¡Deseo concedido!" : "¡Invocación completada!"}
              </h2>
              <div className={`grid gap-2 ${results.length > 1 ? "grid-cols-3 sm:grid-cols-5" : "mx-auto w-52 grid-cols-1"}`}>
                {results.map((r, i) => (
                  <div key={i} className="anim-pop relative" style={{ animationDelay: `${i * 80}ms` }}>
                    <CardTile card={getCard(r.cardId)} heroName={heroName} level={1} rarityTier={r.rarityTier}
                      dupes={r.isNew ? 0 : r.dupes} small onClick={() => openZoom(getCard(r.cardId))} />
                    <span className={`absolute left-1 top-[15%] z-20 rounded px-1.5 py-0.5 text-[10px] font-bold text-white ${
                      r.rarityTierUp ? "bg-fuchsia-600" : r.isNew ? "bg-emerald-600" : "bg-slate-600"}`}>
                      {r.rarityTierUp ? "¡RAREZA ↑!" : r.isNew ? "¡NUEVA!" : `Duplicado → +${RARITY_XP_PER_DUPE} XP rareza`}
                    </span>
                  </div>
                ))}
              </div>
              <button type="button" onClick={() => setPhase("idle")} aria-label="Cerrar invocación"
                className="mb-auto w-full shrink-0 rounded-2xl bg-[var(--accent)] py-3.5 text-lg font-bold text-white">
                A mi colección
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Training({ data, startBattle }: { data: State; startBattle: (b: BattleSession) => void }) {
  const ownedMap = new Map(data.owned.map((o) => [o.cardId, o]));
  const teamLevels = data.team.map((id) => ownedMap.get(id)?.level ?? 5);
  const avg = teamLevels.length ? Math.round(teamLevels.reduce((s, v) => s + v, 0) / teamLevels.length) : 5;
  const difficulties: {
    id: Difficulty; label: string; desc: string; levelDelta: number; count: number;
    maxPower: number; xp: number; gems: number; zeni: number; ball: string; scene: SceneId;
  }[] = [
    { id: "facil", label: "Fácil", desc: "Rivales aleatorios un poco por debajo de tu nivel. Para calentar.", levelDelta: -2, count: 3, maxPower: 140, xp: 450, gems: 3, zeni: 600, ball: "3%", scene: "paramo" },
    { id: "normal", label: "Normal", desc: "Rivales aleatorios a tu nivel, distintos en cada intento.", levelDelta: 0, count: 4, maxPower: 185, xp: 800, gems: 5, zeni: 1100, ball: "5%", scene: "namek" },
    { id: "dificil", label: "Difícil", desc: "Rivales parejos, algo por encima y con estrategia: cambios tácticos y ultimates.", levelDelta: 1, count: 5, maxPower: 230, xp: 1400, gems: 8, zeni: 1800, ball: "8%", scene: "laboratorio" },
    { id: "extremo", label: "Extremo", desc: "Equipo completo parejo con jefe, cambios tácticos y ultimates al 80% de Ki para rematar.", levelDelta: 2, count: 6, maxPower: 999, xp: 2400, gems: 12, zeni: 3000, ball: "12%", scene: "vacio" },
  ];
  return (
    <div className="flex h-full min-h-0 flex-col gap-2">
      <h1 className="shrink-0 font-display text-2xl text-orange-300 sm:text-3xl">Entrenamiento contra IA</h1>
      <section className="relative overflow-hidden rounded-3xl ring-1 ring-sky-300/40">
        <SceneBg scene="bills" />
        <div className="relative p-4">
          <h2 className="font-display text-2xl text-white drop-shadow-[0_2px_3px_rgba(0,0,0,.85)]">
            Torre de entrenamiento · Piso {data.profile.towerFloor}
          </h2>
          <p className="hidden font-semibold text-white/92 sm:block">Cada piso, rivales aleatorios más fuertes. Cada 5 pisos, premio gordo de gemas.</p>
          <button type="button" onClick={() => startBattle(towerBattle(data))}
            className="mt-2 rounded-2xl bg-white px-5 py-2.5 font-bold text-sky-800">
            Subir al piso {data.profile.towerFloor}
          </button>
        </div>
      </section>
      <div className="grid min-h-0 flex-1 grid-cols-2 gap-2 xl:grid-cols-4">
        {difficulties.map((d) => (
          <section key={d.id} className="relative overflow-hidden rounded-3xl ring-1 ring-white/15">
            <SceneBg scene={d.scene} />
            <div className="relative p-2.5 sm:p-4">
              <h2 className="font-display text-xl sm:text-2xl text-white drop-shadow-[0_2px_3px_rgba(0,0,0,.85)]">{d.label}</h2>
              <p className="hidden font-semibold text-white/92 sm:block">{d.desc}</p>
              <p className="mt-1 text-sm font-bold text-yellow-200">
                Victoria: +{d.xp} XP · +{d.zeni.toLocaleString("es")} zeni · +{d.gems} gemas · Bola {d.ball}
              </p>
              <p className="text-sm font-semibold text-white/85">
                Rivales random aprox. nivel {Math.max(1, avg + d.levelDelta)} · equipo de {d.count}
              </p>
              <button type="button" onClick={() => startBattle({
                title: `Entrenamiento · ${d.label}`, mode: "training", difficulty: d.id, scene: d.scene,
              })} aria-label={`Entrenar en dificultad ${d.label}: ${d.xp} XP si ganas, rivales aleatorios`}
                className="mt-2 w-full rounded-2xl bg-[var(--accent)] py-2.5 font-bold text-white">
                Luchar
              </button>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function OnlineAvatar({ cardId, heroName, className = "h-14 w-14" }: {
  cardId: string; heroName: string | null; className?: string;
}) {
  const card = getCard(cardId);
  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-full bg-black/40 ring-2 ring-amber-300 ${className}`}
      role="img" aria-label={`Avatar de ${cardName(card, heroName)}`}>
      <CharacterArt card={card} heroName={heroName} showLabel={false} className="h-full w-full" />
    </span>
  );
}

function OnlineProfileForm({ data, invalidate, setNotice, onDone }: {
  data: State; invalidate: () => void; setNotice: (s: string) => void; onDone?: () => void;
}) {
  const current = data.profile.onlineProfile;
  const [name, setName] = useState(current?.name ?? "");
  const [avatarCardId, setAvatarCardId] = useState(current?.avatarCardId ?? "shion");
  const saveProfile = useMutation({
    mutationFn: () => api.createOnlineProfile({ name: name.trim(), avatarCardId }),
    onSuccess: () => { invalidate(); setNotice(""); onDone?.(); },
    onError: (e) => setNotice(e instanceof Error ? e.message : String(e)),
  });
  return (
    <section className="space-y-3 rounded-3xl bg-[var(--surface)] p-4 ring-1 ring-amber-300/40" aria-label="Crear perfil online">
      <div>
        <h2 className="font-display text-2xl text-yellow-200">
          {current ? "Editar perfil online" : "Crea tu perfil online"}
        </h2>
        <p className="font-semibold text-[var(--dim)]">
          Antes de jugar PvP necesitas tu perfil online: elige tu nombre y tu avatar.
          Solo jugarás contra perfiles online creados que estén buscando partida. Sin bots.
        </p>
      </div>
      <label className="block font-bold text-white">
        Nombre online
        <input value={name} onChange={(e) => setName(e.target.value.slice(0, 18))}
          maxLength={18} autoComplete="nickname" placeholder="Tu nombre online"
          className="mt-1 w-full rounded-2xl bg-black/45 px-4 py-3 text-lg font-bold text-white ring-1 ring-white/25 outline-none focus:ring-2 focus:ring-amber-300" />
      </label>
      <div>
        <p className="mb-2 font-bold text-white">Avatar · elige uno de los {CARDS.length} iconos</p>
        <div className="grid max-h-72 grid-cols-4 gap-2 overflow-y-auto pr-1 sm:grid-cols-6" role="radiogroup" aria-label="Avatar online">
          {CARDS.map((card) => {
            const selected = avatarCardId === card.id;
            const label = cardName(card, data.profile.heroName);
            return (
              <button key={card.id} type="button" role="radio" aria-checked={selected}
                aria-label={`Avatar ${label}`} title={label}
                onClick={() => setAvatarCardId(card.id)}
                className={`flex min-w-0 flex-col items-center gap-1 rounded-2xl p-1.5 font-bold transition active:scale-95 ${
                  selected ? "bg-amber-400/25 ring-2 ring-amber-300" : "bg-black/25 ring-1 ring-white/10"}`}>
                <OnlineAvatar cardId={card.id} heroName={data.profile.heroName} className="h-14 w-14 sm:h-16 sm:w-16" />
                <span className="w-full truncate text-center text-[11px] leading-tight text-white">{label}</span>
              </button>
            );
          })}
        </div>
      </div>
      <button type="button" disabled={saveProfile.isPending || name.trim().length < 2}
        onClick={() => saveProfile.mutate()}
        className="w-full rounded-3xl bg-gradient-to-r from-orange-500 to-fuchsia-600 py-3.5 text-lg font-bold text-white disabled:opacity-50">
        {saveProfile.isPending ? "Guardando perfil…" : current ? "Guardar perfil online" : "Crear perfil online"}
      </button>
    </section>
  );
}

function Online({ data, invalidate, setNotice }: { data: State; invalidate: () => void; setNotice: (s: string) => void }) {
  const [editingProfile, setEditingProfile] = useState(false);
  const profile = data.profile.onlineProfile;
  const join = useMutation({ mutationFn: () => api.pvpJoin({}), onSuccess: invalidate, onError: (e) => setNotice(e instanceof Error ? e.message : String(e)) });
  const cancel = useMutation({ mutationFn: () => api.pvpCancel({}), onSuccess: invalidate, onError: (e) => setNotice(e instanceof Error ? e.message : String(e)) });
  const claimSeason = useMutation({
    mutationFn: (season: string) => api.claimSeasonReward({ season }),
    onSuccess: (r) => {
      invalidate();
      setNotice(`Recompensa de ${seasonLabel(r.season)} cobrada: acabaste ${r.rank}.º de ${r.total}. `
        + `+${r.gems} gemas · +${r.zeni.toLocaleString("es")} zeni`
        + (r.dragonBalls ? ` · +${r.dragonBalls} Bola(s) de Dragón` : "")
        + (r.dragonBallsOverflow ? ` (${r.dragonBallsOverflow} bola(s) convertida(s) en gemas por el tope de 7)` : "")
        + ".");
    },
    onError: (e) => setNotice(e instanceof Error ? e.message : String(e)),
  });
  // La clasificación y la recompensa de temporada llegan del servidor
  // online: refrescar mientras estás en la pantalla PvP.
  useEffect(() => {
    const id = setInterval(invalidate, 3000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const seasonEnd = new Date(seasonEndMs(data.profile.season));
  const seasonEndText = seasonEnd.toLocaleDateString("es-ES", {
    day: "numeric", month: "long", timeZone: "Europe/Madrid",
  });
  const myRank = data.mySeasonRank;
  const myReward = myRank ? seasonRewardForRank(myRank.rank) : null;
  const lastClaimed = data.profile.claimedSeasonRewards.at(-1);

  return (
    <div className="h-full space-y-4 overflow-y-auto pb-4 pr-1">
      <h1 className="font-display text-3xl text-orange-300">PvP Ranked</h1>
      <section className="grid grid-cols-3 gap-2 text-center">
        <div className="rounded-2xl bg-[var(--surface)] p-3 ring-1 ring-white/10"><p className="font-display text-2xl text-orange-300">{leagueFor(data.profile.rankedPoints, data.profile.heroGender ?? "chico")}</p><p className="text-xs font-bold text-[var(--dim)]">Liga</p></div>
        <div className="rounded-2xl bg-[var(--surface)] p-3 ring-1 ring-white/10"><p className="font-display text-2xl text-orange-300">{data.profile.rankedPoints}</p><p className="text-xs font-bold text-[var(--dim)]">Puntos · {seasonLabel(data.profile.season)}</p></div>
        <div className="rounded-2xl bg-[var(--surface)] p-3 ring-1 ring-white/10"><p className="font-display text-2xl text-orange-300">{data.profile.seasonWins}V · {data.profile.seasonLosses}D</p><p className="text-xs font-bold text-[var(--dim)]">Esta temporada{myRank ? ` · vas ${myRank.rank}.º de ${myRank.total}` : ""}</p></div>
      </section>

      {!profile || editingProfile ? (
        <OnlineProfileForm data={data} invalidate={invalidate} setNotice={setNotice}
          onDone={() => setEditingProfile(false)} />
      ) : (
        <section className="flex items-center gap-3 rounded-3xl bg-[var(--surface)] p-4 ring-1 ring-amber-300/35" aria-label="Tu perfil online">
          <OnlineAvatar cardId={profile.avatarCardId} heroName={data.profile.heroName} className="h-16 w-16" />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-black uppercase tracking-wide text-amber-200">Tu perfil online</p>
            <p className="truncate font-display text-3xl leading-tight text-white">{profile.name}</p>
            <p className="font-semibold text-[var(--dim)]">Avatar: {cardName(getCard(profile.avatarCardId), data.profile.heroName)}</p>
          </div>
          <button type="button" onClick={() => setEditingProfile(true)}
            className="shrink-0 rounded-2xl bg-white/10 px-4 py-2.5 font-bold text-white ring-1 ring-white/25">
            Editar
          </button>
        </section>
      )}

      <p className="font-semibold text-[var(--dim)]">
        PvP online real por turnos, igual que las batallas de historia. Tu perfil y la
        clasificación viven en el servidor online: los demás perfiles creados salen abajo
        aunque estén desconectados. Solo juegas contra perfiles que estén buscando partida
        a la vez: si no hay nadie buscando, esperas en cola. Nunca contra bots. También
        puedes probar móvil contra PC creando un perfil en cada dispositivo. La batalla se
        abre en su propia pantalla y no se guarda.
        {profile && (data.onlineConnected
          ? ` Conectado al servidor online${data.onlineSearching > 0 ? ` · ${data.onlineSearching} perfil(es) buscando partida ahora` : ""}.`
          : " Conectando con el servidor online…")}
      </p>

      {data.seasonRewards.map((r) => (
        <section key={r.season} className="space-y-2 rounded-3xl bg-[var(--surface)] p-4 ring-2 ring-amber-300/60"
          aria-label={`Recompensa de la temporada ${seasonLabel(r.season)}`}>
          <h2 className="font-display text-2xl text-yellow-200">
            Temporada de {seasonLabel(r.season)} terminada
          </h2>
          <p className="font-semibold leading-6 text-white/90">
            {r.rank
              ? <>Acabaste <strong>{r.rank}.º de {r.total}</strong> con {r.points} puntos ({r.wins}V/{r.losses}D).
                Tu recompensa: <strong>+{r.gems} gemas · +{r.zeni.toLocaleString("es")} zeni
                {r.dragonBalls ? ` · +${r.dragonBalls} Bola(s) de Dragón` : ""}</strong>
                {r.dragonBallsOverflow
                  ? ` (${r.dragonBallsOverflow} bola(s) se convierte(n) en +100 gemas cada una porque ya tienes ${data.profile.dragonBalls}/7).`
                  : "."}</>
              : "Cargando tu puesto final desde el servidor online…"}
          </p>
          <button type="button" disabled={!r.ready || claimSeason.isPending}
            onClick={() => claimSeason.mutate(r.season)}
            className="w-full rounded-3xl bg-gradient-to-r from-amber-500 to-orange-600 py-3.5 text-lg font-bold text-white disabled:opacity-50">
            {claimSeason.isPending ? "Cobrando…"
              : r.ready ? "Cobrar recompensa de temporada"
              : "Cargando clasificación final…"}
          </button>
          {r.standings.length > 0 && (
            <details>
              <summary className="cursor-pointer font-bold text-amber-200">
                Clasificación final de {seasonLabel(r.season)}
              </summary>
              <ol className="mt-2 space-y-1.5">
                {r.standings.map((row, i) => (
                  <li key={i} className={`flex items-center gap-3 rounded-2xl px-3 py-2 font-bold ring-1 ${row.isYou ? "bg-orange-600/70 text-white ring-orange-300" : "bg-black/25 ring-white/10"}`}>
                    {row.avatarCardId && <OnlineAvatar cardId={row.avatarCardId} heroName={data.profile.heroName} className="h-9 w-9" />}
                    <span className="min-w-0 flex-1 leading-snug">{i + 1}. {row.name}</span>
                    <span className="shrink-0">{row.points} pts · {row.wins}V/{row.losses}D</span>
                  </li>
                ))}
              </ol>
            </details>
          )}
        </section>
      ))}

      <section className="rounded-2xl bg-[var(--surface)] p-3 ring-1 ring-yellow-300/30">
        <h2 className="font-display text-xl text-yellow-200">Temporada online · 1 mes</h2>
        <p className="font-semibold leading-6 text-white/90">
          La temporada de {seasonLabel(data.profile.season)} termina el {seasonEndText}.
          Al cambiar de mes la clasificación se resetea: todos volvéis a 1.000 puntos
          y 0V/0D, y cobras recompensa según el puesto en el que acabes: cuanto mejor
          puesto, más gemas, más zeni y más Bolas de Dragón.
          {myRank && myReward
            ? ` Ahora vas ${myRank.rank}.º de ${myRank.total}: si acabara hoy cobrarías +${myReward.gems} gemas, +${myReward.zeni.toLocaleString("es")} zeni${myReward.dragonBalls ? ` y +${myReward.dragonBalls} Bola(s) de Dragón` : ""}.`
            : " Juega PvP esta temporada para entrar en el reparto."}
        </p>
        <ul className="mt-2 space-y-1 font-semibold text-white/90">
          {SEASON_REWARD_TIERS.map((t) => (
            <li key={t.label} className="flex flex-wrap gap-x-2">
              <span className="w-32 shrink-0 font-black text-amber-200">{t.label}</span>
              <span>{t.reward.gems} gemas · {t.reward.zeni.toLocaleString("es")} zeni
                {t.reward.dragonBalls ? ` · ${t.reward.dragonBalls} Bola(s) de Dragón` : ""}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2 font-semibold leading-6 text-white/90">
          Por combate: victoria +8 gemas y +1.200 zeni · derrota +3 gemas y +400 zeni.
          Al subir de rango: bonus de gemas y zeni, y desde Oro una Bola de Dragón
          por hito de rango (tienes {data.profile.dragonBalls}/7).
          {lastClaimed
            ? ` Última temporada cobrada: ${seasonLabel(lastClaimed.season)}, ${lastClaimed.rank}.º de ${lastClaimed.total} (+${lastClaimed.gems} gemas, +${lastClaimed.zeni.toLocaleString("es")} zeni${lastClaimed.dragonBalls ? `, +${lastClaimed.dragonBalls} Bola(s)` : ""}).`
            : ""}
        </p>
      </section>

      {profile && !editingProfile && (data.inQueue ? (
        <section className="rounded-3xl bg-[var(--surface)] p-4 text-center ring-1 ring-white/10" aria-live="polite">
          <div className="mb-2 flex justify-center">
            <OnlineAvatar cardId={profile.avatarCardId} heroName={data.profile.heroName} className="h-20 w-20" />
          </div>
          <p className="font-display text-3xl text-white">Buscando rival online…</p>
          <p className="font-semibold text-[var(--dim)]">
            {profile.name}, estás en cola en el servidor online. En cuanto otro perfil online
            busque partida, se abrirá la batalla a pantalla completa. Sin bots: si no hay
            nadie, seguirás esperando.
          </p>
          <button type="button" onClick={() => cancel.mutate()} disabled={cancel.isPending}
            className="mt-3 rounded-2xl bg-red-800 px-5 py-2.5 font-bold text-white disabled:opacity-50">
            Salir de la cola
          </button>
        </section>
      ) : (
        <button type="button" onClick={() => join.mutate()} disabled={join.isPending || data.team.length === 0}
          className="anim-aura flex w-full items-center justify-center gap-2 rounded-3xl bg-gradient-to-r from-orange-500 to-fuchsia-600 py-4 text-lg font-bold text-white disabled:opacity-50">
          <Swords size={20} /> {data.team.length === 0 ? "Primero forma tu equipo" : "Buscar rival online"}
        </button>
      ))}

      <section>
        <h2 className="font-display mb-2 text-2xl text-orange-300">Clasificación · {seasonLabel(data.profile.season)} (se resetea el {seasonEndText})</h2>
        {data.leaderboard.length === 0 ? (
          <p className="rounded-2xl bg-[var(--surface)] p-3 font-semibold">Crea tu perfil online para entrar en la clasificación.</p>
        ) : (
          <ol className="space-y-1.5">
            {data.leaderboard.map((row, i) => (
              <li key={i} className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 font-bold ring-1 ${row.isYou ? "bg-orange-600/70 text-white ring-orange-300" : "bg-[var(--surface)] ring-white/10"}`}>
                {row.avatarCardId && <OnlineAvatar cardId={row.avatarCardId} heroName={data.profile.heroName} className="h-11 w-11" />}
                <span className="min-w-0 flex-1 leading-snug">{i + 1}. {row.name} <span className="text-sm opacity-75">({leagueFor(row.points, row.heroGender ?? (row.isYou ? data.profile.heroGender : undefined))})</span></span>
                <span className="shrink-0">{row.points} pts · {row.wins}V/{row.losses}D</span>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}

// Pantalla de batalla PvP aparte: ocupa todo el móvil/PC, sin menú PvP,
// sin cabecera ni navegación del juego alrededor. Al salir/abandonar, la
// sesión se limpia y esta pantalla desaparece por completo.
function PvPBattleScreen({ data, invalidate, setNotice, onExit }: {
  data: State; invalidate: () => void; setNotice: (s: string) => void; onExit: () => void;
}) {
  const pvp = data.pvp!;
  const profile = data.profile.onlineProfile;
  const battleState = JSON.parse(pvp.stateJson) as BattleState;
  const active = pvp.status === "active";
  const move = useMutation({
    mutationFn: (choice: Choice) => api.pvpMove({ battleId: pvp.battleId, choice }),
    onSuccess: invalidate, onError: (e) => setNotice(e instanceof Error ? e.message : String(e)),
  });
  const abandon = useMutation({
    mutationFn: () => api.pvpAbandonAndClear({ battleId: pvp.battleId }),
    onSuccess: () => { invalidate(); onExit(); },
    onError: (e) => setNotice(e instanceof Error ? e.message : String(e)),
  });
  const claim = useMutation({
    mutationFn: () => api.pvpClaim({ battleId: pvp.battleId }),
    onSuccess: invalidate, onError: (e) => setNotice(e instanceof Error ? e.message : String(e)),
  });
  const exitAndClear = useMutation({
    mutationFn: () => api.pvpCancel({}),
    onSuccess: () => { invalidate(); onExit(); },
    onError: (e) => setNotice(e instanceof Error ? e.message : String(e)),
  });
  const searchAgain = useMutation({
    mutationFn: () => api.pvpJoin({}),
    onSuccess: () => { invalidate(); onExit(); },
    onError: (e) => setNotice(e instanceof Error ? e.message : String(e)),
  });

  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-[var(--bg)]" aria-label="Batalla PvP">
      <SafeAreaTopScrim backgroundColor="var(--bg)" />
      <header className="flex shrink-0 items-center gap-2 px-3 py-2 sm:gap-3 sm:px-4">
        {profile && <OnlineAvatar cardId={profile.avatarCardId} heroName={data.profile.heroName} className="h-11 w-11 sm:h-14 sm:w-14" />}
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-xl leading-tight text-white sm:text-2xl">
            {profile?.name ?? "Tu perfil"} <span className="text-orange-300">VS</span> {pvp.opponentName}
          </p>
          <p className="hidden truncate text-xs font-bold text-[var(--dim)] min-[420px]:block sm:text-sm">
            {active ? "Batalla PvP online · perfil contra perfil, sin bots"
              : pvp.won ? `¡Ganaste a ${pvp.opponentName}!` : `Perdiste contra ${pvp.opponentName}`}
          </p>
        </div>
        <OnlineAvatar cardId={pvp.opponentAvatar} heroName={data.profile.heroName} className="h-9 w-9 sm:h-14 sm:w-14" />
        {active && (
          <button type="button" onClick={() => abandon.mutate()} disabled={abandon.isPending}
            className="shrink-0 rounded-2xl bg-red-800 px-2.5 py-2 text-sm font-bold text-white disabled:opacity-50 sm:px-4 sm:py-2.5 sm:text-base">
            Abandonar
          </button>
        )}
      </header>

      <div className="min-h-0 flex-1 px-2 pb-2 sm:px-3 sm:pb-3">
        <Arena
          state={battleState} mySide={pvp.side} scene="torneo"
          className="relative h-full w-full overflow-hidden"
          onChoice={active ? (c) => move.mutate(c) : undefined}
          onAbandon={active ? () => abandon.mutate() : undefined}
          busy={move.isPending || abandon.isPending}
          waitingText={active && pvp.waitingOpponent && battleState.pendingSwitch !== pvp.side
            ? `Movimiento enviado. Esperando a ${pvp.opponentName}…` : undefined}
        />
      </div>

      {active ? (
        <div className="flex shrink-0 gap-2 px-3 pb-safe-offset-3 sm:px-4">
          <button type="button" onClick={() => claim.mutate()} disabled={claim.isPending}
            className="flex-1 rounded-2xl bg-sky-700 px-4 py-3 font-bold text-white disabled:opacity-50">
            Reclamar victoria si el rival lleva 60 s sin mover
          </button>
        </div>
      ) : (
        <div className="flex shrink-0 flex-wrap gap-2 px-3 pb-safe-offset-3 sm:px-4">
          <button type="button" onClick={() => exitAndClear.mutate()} disabled={exitAndClear.isPending}
            className="flex-1 rounded-2xl bg-white/10 px-4 py-3.5 font-bold text-white ring-1 ring-white/25 disabled:opacity-50">
            Salir al menú PvP
          </button>
          <button type="button" onClick={() => searchAgain.mutate()} disabled={searchAgain.isPending}
            className="flex-1 rounded-2xl bg-[var(--accent)] px-4 py-3.5 font-bold text-white disabled:opacity-50">
            Buscar otro rival online
          </button>
        </div>
      )}
    </div>
  );
}
