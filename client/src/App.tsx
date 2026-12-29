import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SafeAreaTopScrim, useSpaceViewer } from "@hatch/space-sdk/client";
import {
  BookOpen, ChevronLeft, ChevronRight, Download, Dumbbell, Gem, Home, Layers, Lock, Sparkles,
  Swords, Trash2, Trophy, Upload, Volume2, VolumeX, X,
} from "lucide-react";
import { api, type ApiResponse } from "./api";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../server/src/actions";
import {
  BANNERS, CARDS, RARITY_ORDER, RARITY_TIER_XP, RARITY_XP_PER_DUPE, effectiveRarity,
  getCard, learnset, leagueFor, maxRarityTier, statsAt, ultimateMove, xpForLevel,
  type CardDef, type Rarity,
} from "../../server/src/catalog";
import {
  CHAPTERS, STORY_ARCS, renderStoryText, type SceneId,
} from "../../server/src/story";
import { SAGA1_DIALOGUE } from "../../server/src/story-saga1-dialogue";
import { allMissionStates } from "../../server/src/missions";
import type { BattleState, Choice, Difficulty, FighterInput } from "../../server/src/engine";
import { Arena, PvEBattle, type PveRewards } from "./Battle";
import { music } from "./music";
import {
  CardTile, CardZoom, CharacterArt, DragonBallIcon, DragonRadar, Modal, RARITY_STYLE, RarityBadge, SCENES, SceneBg,
  TYPE_LABEL, TypeEmblem, cardCategory, cardName, setHeroGender, type HeroGender
} from "./ui";

const FIELDS = actionFields<typeof Actions>();

type State = ApiResponse<typeof api, "getState">;
type Owned = State["owned"][number];
type Tab = "inicio" | "historia" | "coleccion" | "invocar" | "entrenar" | "online";

interface BattleSession {
  title: string; difficulty?: Difficulty;
  mode: "story" | "training" | "tower"; scene: SceneId; chapterId?: number;
}
interface ZoomState { card: CardDef; level?: number; rarityTier?: number }

function moveName(card: CardDef, moveId: string): string {
  return learnset(card).find((m) => m.id === moveId)?.name ?? moveId;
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
  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["state"] });

  const inBattle = !!battle;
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
      lines.push(`Nueva carta desbloqueada: ${cardName(getCard(id), heroName)} · ${getCard(id).form}`);
    }
    if (r.dupeCard) lines.push(`Duplicado de ${cardName(getCard(r.dupeCard), heroName)}: +${RARITY_XP_PER_DUPE} XP de rareza.`);
    if (r.chapterId !== undefined) {
      const chapter = CHAPTERS.find((c) => c.id === r.chapterId);
      if (r.firstClear && chapter) {
        lines.push(`¡Capítulo ${chapter.id} completado: ${chapter.title}! Progreso de historia: ${r.storyChapter ?? chapter.id}/${CHAPTERS.length}.`);
      } else if (chapter) {
        lines.push(`Capítulo ${chapter.id} repetido: recompensa reducida, sin cartas nuevas.`);
      }
      if (r.bannerUnlocked) {
        lines.push("¡Has completado la Saga 1 entera! Banner «Personajes Historia» desbloqueado en Invocar.");
        lines.push("SAGA 2 — Continuará...");
      }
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

  if (battle) {
    if (battle.mode !== "story" && playerTeam.length === 0) {
      return (
        <div className="p-6 text-center">
          <p className="font-bold">Necesitas al menos una carta en tu equipo.</p>
          <button type="button" className="mt-3 rounded-xl bg-[var(--accent)] px-5 py-2.5 font-bold text-white" onClick={() => { setBattle(null); setTab("coleccion"); }}>
            Ir a mi colección
          </button>
        </div>
      );
    }
    return (
      <div className="min-h-dvh">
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
    { id: "coleccion", label: "Equipo", Icon: Layers },
    { id: "invocar", label: "Invocar", Icon: Sparkles },
    { id: "entrenar", label: "Entrenar", Icon: Dumbbell },
    { id: "online", label: "Online", Icon: Trophy },
  ];
  const pendingOwned = data.owned.find((o) => o.pendingLearn.length > 0);

  return (
    <div className="min-h-dvh">
      <SafeAreaTopScrim backgroundColor="var(--bg)" />
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070b1e]/92 pt-safe backdrop-blur">
        <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-2 px-3 py-2 lg:max-w-6xl lg:px-6 xl:max-w-7xl">
          <p className="font-display min-w-0 flex-1 truncate text-lg leading-tight text-orange-300 sm:text-xl lg:text-2xl">
            {heroName} <span className="hidden text-sm text-[var(--dim)] sm:inline">· {leagueFor(data.profile.rankedPoints)}</span>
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
            <button type="button" aria-label={soundOn ? "Silenciar música y sonidos" : "Activar música y sonidos"}
              aria-pressed={soundOn}
              onClick={() => { const on = !soundOn; setSoundOn(on); music.setEnabled(on); if (on) music.setMode("menu"); }}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white">
              {soundOn ? <Volume2 size={17} /> : <VolumeX size={17} />}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-4xl px-3 pb-28 pt-3 lg:max-w-6xl lg:px-6 lg:pb-32 xl:max-w-7xl">
        {notice && (
          <p role="status" className="mb-3 rounded-2xl bg-red-900/70 p-3 font-bold">
            {notice} <button type="button" className="ml-2 underline" onClick={() => setNotice("")}>Cerrar</button>
          </p>
        )}
        {tab === "inicio" && <HomeTab data={data} go={setTab} startBattle={setBattle} openZoom={openZoom} openInfo={setDetail} invalidate={invalidate} setNotice={setNotice} />}
        {tab === "historia" && (
          <StoryTab data={data} startBattle={setBattle} invalidate={invalidate}
            setNotice={setNotice} onResult={setResultMsg} openZoom={openZoom} />
        )}
        {tab === "coleccion" && (
          <Collection data={data} invalidate={invalidate} setNotice={setNotice} openZoom={openZoom} openInfo={setDetail} />
        )}
        {tab === "invocar" && <Summon data={data} invalidate={invalidate} setNotice={setNotice} openZoom={openZoom} />}
        {tab === "entrenar" && <Training data={data} startBattle={setBattle} />}
        {tab === "online" && <Online data={data} invalidate={invalidate} setNotice={setNotice} />}
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0a1030]/96 pb-safe backdrop-blur" aria-label="Secciones del juego">
        <div className="mx-auto grid w-full max-w-4xl grid-cols-6 px-1 py-1 lg:max-w-6xl lg:px-6 xl:max-w-7xl">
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
            {resultMsg.map((line, i) => <p key={i} className="font-semibold leading-6">{line}</p>)}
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
                aria-label={`Sustituir ${m?.name ?? id} por ${move.name}`}
                className="flex w-full items-center justify-between rounded-xl bg-[var(--surface2)] px-3 py-2.5 text-left font-bold ring-1 ring-white/15 disabled:opacity-50">
                <span>Sustituir: {m?.name ?? id}</span>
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
  const [name, setName] = useState("Arcamus");
  const [gender, setGender] = useState<HeroGender>("chico");
  const [error, setError] = useState("");
  const create = useMutation({
    mutationFn: (args: { name: string; gender: HeroGender }) => api.createHero(args),
    onSuccess: onDone,
    onError: (e) => setError(String(e)),
  });
  const hero = getCard("hero-base");
  return (
    <div className="relative min-h-dvh overflow-hidden">
      <SceneBg scene="vacio" />
      <SafeAreaTopScrim backgroundColor="transparent" />
      <main className="relative mx-auto flex w-full max-w-md flex-col items-center px-4 pb-24 pt-6 text-center lg:max-w-3xl lg:pt-10">
        <p className="font-display text-5xl leading-10 text-orange-300 drop-shadow-[0_3px_3px_rgba(0,0,0,.8)] lg:text-7xl lg:leading-[3.8rem]">
          Dragon Ball<br />La Última Leyenda
        </p>
        <p className="mt-3 font-display text-2xl text-white drop-shadow-[0_2px_2px_rgba(0,0,0,.8)]">
          Elige a tu protagonista
        </p>
        <div className="mt-2 grid w-full grid-cols-2 gap-3" role="radiogroup" aria-label="Protagonista chico o chica">
          {(["chico", "chica"] as HeroGender[]).map((g) => (
            <button key={g} type="button" role="radio" aria-checked={gender === g}
              aria-label={`Protagonista ${g}`}
              onClick={() => setGender(g)}
              className={`rounded-3xl bg-black/45 p-2 backdrop-blur-sm transition ${
                gender === g
                  ? "ring-4 ring-orange-400 shadow-[0_0_24px_rgba(251,146,60,.65)]"
                  : "opacity-75 ring-1 ring-white/25 hover:opacity-100"}`}>
              <CharacterArt card={hero} heroGender={g} displayName={g === "chica" ? "Chica" : "Chico"}
                className="anim-floaty h-56 w-full min-[420px]:h-64 lg:h-96" />
            </button>
          ))}
        </div>
        <p className="mt-3 rounded-2xl bg-black/55 p-3 font-semibold leading-6 text-white/92 backdrop-blur-sm">
          {gender === "chica"
            ? "Eres la hija de Shallot y la nieta de Daikon en otro universo, la última saiyana de tu época tras el exterminio de Glacier; el Shallot y el Giblet que puedas cruzarte son de otro universo y no tuvieron descendencia."
            : "Eres el hijo de Shallot y el nieto de Daikon en otro universo, el último saiyan de tu época tras el exterminio de Glacier; el Shallot y el Giblet que puedas cruzarte son de otro universo y no tuvieron descendencia."}
          {" "}La Saga 1, la Saga de Morgana, te espera en Historia. ¿Cómo te llamas?
        </p>
        <form className="mt-4 w-full max-w-xl space-y-3" onSubmit={(e) => {
          e.preventDefault();
          const n = name.trim();
          if (n.length < 2) { setError("Elige un nombre de al menos 2 letras."); return; }
          create.mutate({ name: n, gender });
        }}>
          <label className="block text-left font-bold" htmlFor="hero-name">Nombre {gender === "chica" ? "de la protagonista" : "del protagonista"}</label>
          <input id="hero-name" {...FIELDS.createHero.name} value={name} onChange={(e) => setName(e.target.value)}
            placeholder="Ej.: Arcamus" autoComplete="off"
            className="w-full rounded-2xl bg-black/60 px-4 py-3 text-lg font-bold text-white ring-1 ring-white/30 outline-none backdrop-blur focus:ring-orange-400" />
          {error && <p role="alert" className="font-bold text-red-300">{error}</p>}
          <button type="submit" disabled={create.isPending} className="anim-aura w-full rounded-2xl bg-[var(--accent)] py-3.5 text-lg font-bold text-white disabled:opacity-50">
            {create.isPending ? "Creando…" : "Empezar la leyenda"}
          </button>
          <p className="text-sm font-semibold text-white/80">Empiezas con tu carta, 3.000 gemas y 500.000 zeni.</p>
        </form>
      </main>
    </div>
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

function HomeTab({ data, go, startBattle, openZoom, openInfo, invalidate, setNotice }: {
  data: State; go: (t: Tab) => void; startBattle: (b: BattleSession) => void;
  openZoom: (c: CardDef) => void; openInfo: (c: CardDef) => void;
  invalidate: () => void; setNotice: (s: string) => void;
}) {
  const heroName = data.profile.heroName;
  const ownedMap = new Map(data.owned.map((o) => [o.cardId, o]));
  const heroOwned = [...data.owned]
    .filter((o) => o.cardId.startsWith("hero-"))
    .sort((a, b) => getCard(b.cardId).power - getCard(a.cardId).power)[0];
  const heroCard = heroOwned ? getCard(heroOwned.cardId) : getCard("hero-base");
  return (
    <div className="space-y-5">
      {/* Banner principal con escenario y radar */}
      <section className="relative overflow-hidden rounded-3xl ring-1 ring-white/20">
        <SceneBg scene="vacio" blur={false} />
        <div className="relative flex items-end gap-2 p-4">
          <div className="min-w-0 flex-1 pb-1">
            <h1 className="font-display text-4xl leading-9 text-white drop-shadow-[0_3px_3px_rgba(0,0,0,.85)]">{heroName}</h1>
            <p className="font-semibold leading-5 text-white/90 drop-shadow-[0_2px_2px_rgba(0,0,0,.8)]">
              {data.profile.heroGender === "chica"
                ? "Hija de Shallot y nieta de Daikon en otro universo, la última saiyana de su época."
                : "Hijo de Shallot y nieto de Daikon en otro universo, el último saiyan de su época."}
            </p>
            <p className="mt-1 text-sm font-bold text-yellow-200 drop-shadow-[0_2px_2px_rgba(0,0,0,.8)]">
              {heroCard.form} · Nv {heroOwned?.level ?? 1}
            </p>
          </div>
          <CharacterArt card={heroCard} heroName={heroName} rarityTier={heroOwned?.rarityTier ?? 0}
            className="anim-floaty h-40 w-24 shrink-0 min-[420px]:h-44 min-[420px]:w-28 sm:h-52 sm:w-36 lg:h-64 lg:w-44" />
          <div className="hidden shrink-0 flex-col items-center gap-1 sm:flex">
            <DragonRadar balls={data.profile.dragonBalls} size={104} />
            <span className="text-[11px] font-bold text-white/90">Radar Dragón</span>
          </div>
        </div>
      </section>

      <section className="flex items-center gap-4 rounded-3xl bg-[var(--surface)] p-4 ring-1 ring-white/10 sm:hidden">
        <DragonRadar balls={data.profile.dragonBalls} size={96} />
        <div>
          <h2 className="font-display text-2xl text-emerald-300">Radar Dragón</h2>
          <p className="text-sm font-semibold leading-5 text-[var(--dim)]">
            {data.profile.dragonBalls >= 7
              ? "¡Tienes las 7 Bolas! Invoca a Shenron en Invocar."
              : `Te faltan ${7 - data.profile.dragonBalls} Bolas. Caen rara vez en cualquier combate.`}
          </p>
        </div>
      </section>

      <section className="grid grid-cols-4 gap-2 text-center">
        {[
          [`${data.owned.length}`, "Cartas"],
          [`${data.profile.storyChapter}/${CHAPTERS.length}`, "Historia"],
          [`Piso ${data.profile.towerFloor}`, "Torre"],
          [`${data.profile.rankedPoints}`, `Ranked · ${leagueFor(data.profile.rankedPoints)}`],
        ].map(([v, l]) => (
          <div key={l} className="rounded-2xl bg-[var(--surface)] p-2.5 ring-1 ring-white/10">
            <p className="font-display truncate text-xl text-orange-300">{v}</p>
            <p className="truncate text-[11px] font-bold text-[var(--dim)]">{l}</p>
          </div>
        ))}
      </section>

      <section className="relative overflow-hidden rounded-3xl ring-1 ring-orange-300/40">
        <SceneBg scene="vacio" />
        <div className="relative p-4">
          <p className="text-sm font-bold uppercase tracking-wide text-white/85">Historia · Saga 1</p>
          <h2 className="font-display text-3xl text-white drop-shadow-[0_2px_3px_rgba(0,0,0,.85)]">Saga de Morgana</h2>
          <p className="font-semibold text-white/85">
            {data.profile.storyChapter >= CHAPTERS.length
              ? "Saga 1 completada. SAGA 2 — Continuará... Y el banner Personajes Historia está desbloqueado."
              : `60 capítulos con diálogos completos y combates. Llevas ${data.profile.storyChapter}/${CHAPTERS.length}: sigue donde lo dejaste.`}
          </p>
          <button type="button" onClick={() => go("historia")}
            className="mt-2 flex items-center gap-1.5 rounded-2xl bg-white px-5 py-2.5 font-bold text-orange-700">
            <BookOpen size={18} /> {data.profile.storyChapter > 0 ? "Seguir la historia" : "Empezar la historia"}
          </button>
        </div>
      </section>

      <section>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="font-display text-2xl text-orange-300">Tu equipo</h2>
          <button type="button" onClick={() => go("coleccion")} className="font-bold text-sky-300">Editar equipo</button>
        </div>
        {data.team.length === 0 ? (
          <p className="rounded-2xl bg-[var(--surface)] p-3 font-semibold">Equipo vacío. Elige hasta 6 cartas en Equipo.</p>
        ) : (
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {data.team.map((id) => (
              <CardTile key={id} card={getCard(id)} heroName={heroName} level={ownedMap.get(id)?.level}
                rarityTier={ownedMap.get(id)?.rarityTier} dupes={ownedMap.get(id)?.dupes}
                pending={(ownedMap.get(id)?.pendingLearn.length ?? 0) > 0}
                small onClick={() => openZoom(getCard(id))} onInfo={() => openInfo(getCard(id))} />
            ))}
          </div>
        )}
      </section>

      <section className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        <button type="button" onClick={() => go("invocar")} className="rounded-3xl bg-[var(--surface)] p-4 text-left ring-1 ring-white/10">
          <Sparkles className="text-fuchsia-300" size={26} aria-hidden />
          <span className="font-display block text-xl text-white">Invocar</span>
          <span className="text-sm font-semibold text-[var(--dim)]">{data.profile.stones} gemas · hasta Divina · misiones infinitas</span>
        </button>
        <button type="button" onClick={() => go("online")} className="rounded-3xl bg-[var(--surface)] p-4 text-left ring-1 ring-white/10">
          <Trophy className="text-yellow-300" size={26} aria-hidden />
          <span className="font-display block text-xl text-white">Online ranked</span>
          <span className="text-sm font-semibold text-[var(--dim)]">Liga {leagueFor(data.profile.rankedPoints)} · temporada {data.profile.season}</span>
        </button>
        <button type="button" onClick={() => startBattle(towerBattle(data))} className="rounded-3xl bg-[var(--surface)] p-4 text-left ring-1 ring-white/10">
          <Swords className="text-sky-300" size={26} aria-hidden />
          <span className="font-display block text-xl text-white">Torre piso {data.profile.towerFloor}</span>
          <span className="text-sm font-semibold text-[var(--dim)]">Rivales aleatorios contra IA</span>
        </button>
        <button type="button" onClick={() => go("entrenar")} className="rounded-3xl bg-[var(--surface)] p-4 text-left ring-1 ring-white/10">
          <Dumbbell className="text-emerald-300" size={26} aria-hidden />
          <span className="font-display block text-xl text-white">Entrenar</span>
          <span className="text-sm font-semibold text-[var(--dim)]">XP según dificultad · rivales random</span>
        </button>
      </section>
      <p className="text-center text-sm font-semibold text-[var(--dim)]">
        Zeni solo para entrenar cartas · Gemas para summons · Todo combate da zeni y gemas
      </p>

      <SaveManager invalidate={invalidate} setNotice={setNotice} />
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
  const fileRef = useRef<HTMLInputElement>(null);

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

function StoryTab({ data, startBattle, invalidate, setNotice, onResult, openZoom }: {
  data: State; startBattle: (b: BattleSession) => void; invalidate: () => void;
  setNotice: (s: string) => void; onResult: (lines: string[]) => void;
  openZoom: (c: CardDef) => void;
}) {
  const heroName = data.profile.heroName;
  const gender = data.profile.heroGender ?? "chico";
  const progress = Math.min(CHAPTERS.length, Math.max(0, data.profile.storyChapter));
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [sceneIdx, setSceneIdx] = useState(0);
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
        `¡Capítulo ${chapterId} completado${chapter ? `: ${chapter.title}` : ""}!`,
        `+${r.stones} gemas`, `+${r.zeni.toLocaleString("es")} zeni`,
        ...r.grantedCards.map((id) =>
          `Nueva carta desbloqueada: ${cardName(getCard(id), heroName)} · ${getCard(id).form}`),
        `Progreso de historia: ${r.storyChapter}/${CHAPTERS.length}.`,
      ];
      if (r.bannerUnlocked) {
        lines.push("¡Has completado la Saga 1 entera! Banner «Personajes Historia» desbloqueado en Invocar.");
        lines.push("SAGA 2 — Continuará...");
      }
      setSelectedId(null);
      onResult(lines);
    },
    onError: (e) => setNotice(String(e)),
  });

  if (selected) {
    const scenes = SAGA1_DIALOGUE[selected.id] ?? [];
    const scene = scenes[Math.min(sceneIdx, Math.max(0, scenes.length - 1))];
    const done = selected.id <= progress;
    const isLastScene = sceneIdx >= scenes.length - 1;
    const render = (text: string) => renderStoryText(text, heroName, gender);
    return (
      <div className="space-y-4">
        <button type="button" onClick={() => { setSelectedId(null); setSceneIdx(0); }}
          className="flex items-center gap-1 font-bold text-sky-300">
          <ChevronLeft size={18} /> Todos los capítulos
        </button>
        <section className="relative overflow-hidden rounded-3xl ring-1 ring-orange-300/40">
          <SceneBg scene={selected.scene} />
          <div className="relative p-4">
            <p className="text-sm font-bold uppercase tracking-wide text-white/85">
              Arco {selected.arc} · {selected.arcTitle} · Capítulo {selected.id}/{CHAPTERS.length}
            </p>
            <h1 className="font-display text-4xl leading-9 text-white drop-shadow-[0_3px_3px_rgba(0,0,0,.85)]">
              {selected.title}
            </h1>
            <p className="mt-1 font-bold text-yellow-200">
              {selected.kind} · Nivel recomendado {selected.level} · {selected.sceneName}
              {done ? " · Completado" : selected.id === progress + 1 ? " · Siguiente capítulo" : ""}
            </p>
            <p className="mt-2 font-semibold leading-6 text-white/92">{render(selected.synopsis)}</p>
            <p className="mt-2 text-sm font-semibold text-white/85">
              Personajes: {render(selected.characters)}
            </p>
            <p className="mt-1 text-sm font-bold text-emerald-200">
              Recompensa primera vez: {render(selected.rewardText)} · +{selected.rewardStones} gemas
              {" "}· +{selected.rewardZeni.toLocaleString("es")} zeni
            </p>
            {selected.grantCards.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {selected.grantCards.map((id) => (
                  <div key={id} className="w-20">
                    <CardTile card={getCard(id)} heroName={heroName} small
                      onClick={() => openZoom(getCard(id))} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {scene && (
          <section className="space-y-3 rounded-3xl bg-[var(--surface)] p-4 ring-1 ring-white/10"
            aria-label={`Escena ${sceneIdx + 1} de ${scenes.length}`}>
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-2xl text-orange-300">
                {scene.title || `Escena ${sceneIdx + 1}`}
              </h2>
              <span className="shrink-0 text-sm font-bold text-[var(--dim)]">
                Escena {sceneIdx + 1}/{scenes.length}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-black/60 ring-1 ring-white/20">
              <div className="h-full bg-gradient-to-r from-orange-500 to-yellow-300 transition-all"
                style={{ width: `${((sceneIdx + 1) / Math.max(1, scenes.length)) * 100}%` }} />
            </div>
            <div className="space-y-3">
              {scene.lines.map((line, i) => {
                const speaker = render(line.speaker);
                if (line.speaker === "Narración") {
                  return (
                    <p key={i} className="rounded-2xl bg-black/35 p-3 font-semibold italic leading-6 text-white/88 ring-1 ring-white/10">
                      {render(line.text)}
                    </p>
                  );
                }
                return (
                  <div key={i} className="flex items-end gap-3">
                    {line.art && (
                      <CharacterArt card={getCard(line.art)} heroName={heroName}
                        displayName={speaker} showLabel={false}
                        className="h-28 w-20 shrink-0 min-[420px]:h-32 min-[420px]:w-24" />
                    )}
                    <div className="min-w-0 flex-1 rounded-2xl bg-[var(--surface2)] p-3 ring-1 ring-white/10">
                      <p className="font-display text-lg leading-5 text-yellow-200">{speaker}</p>
                      {line.note && (
                        <p className="text-sm font-semibold italic text-[var(--dim)]">({render(line.note)})</p>
                      )}
                      <p className="font-semibold leading-6">{render(line.text)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex gap-2">
              <button type="button" disabled={sceneIdx === 0}
                onClick={() => setSceneIdx(Math.max(0, sceneIdx - 1))}
                className="flex items-center gap-1 rounded-2xl bg-white/10 px-4 py-3 font-bold ring-1 ring-white/20 disabled:opacity-40">
                <ChevronLeft size={18} /> Escena anterior
              </button>
              {!isLastScene && (
                <button type="button" onClick={() => setSceneIdx(sceneIdx + 1)}
                  className="flex flex-1 items-center justify-center gap-1 rounded-2xl bg-[var(--accent)] px-4 py-3 font-bold text-white">
                  Siguiente escena <ChevronRight size={18} />
                </button>
              )}
            </div>
          </section>
        )}

        {isLastScene && (
          <section className="space-y-3 rounded-3xl bg-[var(--surface)] p-4 ring-1 ring-yellow-300/30">
            {selected.noBattle ? (
              done ? (
                <>
                  <p className="font-semibold">Capítulo ya completado. Puedes releerlo cuando quieras.</p>
                  <button type="button" onClick={() => { setSelectedId(null); setSceneIdx(0); }}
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
                <p className="font-semibold leading-6">
                  Combate del capítulo con equipo fijo de la historia y niveles parejos
                  (enemigos a ±1-2, jefe como máximo +2-3).
                  {selected.battleNote ? ` ${render(selected.battleNote)}` : ""}
                </p>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {selected.team.map((f, i) => (
                    <CardTile key={`t-${i}`} card={getCard(f.cardId)} heroName={heroName}
                      level={f.level} small onClick={() => openZoom(getCard(f.cardId))} />
                  ))}
                </div>
                <p className="text-sm font-bold text-red-300">
                  Rivales: {selected.enemies.map((f) =>
                    `${f.displayLabel ?? cardName(getCard(f.cardId), heroName)} Nv ${f.level}${f.boss ? " (jefe)" : ""}`,
                  ).join(" · ")}
                </p>
                <button type="button"
                  onClick={() => startBattle({
                    title: `Capítulo ${selected.id} · ${selected.title}`,
                    scene: selected.scene, mode: "story", chapterId: selected.id,
                  })}
                  className="anim-aura flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-red-600 py-3.5 text-lg font-bold text-white">
                  <Swords size={20} /> {done ? "Repetir combate del capítulo" : "Ir al combate del capítulo"}
                </button>
                {done && (
                  <p className="text-sm font-semibold text-[var(--dim)]">
                    Al repetirlo ganas una parte de gemas, zeni y XP, sin cartas nuevas.
                  </p>
                )}
              </>
            )}
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <section className="relative overflow-hidden rounded-3xl ring-1 ring-orange-300/40">
        <SceneBg scene="vacio" />
        <div className="relative p-4">
          <p className="text-sm font-bold uppercase tracking-wide text-white/85">Historia · Saga 1</p>
          <h1 className="font-display text-4xl leading-9 text-white drop-shadow-[0_3px_3px_rgba(0,0,0,.85)]">
            Saga de Morgana
          </h1>
          <p className="mt-1 font-semibold leading-6 text-white/92">
            {gender === "chica"
              ? "Eres la hija de Shallot y la nieta de Daikon en otro universo, la última saiyana tras el exterminio de Glacier. Nadie sabe quién eres: solo les resulta familiar tu ki, parecido al de Shallot."
              : "Eres el hijo de Shallot y el nieto de Daikon en otro universo, el último saiyan tras el exterminio de Glacier. Nadie sabe quién eres: solo les resulta familiar tu ki, parecido al de Shallot."}
          </p>
          <p className="mt-2 font-bold text-yellow-200">
            Progreso: {progress}/{CHAPTERS.length} capítulos
            {progress >= CHAPTERS.length
              ? " · Saga 1 completada · Banner Personajes Historia desbloqueado"
              : ` · Siguiente: capítulo ${progress + 1}`}
          </p>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-black/60 ring-1 ring-white/25">
            <div className="h-full bg-gradient-to-r from-orange-500 to-yellow-300 transition-all"
              style={{ width: `${(progress / CHAPTERS.length) * 100}%` }} />
          </div>
        </div>
      </section>

      {STORY_ARCS.map((arc) => (
        <section key={arc.arc} className="space-y-2">
          <h2 className="font-display text-2xl text-orange-300">
            Arco {arc.arc} — {arc.title}
            <span className="ml-2 text-base text-[var(--dim)]">Capítulos {arc.from}-{arc.to}</span>
          </h2>
          <div className="space-y-1.5">
            {CHAPTERS.filter((c) => c.arc === arc.arc).map((chapter) => {
              const done = chapter.id <= progress;
              const unlocked = chapter.id <= progress + 1;
              return (
                <button key={chapter.id} type="button" disabled={!unlocked}
                  onClick={() => { setSelectedId(chapter.id); setSceneIdx(0); }}
                  aria-label={unlocked
                    ? `${done ? "Releer" : "Jugar"} capítulo ${chapter.id}: ${chapter.title}`
                    : `Capítulo ${chapter.id} bloqueado: ${chapter.title}. Completa antes el capítulo ${progress + 1}`}
                  className={`flex w-full items-center gap-3 rounded-2xl p-3 text-left ring-1 transition ${
                    done ? "bg-emerald-950/55 ring-emerald-400/35"
                      : unlocked ? "bg-[var(--surface)] ring-orange-300/45"
                        : "bg-[var(--surface)] opacity-55 ring-white/10"}`}>
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-lg ${
                    done ? "bg-emerald-600 text-white" : unlocked ? "bg-orange-600 text-white" : "bg-white/10"}`}>
                    {unlocked ? chapter.id : <Lock size={18} aria-hidden />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-xl leading-5 text-white">
                      {chapter.id}. {chapter.title}
                    </span>
                    <span className="block text-sm font-semibold leading-5 text-[var(--dim)]">
                      {chapter.kind} · Nivel recomendado {chapter.level}
                      {chapter.noBattle ? " · Solo historia" : " · Con combate"}
                      {done ? " · Completado" : unlocked ? " · Disponible" : ` · Bloqueado: completa el ${progress + 1}`}
                    </span>
                  </span>
                  {unlocked && <ChevronRight className="shrink-0 text-orange-300" size={22} aria-hidden />}
                </button>
              );
            })}
          </div>
        </section>
      ))}

      <section className={`relative overflow-hidden rounded-3xl ring-1 ${
        progress >= CHAPTERS.length ? "ring-yellow-300/70" : "ring-white/15"}`}>
        <SceneBg scene="vacio" />
        <div className="relative p-5 text-center">
          <p className="text-sm font-bold uppercase tracking-wide text-white/85">
            {progress >= CHAPTERS.length ? "Saga 1 completada" : "Al completar el capítulo 60"}
          </p>
          <h2 className="font-display mt-1 text-4xl text-white drop-shadow-[0_3px_3px_rgba(0,0,0,.85)]">
            SAGA 2 — Continuará...
          </h2>
          <p className="mx-auto mt-1 max-w-md font-semibold text-white/90">
            {progress >= CHAPTERS.length
              ? "Morgana está sellada y Daikon purificado vive como mentor. La chispa divina sigue dormida… todavía. El banner Personajes Historia ya está desbloqueado en Invocar."
              : "Termina la Saga de Morgana para desbloquear el banner Personajes Historia y ver qué viene después."}
          </p>
        </div>
      </section>
    </div>
  );
}

function Collection({ data, invalidate, setNotice, openZoom, openInfo }: {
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
  const team = data.team.filter((id) => ownedMap.has(id));
  const toggleTeam = (cardId: string) => {
    if (team.includes(cardId)) setTeam.mutate(team.filter((id) => id !== cardId));
    else if (team.length >= 6) setNotice("El equipo ya tiene 6 cartas. Quita una antes de añadir otra.");
    else setTeam.mutate([...team, cardId]);
  };
  const cards = useMemo(() => CARDS.filter((c) => {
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
  [search, rarity, type, category, onlyOwned, data.owned, heroName]);

  return (
    <div className="space-y-4">
      <section>
        <h1 className="font-display text-3xl text-orange-300">Tu equipo ({team.length}/6)</h1>
        <p className="mb-2 font-semibold text-[var(--dim)]">
          Combate 1 vs 1 con cambios. Toca una carta para verla ampliada y el botón
          <strong className="text-white"> i </strong>para sus ataques y stats. Cada personaje tiene su propio ultimate.
        </p>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {team.map((id) => {
            const o = ownedMap.get(id);
            return (
              <div key={id} className="relative">
                <CardTile card={getCard(id)} heroName={heroName} level={o?.level} rarityTier={o?.rarityTier}
                  dupes={o?.dupes} pending={(o?.pendingLearn.length ?? 0) > 0} small
                  onClick={() => openZoom(getCard(id))} onInfo={() => openInfo(getCard(id))} />
                <button type="button" onClick={() => toggleTeam(id)} aria-label={`Quitar a ${cardName(getCard(id), heroName)} del equipo`}
                  className="absolute right-1 top-1 z-30 flex h-7 w-7 items-center justify-center rounded-full bg-red-600 font-bold text-white shadow">✕</button>
              </div>
            );
          })}
          {Array.from({ length: 6 - team.length }).map((_, i) => (
            <div key={i} className="flex aspect-[3/4.15] items-center justify-center rounded-2xl border-2 border-dashed border-white/20 text-sm font-bold text-[var(--dim)]">Vacío</div>
          ))}
        </div>
      </section>

      <section className="space-y-2">
        <h2 className="font-display text-2xl text-orange-300">Colección ({data.owned.length}/{CARDS.length})</h2>
        <div className="flex flex-wrap gap-2">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar carta…" aria-label="Buscar carta"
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
              ["humano", "Terrícola"], ["fusion", "Fusión"], ["maligno", "Maligno"],
              ["guerrero", "Guerrero"]].map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
          <button type="button" onClick={() => setOnlyOwned(!onlyOwned)} aria-pressed={onlyOwned}
            className={`rounded-2xl px-3 py-2 font-bold ring-1 ring-white/15 ${onlyOwned ? "bg-orange-600 text-white" : "bg-[var(--surface)]"}`}>
            {onlyOwned ? "Solo mías" : "Todas"}
          </button>
        </div>
        <p className="text-sm font-semibold text-[var(--dim)]">
          Tipos: STR rojo · AGL azul · TEQ verde · INT violeta · PHY ámbar.
          Rueda: STR vence a PHY · PHY a INT · INT a TEQ · TEQ a AGL · AGL a STR.
          Los duplicados dan XP de rareza: mejor rareza, mejores stats.
        </p>
        {cards.length === 0 && <p className="rounded-2xl bg-[var(--surface)] p-3 font-semibold">Ninguna carta con esos filtros.</p>}
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10">
          {cards.slice(0, visible).map((c) => {
            const o = ownedMap.get(c.id);
            return (
              <div key={c.id} className="relative">
                <CardTile card={c} heroName={heroName} level={o?.level} owned={!!o} dupes={o?.dupes}
                  rarityTier={o?.rarityTier} pending={(o?.pendingLearn.length ?? 0) > 0} small
                  onClick={() => openZoom(c)} onInfo={() => openInfo(c)} />
                {o && !team.includes(c.id) && (
                  <button type="button" onClick={() => toggleTeam(c.id)} aria-label={`Añadir a ${cardName(c, heroName)} al equipo`}
                    className="absolute right-1 top-1 z-30 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 font-bold text-white shadow">+</button>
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
            aria-label={`Mostrar más cartas, quedan ${cards.length - visible}`}
            className="w-full rounded-2xl bg-white/10 py-3 font-bold ring-1 ring-white/20">
            Mostrar más cartas ({visible} de {cards.length})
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
                <TypeEmblem type={card.type} size={24} /> {TYPE_LABEL[card.type]}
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
              {card.transformTo && <span className="rounded bg-yellow-600 px-2 py-0.5 text-xs font-bold text-white">Se transforma en combate</span>}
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
                Entrenar (800 zeni)
              </button>
              <button type="button" disabled={train.isPending || level >= 200} onClick={() => train.mutate(10)}
                className="rounded-2xl bg-sky-900 px-4 py-2.5 font-bold text-white disabled:opacity-50">
                Entrenar x10 (8.000 zeni)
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
                        <span className="min-w-0 text-sm font-bold leading-snug">{moveLine(id)}</span>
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
    <section className="space-y-3 rounded-3xl bg-[var(--surface)] p-4 ring-1 ring-yellow-300/30">
      <div>
        <p className="font-display text-xl text-yellow-200">Garantía SSR+ (pity): {pity}/30</p>
        <div className="mt-1 h-3 overflow-hidden rounded-full bg-black/60 ring-1 ring-white/20">
          <div className="h-full bg-gradient-to-r from-fuchsia-500 to-yellow-300 transition-all" style={{ width: `${(pity / 30) * 100}%` }} />
        </div>
        <p className="mt-1 text-sm font-semibold text-[var(--dim)]">
          Si en 30 tiradas no te sale un SSR o mejor, la tirada 30 lo garantiza. Te faltan {30 - pity} tiradas como máximo.
        </p>
      </div>
      <button type="button" disabled={!data.profile.dailyAvailable || daily.isPending}
        onClick={() => daily.mutate()} aria-label="Recoger recompensa diaria de 60 gemas y 20000 zeni"
        className="anim-aura w-full rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 py-3 font-bold text-white disabled:opacity-45">
        {data.profile.dailyAvailable ? "🎁 Recompensa diaria: +60 gemas · +20.000 zeni" : "Recompensa diaria recogida · vuelve mañana"}
      </button>
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-display text-xl text-orange-300">Misiones infinitas</p>
          <span className="text-sm font-bold text-[var(--dim)]">
            Niveles sin fin: al reclamar uno aparece el siguiente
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
          <div key={m.def.id} className="rounded-xl bg-[var(--surface2)] px-3 py-2.5 ring-1 ring-white/10">
            <div className="flex items-center justify-between gap-2">
              <span className="min-w-0 text-sm font-bold leading-snug">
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

  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl text-orange-300">Invocaciones</h1>
      <p className="font-semibold text-[var(--dim)]">
        Tienes <strong className="text-white">{data.profile.stones} gemas</strong>. En summons salen
        los personajes de Dragon Ball y todos los personajes creados de la historia (Shallot, Giblet, Shallet, Aka, Glacier, Morgana, Daikon…);
        las formas del protagonista no salen en summons, se ganan en la Saga 1.
        Rarezas: SR → SSR → UR → LR → Divina. Los duplicados se consumen al instante
        y se convierten en XP de rareza: nunca quedan duplicados en tu colección.
      </p>
      <RewardsPanel data={data} invalidate={invalidate} setNotice={setNotice} />

      {/* Invocación especial por Bolas de Dragón */}
      <section className="relative overflow-hidden rounded-3xl ring-1 ring-emerald-300/40">
        <SceneBg scene="vacio" />
        <div className="relative flex flex-wrap items-center gap-4 p-4">
          <DragonRadar balls={balls} size={118} />
          <div className="min-w-0 flex-1 basis-56">
            <h2 className="font-display text-3xl text-white drop-shadow-[0_2px_3px_rgba(0,0,0,.85)]">Invocación de Shenron</h2>
            <div className="my-1.5 flex gap-1" aria-hidden>
              {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                <DragonBallIcon key={n} size={26} stars={n} dim={balls < n} />
              ))}
            </div>
            <p className="font-semibold text-white/92 drop-shadow-[0_2px_2px_rgba(0,0,0,.85)]">
              Reúne las 7 Bolas de Dragón (caen rara vez en cualquier combate) y Shenron te concederá
              una carta LR o Divina garantizada.
            </p>
            <button type="button" disabled={summon.isPending || balls < 7}
              onClick={() => summon.mutate({ bannerId: "shenron", count: 1 })}
              aria-label={balls >= 7 ? "Invocar a Shenron con las 7 Bolas de Dragón" : `Te faltan ${7 - balls} Bolas de Dragón para invocar a Shenron`}
              className="anim-aura mt-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 px-5 py-3 font-bold text-white disabled:opacity-45">
              {balls >= 7 ? "¡Sal, Shenron, y concede mi deseo!" : `Bolas de Dragón: ${balls}/7`}
            </button>
          </div>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
      {BANNERS.map((b) => {
        const locked = !!b.lockedUntilStory && data.profile.storyChapter < b.lockedUntilStory;
        return (
        <section key={b.id} className={`rounded-3xl bg-[var(--surface)] p-4 ring-1 ${locked ? "ring-white/10" : "ring-yellow-300/40"}`}>
          <h2 className="flex items-center gap-2 font-display text-2xl text-white">
            {locked && <Lock className="text-yellow-200" size={22} aria-hidden />}{b.name}
          </h2>
          <p className="font-semibold text-[var(--dim)]">{b.desc}</p>
          {locked && (
            <div className="mt-2 rounded-2xl bg-black/40 p-3 ring-1 ring-yellow-300/30">
              <p className="font-bold text-yellow-200">
                🔒 Bloqueado: completa la Saga 1 entera (capítulo {b.lockedUntilStory}) para desbloquearlo.
              </p>
              <p className="text-sm font-semibold text-white/85">
                Progreso de historia: {data.profile.storyChapter}/{b.lockedUntilStory} capítulos.
              </p>
              <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-black/60 ring-1 ring-white/20">
                <div className="h-full bg-gradient-to-r from-orange-500 to-yellow-300 transition-all"
                  style={{ width: `${(data.profile.storyChapter / (b.lockedUntilStory ?? 60)) * 100}%` }} />
              </div>
            </div>
          )}
          {!locked && b.lockedUntilStory && (
            <p className="mt-2 font-bold text-emerald-300">
              ¡Desbloqueado por completar la Saga 1! Solo personajes creados de la historia.
            </p>
          )}
          <p className="mt-1 text-sm font-bold text-orange-200">{b.rates.map(([r, w]) => `${r} ${w}%`).join(" · ")}</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button type="button" disabled={locked || summon.isPending || data.profile.stones < b.cost1}
              onClick={() => summon.mutate({ bannerId: b.id, count: 1 })}
              aria-label={`Invocar 1 en ${b.name} por ${b.cost1} gemas`}
              className="flex items-center justify-center gap-1.5 rounded-2xl bg-sky-700 py-3 font-bold text-white disabled:opacity-40">
              Invocar x1 · <Gem size={16} /> {b.cost1}
            </button>
            <button type="button" disabled={locked || summon.isPending || data.profile.stones < b.cost10}
              onClick={() => summon.mutate({ bannerId: b.id, count: 10 })}
              aria-label={`Invocar 10 en ${b.name} por ${b.cost10} gemas`}
              className="anim-aura flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-orange-500 to-fuchsia-600 py-3 font-bold text-white disabled:opacity-40">
              Invocar x10 · <Gem size={16} /> {b.cost10}
            </button>
          </div>
          <p className="mt-1.5 text-xs font-semibold text-[var(--dim)]">La multi x10 garantiza al menos un SR y sale más barata que 10 tiradas sueltas. Revelación carta a carta. Pity SSR+ cada 30 tiradas, compartido entre banners.</p>
        </section>
        );
      })}
      </div>

      {/* Animación de invocación y revelación 1 a 1 */}
      {phase !== "idle" && (
        <div className="overlay-contain fixed inset-0 z-[65] overflow-hidden bg-black" role="dialog" aria-modal="true" aria-label="Invocación">
          <SceneBg scene={shenron ? "demonio" : "vacio"} blur={false} />
          {phase === "charging" && (
            <div className="relative flex h-full flex-col items-center justify-center gap-5 p-6 text-center">
              <div className="anim-lightning absolute inset-0 bg-white/25" aria-hidden />
              <div className="anim-summon-charge relative h-44 w-44" aria-hidden>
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
                Carta {idx + 1} de {results.length}
              </p>
              <div key={idx} className="anim-card-reveal w-[min(78vw,340px,calc((100dvh-13rem)*0.714))] shrink-0">
                <CardTile card={currentCard} heroName={heroName} level={1} full
                  rarityTier={current.rarityTier} dupes={current.isNew ? 0 : current.dupes}
                  onClick={() => openZoom(currentCard)} />
              </div>
              <p className={`anim-pop rounded-full px-4 py-1.5 font-display text-2xl ring-1 ${
                current.rarityTierUp ? "bg-fuchsia-600 text-white ring-yellow-300"
                : current.isNew ? "bg-emerald-600 text-white ring-emerald-200"
                : "bg-black/65 text-yellow-200 ring-yellow-300/60"}`}>
                {current.rarityTierUp
                  ? `¡Rareza subida a ${effectiveRarity(currentCard, current.rarityTier)}!`
                  : current.isNew ? "¡Carta nueva!"
                  : `Duplicado convertido en +${RARITY_XP_PER_DUPE} XP de rareza`}
              </p>
              <div className="flex w-full max-w-sm gap-2">
                {results.length > 1 && (
                  <button type="button" onClick={() => setPhase("summary")} aria-label="Saltar revelación y ver todas"
                    className="rounded-2xl bg-black/65 px-4 py-3 font-bold text-white ring-1 ring-white/30">
                    Saltar
                  </button>
                )}
                <button type="button" aria-label={idx + 1 < results.length ? "Siguiente carta" : "Ver resumen de la invocación"}
                  onClick={() => {
                    if (idx + 1 < results.length) { setIdx(idx + 1); music.sfx("reveal"); }
                    else setPhase("summary");
                  }}
                  className="flex-1 rounded-2xl bg-[var(--accent)] py-3 text-lg font-bold text-white">
                  {idx + 1 < results.length ? "Siguiente carta" : "Ver todas"}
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
    { id: "facil", label: "Fácil", desc: "Rivales aleatorios un poco por debajo de tu nivel. Para calentar.", levelDelta: -2, count: 3, maxPower: 140, xp: 300, gems: 2, zeni: 900, ball: "3%", scene: "paramo" },
    { id: "normal", label: "Normal", desc: "Rivales aleatorios a tu nivel, distintos en cada intento.", levelDelta: 0, count: 4, maxPower: 185, xp: 540, gems: 4, zeni: 1620, ball: "5%", scene: "namek" },
    { id: "dificil", label: "Difícil", desc: "Rivales parejos, algo por encima y con estrategia: cambios y transformaciones.", levelDelta: 1, count: 5, maxPower: 230, xp: 960, gems: 7, zeni: 2880, ball: "8%", scene: "laboratorio" },
    { id: "extremo", label: "Extremo", desc: "Equipo completo parejo con jefe, cambios tácticos y ultimates al 80% de Ki para rematar.", levelDelta: 2, count: 6, maxPower: 999, xp: 1650, gems: 12, zeni: 4950, ball: "12%", scene: "vacio" },
  ];
  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl text-orange-300">Entrenamiento contra IA</h1>
      <p className="font-semibold text-[var(--dim)]">
        La experiencia depende de la dificultad y los personajes que te saca la IA son
        siempre aleatorios. Todo combate da zeni y gemas, y rara vez una Bola de Dragón.
      </p>
      <section className="relative overflow-hidden rounded-3xl ring-1 ring-sky-300/40">
        <SceneBg scene="bills" />
        <div className="relative p-4">
          <h2 className="font-display text-2xl text-white drop-shadow-[0_2px_3px_rgba(0,0,0,.85)]">
            Torre de entrenamiento · Piso {data.profile.towerFloor}
          </h2>
          <p className="font-semibold text-white/92">Cada piso, rivales aleatorios más fuertes. Cada 5 pisos, premio gordo de gemas.</p>
          <button type="button" onClick={() => startBattle(towerBattle(data))}
            className="mt-2 rounded-2xl bg-white px-5 py-2.5 font-bold text-sky-800">
            Subir al piso {data.profile.towerFloor}
          </button>
        </div>
      </section>
      <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
        {difficulties.map((d) => (
          <section key={d.id} className="relative overflow-hidden rounded-3xl ring-1 ring-white/15">
            <SceneBg scene={d.scene} />
            <div className="relative p-4">
              <h2 className="font-display text-2xl text-white drop-shadow-[0_2px_3px_rgba(0,0,0,.85)]">{d.label}</h2>
              <p className="font-semibold text-white/92">{d.desc}</p>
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
      <p className="text-sm font-semibold text-[var(--dim)]">
        Consejo: los ataques solo cuestan Ki, sin PP. Carga Ki para los caros, cambia ante tipos
        desfavorables y suelta el ultimate con el Ki al 80% para rematar: es repetible al volver el Ki al 80%.
      </p>
    </div>
  );
}

function Online({ data, invalidate, setNotice }: { data: State; invalidate: () => void; setNotice: (s: string) => void }) {
  const pvp = data.pvp;
  const join = useMutation({ mutationFn: () => api.pvpJoin({}), onSuccess: invalidate, onError: (e) => setNotice(String(e)) });
  const cancel = useMutation({ mutationFn: () => api.pvpCancel({}), onSuccess: invalidate, onError: (e) => setNotice(String(e)) });
  const move = useMutation({
    mutationFn: (choice: Choice) => api.pvpMove({ battleId: pvp!.battleId, choice }),
    onSuccess: invalidate, onError: (e) => setNotice(String(e)),
  });
  const resign = useMutation({
    mutationFn: () => api.pvpResign({ battleId: pvp!.battleId }),
    onSuccess: invalidate, onError: (e) => setNotice(String(e)),
  });
  const claim = useMutation({
    mutationFn: () => api.pvpClaim({ battleId: pvp!.battleId }),
    onSuccess: invalidate, onError: (e) => setNotice(String(e)),
  });
  const battleState = pvp ? (JSON.parse(pvp.stateJson) as BattleState) : null;
  const active = pvp?.status === "active";

  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl text-orange-300">Online ranked</h1>
      <section className="grid grid-cols-3 gap-2 text-center">
        <div className="rounded-2xl bg-[var(--surface)] p-3 ring-1 ring-white/10"><p className="font-display text-2xl text-orange-300">{leagueFor(data.profile.rankedPoints)}</p><p className="text-xs font-bold text-[var(--dim)]">Liga</p></div>
        <div className="rounded-2xl bg-[var(--surface)] p-3 ring-1 ring-white/10"><p className="font-display text-2xl text-orange-300">{data.profile.rankedPoints}</p><p className="text-xs font-bold text-[var(--dim)]">Puntos · temp. {data.profile.season}</p></div>
        <div className="rounded-2xl bg-[var(--surface)] p-3 ring-1 ring-white/10"><p className="font-display text-2xl text-orange-300">{data.profile.wins}V · {data.profile.losses}D</p><p className="text-xs font-bold text-[var(--dim)]">Historial</p></div>
      </section>
      <p className="font-semibold text-[var(--dim)]">
        PvP por turnos contra otras personas con acceso a este espacio, en el Torneo de Artes Marciales.
        Ambos eligen movimiento y el servidor resuelve el turno. Puedes salir y volver: el combate sigue guardado.
        Si el rival no mueve en 24 h, puedes reclamar la victoria. Todo combate da zeni y gemas, y rara vez una Bola de Dragón.
        Ligas: Novato → Bronce → Plata → Oro → Platino → Diamante → Divina. Cada mes, nueva temporada.
      </p>

      {pvp && battleState ? (
        <section className="space-y-3 rounded-3xl bg-[var(--surface)] p-3 ring-1 ring-white/10">
          <h2 className="font-display text-2xl text-white">
            {active ? `Combate contra ${pvp.opponentName}` : pvp.won ? `¡Ganaste a ${pvp.opponentName}!` : `Perdiste contra ${pvp.opponentName}`}
          </h2>
          <Arena
            state={battleState} mySide={pvp.side} scene="torneo"
            onChoice={active ? (c) => move.mutate(c) : undefined}
            busy={move.isPending}
            waitingText={active && pvp.waitingOpponent && battleState.pendingSwitch !== pvp.side
              ? `Movimiento enviado. Esperando a ${pvp.opponentName}…` : undefined}
          />
          {active && (
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => claim.mutate()} className="rounded-2xl bg-sky-700 px-4 py-2.5 font-bold text-white">
                Reclamar victoria (rival inactivo 24 h)
              </button>
              <button type="button" onClick={() => resign.mutate()} className="rounded-2xl bg-red-800 px-4 py-2.5 font-bold text-white">
                Abandonar combate
              </button>
            </div>
          )}
          {!active && (
            <button type="button" onClick={() => join.mutate()} disabled={join.isPending}
              className="w-full rounded-2xl bg-[var(--accent)] py-3 font-bold text-white disabled:opacity-50">
              Buscar otro rival ranked
            </button>
          )}
        </section>
      ) : data.inQueue ? (
        <section className="rounded-3xl bg-[var(--surface)] p-4 text-center ring-1 ring-white/10">
          <p className="font-display text-2xl text-white">Buscando rival…</p>
          <p className="font-semibold text-[var(--dim)]">En cuanto otra persona entre en la cola, empezará vuestro combate. Puedes cerrar y volver luego.</p>
          <button type="button" onClick={() => cancel.mutate()} className="mt-3 rounded-2xl bg-red-800 px-5 py-2.5 font-bold text-white">
            Salir de la cola
          </button>
        </section>
      ) : (
        <button type="button" onClick={() => join.mutate()} disabled={join.isPending || data.team.length === 0}
          className="anim-aura flex w-full items-center justify-center gap-2 rounded-3xl bg-gradient-to-r from-orange-500 to-fuchsia-600 py-4 text-lg font-bold text-white disabled:opacity-50">
          <Swords size={20} /> {data.team.length === 0 ? "Primero forma tu equipo" : "Buscar rival ranked"}
        </button>
      )}

      <section>
        <h2 className="font-display mb-2 text-2xl text-orange-300">Clasificación · temporada {data.profile.season}</h2>
        {data.leaderboard.length === 0 ? (
          <p className="rounded-2xl bg-[var(--surface)] p-3 font-semibold">Aún no hay jugadores en la clasificación.</p>
        ) : (
          <ol className="space-y-1.5">
            {data.leaderboard.map((row, i) => (
              <li key={i} className={`flex items-center justify-between rounded-2xl px-3 py-2.5 font-bold ring-1 ${row.isYou ? "bg-orange-600/70 text-white ring-orange-300" : "bg-[var(--surface)] ring-white/10"}`}>
                <span className="min-w-0 leading-snug">{i + 1}. {row.name}{row.heroName && row.heroName !== row.name ? ` · ${row.heroName}` : ""} <span className="text-sm opacity-75">({leagueFor(row.points)})</span></span>
                <span className="shrink-0">{row.points} pts · {row.wins}V/{row.losses}D</span>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}
