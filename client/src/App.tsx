import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SafeAreaTopScrim, useSpaceViewer } from "@hatch/space-sdk/client";
import {
  BookOpen, ChevronLeft, ChevronRight, Dumbbell, Gem, Home, Layers, Sparkles,
  Swords, Trophy, Volume2, VolumeX, X,
} from "lucide-react";
import { api, type ApiResponse } from "./api";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../server/src/actions";
import {
  BANNERS, CARDS, RARITY_ORDER, RARITY_TIER_XP, RARITY_XP_PER_DUPE, effectiveRarity,
  getCard, learnset, leagueFor, maxRarityTier, statsAt, ultimateMove, xpForLevel,
  type CardDef, type Rarity,
} from "../../server/src/catalog";
import { CHAPTERS, SAGA1_PANELS, SAGA1_TOTAL, type Chapter, type SceneId, type StoryFighter } from "../../server/src/story";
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
const storyFighterLabel = (f: StoryFighter, heroName: string | null) => f.displayLabel ?? cardName(getCard(f.cardId), heroName);
type Tab = "inicio" | "historia" | "coleccion" | "invocar" | "entrenar" | "online";

interface BattleSession {
  title: string; difficulty?: Difficulty;
  mode: "story" | "training" | "tower"; chapter?: Chapter; scene: SceneId;
}
interface ZoomState { card: CardDef; level?: number; rarityTier?: number }

function fillHero(text: string, heroName: string | null): string {
  return text.replaceAll("{hero}", heroName ?? "el protagonista");
}
function moveName(card: CardDef, moveId: string): string {
  return learnset(card).find((m) => m.id === moveId)?.name ?? moveId;
}

export function App() {
  useSpaceViewer();
  const queryClient = useQueryClient();
  const stateQ = useQuery({ queryKey: ["state"], queryFn: () => api.getState({}) });
  const [tab, setTab] = useState<Tab>("inicio");
  const [battle, setBattle] = useState<BattleSession | null>(null);
  const [manga, setManga] = useState<{ chapter: Chapter; phase: "pre" | "after"; rewardLines?: string[] } | null>(null);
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
      lines.push(`Nueva carta desbloqueada en la historia: ${cardName(getCard(id), heroName)} · ${getCard(id).form}`);
    }
    if (r.dupeCard) lines.push(`Duplicado de ${cardName(getCard(r.dupeCard), heroName)}: +${RARITY_XP_PER_DUPE} XP de rareza.`);
    const chapter = battle?.chapter;
    setBattle(null);
    if (r.won && chapter) setManga({ chapter, phase: "after", rewardLines: lines });
    else setResultMsg(lines);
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

  if (manga) {
    return (
      <MangaReader
        chapter={manga.chapter} phase={manga.phase} data={data}
        onClose={() => {
          if (manga.phase === "after") setResultMsg(manga.rewardLines ?? []);
          setManga(null);
        }}
        onFight={async () => {
          const ch = manga.chapter;
          if (ch.noBattle) {
            try {
              const r = await api.completeStoryChapter({ chapterId: ch.id });
              invalidate();
              setManga(null);
              setResultMsg(r.firstClear
                ? [`Capítulo de diálogo completado: ${ch.title}`, `+${r.zeni.toLocaleString("es")} zeni`, `+${r.stones} gemas`]
                : [`Capítulo de diálogo releído: ${ch.title}`]);
            } catch (e) {
              setNotice(String(e));
              setManga(null);
            }
            return;
          }
          setManga(null);
          setBattle({
            title: `Cap. ${ch.id} · ${ch.title} — ${ch.sceneName}`, mode: "story", chapter: ch, scene: ch.scene,
          });
        }}
      />
    );
  }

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
          title={battle.title} scene={battle.scene} mode={battle.mode}
          chapterId={battle.chapter?.id}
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
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-2 px-3 py-2">
          <p className="font-display min-w-0 text-xl leading-tight text-orange-300">
            {heroName} <span className="hidden text-sm text-[var(--dim)] sm:inline">· {leagueFor(data.profile.rankedPoints)}</span>
          </p>
          <div className="flex shrink-0 items-center gap-1.5 text-sm font-bold">
            <span className="flex items-center gap-1 rounded-full bg-fuchsia-600/35 px-2.5 py-1 ring-1 ring-fuchsia-300/40" aria-label={`${data.profile.stones} gemas`}>
              <Gem size={15} className="text-fuchsia-300" /> {data.profile.stones}
            </span>
            <span className="rounded-full bg-amber-500/25 px-2.5 py-1 ring-1 ring-amber-300/40" aria-label={`${data.profile.zeni} zeni`}>
              🪙 {data.profile.zeni.toLocaleString("es")}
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

      <main className="mx-auto w-full max-w-4xl px-3 pb-28 pt-3">
        {notice && (
          <p role="status" className="mb-3 rounded-2xl bg-red-900/70 p-3 font-bold">
            {notice} <button type="button" className="ml-2 underline" onClick={() => setNotice("")}>Cerrar</button>
          </p>
        )}
        {tab === "inicio" && <HomeTab data={data} go={setTab} startBattle={setBattle} openZoom={openZoom} openInfo={setDetail} />}
        {tab === "historia" && (
          <Story data={data} openZoom={openZoom} openInfo={setDetail}
            readChapter={(chapter) => setManga({ chapter, phase: "pre" })} />
        )}
        {tab === "coleccion" && (
          <Collection data={data} invalidate={invalidate} setNotice={setNotice} openZoom={openZoom} openInfo={setDetail} />
        )}
        {tab === "invocar" && <Summon data={data} invalidate={invalidate} setNotice={setNotice} openZoom={openZoom} />}
        {tab === "entrenar" && <Training data={data} startBattle={setBattle} />}
        {tab === "online" && <Online data={data} invalidate={invalidate} setNotice={setNotice} />}
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0a1030]/96 pb-safe backdrop-blur" aria-label="Secciones del juego">
        <div className="mx-auto grid max-w-4xl grid-cols-6 px-1 py-1">
          {tabs.map(({ id, label, Icon }) => (
            <button key={id} type="button" onClick={() => setTab(id)} aria-label={label} aria-current={tab === id ? "page" : undefined}
              className={`flex flex-col items-center gap-0.5 rounded-2xl py-1.5 text-[11px] font-bold transition ${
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
      <main className="relative mx-auto flex max-w-md flex-col items-center px-4 pb-24 pt-6 text-center">
        <p className="font-display text-5xl leading-10 text-orange-300 drop-shadow-[0_3px_3px_rgba(0,0,0,.8)]">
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
                className="anim-floaty h-64 w-full" />
            </button>
          ))}
        </div>
        <p className="mt-3 rounded-2xl bg-black/55 p-3 font-semibold leading-6 text-white/92 backdrop-blur-sm">
          Eres {gender === "chica" ? "nieta" : "nieto"} de Trunks y Pan. Llevas la sangre de Goku y de Vegeta, vives en una época tranquila
          y solo conoces el Super Saiyan. Daikon, el Saiyan Maligno, acaba de romper las realidades.
          ¿Cómo te llamas?
        </p>
        <form className="mt-4 w-full space-y-3" onSubmit={(e) => {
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
          <p className="text-sm font-semibold text-white/80">Empiezas con tu carta, Aka y Kaito, 150 gemas y 6.000 zeni.</p>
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

function HomeTab({ data, go, startBattle, openZoom, openInfo }: {
  data: State; go: (t: Tab) => void; startBattle: (b: BattleSession) => void;
  openZoom: (c: CardDef) => void; openInfo: (c: CardDef) => void;
}) {
  const heroName = data.profile.heroName;
  const ownedMap = new Map(data.owned.map((o) => [o.cardId, o]));
  const nextChapter = CHAPTERS[data.profile.storyChapter];
  const heroOwned = [...data.owned]
    .filter((o) => o.cardId.startsWith("hero-"))
    .sort((a, b) => getCard(b.cardId).power - getCard(a.cardId).power)[0];
  const heroCard = heroOwned ? getCard(heroOwned.cardId) : getCard("hero-base");
  return (
    <div className="space-y-5">
      {/* Banner principal con escenario y radar */}
      <section className="relative overflow-hidden rounded-3xl ring-1 ring-white/20">
        <SceneBg scene={nextChapter?.scene ?? "vacio"} blur={false} />
        <div className="relative flex items-end gap-2 p-4">
          <div className="min-w-0 flex-1 pb-1">
            <h1 className="font-display text-4xl leading-9 text-white drop-shadow-[0_3px_3px_rgba(0,0,0,.85)]">{heroName}</h1>
            <p className="font-semibold leading-5 text-white/90 drop-shadow-[0_2px_2px_rgba(0,0,0,.8)]">
              {data.profile.heroGender === "chica" ? "Nieta" : "Nieto"} de Trunks y Pan. Las realidades coexisten y Daikon mueve sus piezas.
            </p>
            <p className="mt-1 text-sm font-bold text-yellow-200 drop-shadow-[0_2px_2px_rgba(0,0,0,.8)]">
              {heroCard.form} · Nv {heroOwned?.level ?? 1}
            </p>
          </div>
          <CharacterArt card={heroCard} heroName={heroName} rarityTier={heroOwned?.rarityTier ?? 0}
            className="anim-floaty h-44 w-28 shrink-0 sm:h-52 sm:w-36" />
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
          [`${Math.min(data.profile.storyChapter, SAGA1_TOTAL)}/${SAGA1_TOTAL}`, "Saga 1"],
          [`Piso ${data.profile.towerFloor}`, "Torre"],
          [`${data.profile.rankedPoints}`, `Ranked · ${leagueFor(data.profile.rankedPoints)}`],
        ].map(([v, l]) => (
          <div key={l} className="rounded-2xl bg-[var(--surface)] p-2.5 ring-1 ring-white/10">
            <p className="font-display truncate text-xl text-orange-300">{v}</p>
            <p className="truncate text-[11px] font-bold text-[var(--dim)]">{l}</p>
          </div>
        ))}
      </section>

      {nextChapter ? (
        <section className="relative overflow-hidden rounded-3xl ring-1 ring-orange-300/40">
          <SceneBg scene={nextChapter.scene} />
          <div className="relative p-4">
            <p className="text-sm font-bold uppercase tracking-wide text-white/85">
              Historia · Capítulo {nextChapter.id} · {nextChapter.sceneName}
            </p>
            <h2 className="font-display text-3xl text-white drop-shadow-[0_2px_3px_rgba(0,0,0,.85)]">{nextChapter.title}</h2>
            <button type="button" onClick={() => go("historia")}
              className="mt-2 flex items-center gap-1.5 rounded-2xl bg-white px-5 py-2.5 font-bold text-orange-700">
              <BookOpen size={18} /> {nextChapter.noBattle ? "Leer capítulo de diálogo" : "Leer viñetas y luchar"}
            </button>
          </div>
        </section>
      ) : (
        <section className="rounded-3xl bg-gradient-to-r from-orange-600/80 to-fuchsia-700/70 p-4">
          <h2 className="font-display text-3xl text-white">Saga 1 completada</h2>
          <p className="font-semibold text-white/85">Has cerrado los {SAGA1_TOTAL} capítulos de la Saga 1. Daikon se ha retirado… de momento. Repite capítulos, sube la torre y defiende tu liga online.</p>
        </section>
      )}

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

      <section className="grid grid-cols-2 gap-2">
        <button type="button" onClick={() => go("invocar")} className="rounded-3xl bg-[var(--surface)] p-4 text-left ring-1 ring-white/10">
          <Sparkles className="text-fuchsia-300" size={26} aria-hidden />
          <span className="font-display block text-xl text-white">Invocar</span>
          <span className="text-sm font-semibold text-[var(--dim)]">{data.profile.stones} gemas · originales hasta Divina</span>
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
    </div>
  );
}

// Narración estilo manga: viñetas irregulares con bordes de tinta, fondo en
// blanco y negro con los personajes en color, bocadillos de diálogo,
// pensamiento y grito, onomatopeyas y líneas de velocidad. Se avanza tocando.
const MOOD_FILTER: Record<string, string> = {
  calma: "grayscale(.55) contrast(1.05) brightness(.92)",
  tension: "grayscale(.8) contrast(1.18) brightness(.8)",
  accion: "grayscale(.35) contrast(1.12) brightness(.95)",
  impacto: "grayscale(.15) contrast(1.2) saturate(1.25)",
  triste: "grayscale(.9) contrast(1.05) brightness(.72)",
  epico: "grayscale(.1) contrast(1.15) saturate(1.35) brightness(1.02)",
};
const MOOD_ACCENT: Record<string, string> = {
  calma: "#f59e0b", tension: "#6366f1", accion: "#f97316",
  impacto: "#ef4444", triste: "#64748b", epico: "#eab308",
};

function MangaReader({ chapter, phase, data, onClose, onFight }: {
  chapter: Chapter; phase: "pre" | "after"; data: State;
  onClose: () => void; onFight: () => void;
}) {
  const heroName = data.profile.heroName;
  const panels = phase === "pre" ? chapter.narrative : chapter.after;
  const [idx, setIdx] = useState(0);
  const panel = panels[Math.min(idx, panels.length - 1)]!;
  const last = idx >= panels.length - 1;
  const scene = panel.scene ?? chapter.scene;
  const accent = MOOD_ACCENT[panel.mood] ?? "#f97316";
  const speakerCard = panel.speaker ? getCard(panel.speaker) : null;
  const speakerName = panel.speakerLabel
    ?? (speakerCard ? cardName(speakerCard, heroName) : null);
  const speakerIdx = panel.speaker ? panel.art.indexOf(panel.speaker) : -1;
  const flashback = panel.flashback ?? chapter.flashback ?? false;
  const fightPanel = panel.mood === "accion" || panel.mood === "impacto";
  const tailSide = speakerIdx <= 0 ? "left" : speakerIdx >= panel.art.length - 1 ? "right" : "center";
  // Reparto sin cortes en móvil: hasta 4 en una fila; 5-8 en dos filas.
  // Nunca anchos que sumen más del 100% (antes 5+ personajes se salían).
  const castCols = panel.art.length <= 4 ? Math.max(panel.art.length, 1) : panel.art.length <= 6 ? 3 : 4;
  const castRows = panel.art.length <= 4 ? 1 : 2;

  const next = () => { if (!last) setIdx(idx + 1); };
  const prev = () => { if (idx > 0) setIdx(idx - 1); };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "Enter") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const bubble = () => {
    const text = fillHero(panel.text, heroName);
    if (panel.kind === "narracion") {
      return (
        <div className="max-w-[92%] border-[3px] border-black bg-[#fffdf4] px-3.5 py-2.5 shadow-[6px_6px_0_rgba(0,0,0,.8)]">
          <p className="break-words text-[16px] font-semibold leading-snug text-neutral-900">{text}</p>
        </div>
      );
    }
    if (panel.kind === "grito") {
      return (
        <div className="anim-pop relative mx-auto max-w-[94%] bg-yellow-200 px-9 py-6 text-center shadow-[6px_6px_0_rgba(0,0,0,.8)]"
          style={{ clipPath: "polygon(50% 0%, 61% 12%, 78% 4%, 82% 20%, 98% 18%, 94% 36%, 100% 50%, 93% 63%, 99% 80%, 83% 80%, 79% 97%, 63% 88%, 50% 100%, 38% 88%, 22% 97%, 18% 80%, 2% 82%, 7% 64%, 0% 50%, 7% 36%, 2% 19%, 18% 20%, 22% 3%, 38% 12%)" }}>
          {speakerName && <p className="text-[11px] font-black uppercase tracking-wide text-red-800">{speakerName}</p>}
          <p className="font-display break-words text-[20px] leading-tight text-neutral-900 sm:text-[22px]">{text}</p>
        </div>
      );
    }
    const thought = panel.kind === "pensamiento";
    return (
      <div className={`relative max-w-[92%] border-[3px] border-black bg-white px-4 py-3 shadow-[6px_6px_0_rgba(0,0,0,.8)] ${
        thought ? "rounded-[46%] px-6 py-4" : "rounded-[26px]"} ${tailSide === "right" ? "ml-auto" : ""}`}>
        {speakerName && (
          <span className="absolute -top-3 left-4 max-w-[calc(100%-2rem)] truncate rounded-full border-2 border-black bg-neutral-900 px-2 py-px text-[11px] font-black uppercase tracking-wide text-white">
            {speakerName}
          </span>
        )}
        <p className={`break-words text-[16px] font-semibold leading-snug text-neutral-900 ${thought ? "italic" : ""}`}>{text}</p>
        {thought ? (
          <>
            <span aria-hidden className="absolute -bottom-4 h-3.5 w-3.5 rounded-full border-[2.5px] border-black bg-white"
              style={{ left: tailSide === "right" ? "68%" : "24%" }} />
            <span aria-hidden className="absolute -bottom-7 h-2 w-2 rounded-full border-2 border-black bg-white"
              style={{ left: tailSide === "right" ? "74%" : "18%" }} />
          </>
        ) : (
          <span aria-hidden className="absolute -bottom-[11px] h-5 w-5 rotate-45 border-b-[3px] border-r-[3px] border-black bg-white"
            style={{ left: tailSide === "right" ? "72%" : tailSide === "center" ? "48%" : "20%" }} />
        )}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden bg-[#111116]" role="dialog"
      aria-label={`Manga del capítulo ${chapter.id}: ${chapter.title}`}>
      {/* Papel de manga: trama de puntos sobre fondo oscuro */}
      <div aria-hidden className="absolute inset-0" style={{
        backgroundImage: "radial-gradient(rgba(255,255,255,.13) 1px, transparent 1.5px)",
        backgroundSize: "10px 10px",
      }} />
      <SafeAreaTopScrim backgroundColor="transparent" />
      <div className="relative flex h-full flex-col px-3 pb-safe pt-safe">
        <div className="flex items-center justify-between gap-2 py-2">
          <p className="font-display min-w-0 break-words text-lg leading-tight text-white sm:text-xl">
            Cap. {chapter.id} · {chapter.title}
            <span className="ml-2 text-sm text-yellow-200">{chapter.sceneName}</span>
            {phase === "after" && <span className="ml-2 rounded-full bg-emerald-600 px-2 py-px align-middle text-xs font-black text-white">DESENLACE</span>}
            {chapter.noBattle && <span className="ml-2 rounded-full bg-sky-600 px-2 py-px align-middle text-xs font-black text-white">SIN COMBATE</span>}
            {flashback && <span className="ml-2 rounded-full bg-neutral-200 px-2 py-px align-middle text-xs font-black text-neutral-900">FLASHBACK</span>}
          </p>
          <button type="button" onClick={onClose} aria-label="Cerrar el manga"
            className="flex shrink-0 items-center gap-1 rounded-full bg-white/10 px-3 py-1.5 text-sm font-bold text-white ring-1 ring-white/30">
            Cerrar <X size={15} />
          </button>
        </div>

        {/* Viñeta: toca a la derecha para avanzar, a la izquierda para volver */}
        <div key={idx} role="button" tabIndex={0}
          aria-label={`Viñeta ${idx + 1} de ${panels.length}. Toca para avanzar`}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            if (e.clientX - rect.left < rect.width * 0.25) prev(); else next();
          }}
          onKeyDown={(e) => { if (e.key === " ") { e.preventDefault(); next(); } }}
          className={`anim-manga relative mx-auto flex min-h-0 w-full max-w-2xl flex-1 cursor-pointer select-none flex-col overflow-hidden border-4 border-black bg-white shadow-[10px_10px_0_rgba(0,0,0,.85)] ${panel.mood === "impacto" ? "anim-screen-shake" : ""}`}
          style={{
            clipPath: idx % 3 === 0
              ? "polygon(0 0, 100% 1.2%, 99.2% 100%, .8% 98.8%)"
              : idx % 3 === 1
                ? "polygon(.8% 0, 100% 0, 99.6% 99%, 0 100%)"
                : "polygon(0 1%, 99.4% 0, 100% 98.6%, .6% 100%)",
            transform: `rotate(${idx % 2 ? 0.35 : -0.35}deg)`,
          }}>
          <img src={SCENES[scene].img} alt="" aria-hidden draggable={false}
            className="absolute inset-0 h-full w-full scale-110 object-cover"
            style={{ filter: `${SCENES[scene].filter} ${MOOD_FILTER[panel.mood] ?? ""}${flashback ? " grayscale(1) contrast(1.15)" : ""}` }} />
          {/* Trama manga */}
          <div aria-hidden className="absolute inset-0" style={{
            backgroundImage: "radial-gradient(rgba(0,0,0,.3) 1px, transparent 1.4px)",
            backgroundSize: "8px 8px",
          }} />
          {/* Líneas de velocidad en acción e impacto */}
          {(panel.mood === "accion" || panel.mood === "impacto" || panel.mood === "epico") && (
            <div aria-hidden className="absolute inset-0" style={{
              background: "repeating-conic-gradient(from -90deg at 50% 46%, rgba(255,255,255,.4) 0deg 1.6deg, transparent 1.6deg 9deg)",
            }} />
          )}
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/55 to-transparent" />
          {/* Franja de acento de color según el tono de la viñeta */}
          <div aria-hidden className="absolute inset-y-0 left-0 w-1.5" style={{ background: accent }} />

          {/* Bocadillo / caja de narración: zona propia, nunca tapa personajes */}
          <div className="relative z-30 max-h-[46%] shrink-0 overflow-x-hidden overflow-y-auto px-3 pb-3 pt-4">
            {bubble()}
          </div>

          {/* Personajes en color sobre el fondo en blanco y negro */}
          {panel.art.length > 0 && (
            <div data-cast-count={panel.art.length}
              className={`relative z-10 mx-1.5 mb-1 mt-1 grid min-h-0 flex-1 items-end justify-items-center gap-x-1 ${castRows === 2 ? "gap-y-0" : ""}`}
              style={{
                gridTemplateColumns: `repeat(${castCols}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${castRows}, minmax(0, 1fr))`,
                ...(flashback ? { filter: "grayscale(1) contrast(1.12)" } : {}),
              }}>
              {panel.art.map((cardId, i) => {
                const card = getCard(cardId);
                const flip = panel.art.length > 1 && i === panel.art.length - 1 && castRows === 1;
                const isSpeaker = panel.speaker === cardId;
                return (
                  <div key={`${cardId}-${i}`} className="relative h-full min-h-0 w-full min-w-0" style={{ zIndex: i }}>
                    <div className={`h-full min-h-0 ${panel.mood === "impacto" ? "anim-hit" : panel.mood === "accion" ? (i % 2 ? "anim-lunge-l" : "anim-lunge-r") : panel.mood === "epico" ? "anim-aura" : ""}`}
                      style={flip ? { transform: "scaleX(-1)" } : undefined}>
                      <CharacterArt card={card} heroName={heroName} showLabel={false}
                        className="h-full w-full [&_img]:drop-shadow-[3px_3px_0_rgba(0,0,0,.85)]" />
                    </div>
                    <span className={`absolute bottom-0 left-1/2 max-w-full -translate-x-1/2 truncate rounded-full px-1.5 py-px text-[10px] font-black leading-tight text-white ${isSpeaker ? "bg-red-700 ring-1 ring-white" : "bg-black/70"}`}>
                      {cardName(card, heroName)}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Onomatopeya */}
          {panel.sfx && (
            <span aria-hidden className={`font-display absolute right-3 top-[38%] z-20 -rotate-6 text-5xl ${fightPanel ? "anim-pop" : ""}`}
              style={{ color: accent, WebkitTextStroke: "2px #000", textShadow: "4px 4px 0 #000" }}>
              {panel.sfx}
            </span>
          )}

        </div>

        <div className="mx-auto w-full max-w-2xl pb-3 pt-2.5">
          <div className="mb-2 flex items-center gap-2" aria-hidden>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/20">
              <div className="h-full rounded-full bg-orange-400 transition-all" style={{ width: `${((idx + 1) / panels.length) * 100}%` }} />
            </div>
            <span className="text-xs font-black text-white/85">Viñeta {idx + 1}/{panels.length}</span>
          </div>
          <div className="flex gap-2">
            <button type="button" disabled={idx === 0} onClick={prev} aria-label="Viñeta anterior"
              className="flex items-center gap-1 rounded-2xl bg-white/10 px-4 py-3 font-bold text-white ring-1 ring-white/30 disabled:opacity-35">
              <ChevronLeft size={18} /> Anterior
            </button>
            {!last ? (
              <button type="button" onClick={next} aria-label="Viñeta siguiente"
                className="flex flex-1 items-center justify-center gap-1 rounded-2xl bg-[var(--accent)] py-3 text-lg font-bold text-white">
                Siguiente <ChevronRight size={19} />
              </button>
            ) : phase === "pre" ? (
              <button type="button" onClick={onFight} aria-label={chapter.noBattle ? "Completar capítulo de diálogo" : "Luchar con el equipo fijo del capítulo"}
                className="anim-aura flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-red-600 py-3 text-lg font-bold text-white">
                {chapter.noBattle ? <><BookOpen size={20} /> Completar capítulo</> : <><Swords size={20} /> ¡A luchar!</>}
              </button>
            ) : (
              <button type="button" onClick={onClose} aria-label="Ver recompensas"
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] py-3 text-lg font-bold text-white">
                <Sparkles size={20} /> Recompensas
              </button>
            )}
          </div>
          {phase === "pre" ? (
            <>
              <p className="mt-2 max-h-20 overflow-y-auto break-words text-center text-xs font-bold leading-snug text-white/90 sm:text-sm">
                {chapter.noBattle ? (
                  <>Capítulo sin combate: solo historia y diálogos · Primera vez: {chapter.rewardStones} gemas · {chapter.rewardZeni.toLocaleString("es")} zeni</>
                ) : (
                  <>
                    Equipo fijo del capítulo: {chapter.team.map((f) => `${storyFighterLabel(f, heroName)} Nv ${f.level}`).join(" · ")}
                    <br />
                    Rivales: {chapter.enemies.map((e) => `${storyFighterLabel(e, heroName)} Nv ${e.level}${e.boss ? " · JEFE" : ""}`).join(" · ")}
                    {" "}· Primera vez: {chapter.rewardStones * 4} gemas · {(chapter.rewardZeni * 3).toLocaleString("es")} zeni
                    {chapter.grantText ? ` · ${chapter.grantText}` : ""}
                  </>
                )}
              </p>
              {!last && !chapter.noBattle && (
                <button type="button" onClick={onFight}
                  className="mx-auto mt-1 block text-sm font-bold text-white/60 underline">
                  Saltar viñetas e ir al combate
                </button>
              )}
            </>
          ) : !last && (
            <button type="button" onClick={onClose}
              className="mx-auto mt-2 block text-sm font-bold text-white/60 underline">
              Saltar a las recompensas
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Story({ data, readChapter, openZoom, openInfo }: {
  data: State; readChapter: (c: Chapter) => void;
  openZoom: (c: CardDef) => void; openInfo: (c: CardDef) => void;
}) {
  const heroName = data.profile.heroName;
  const ownedMap = new Map(data.owned.map((o) => [o.cardId, o]));
  return (
    <div className="space-y-3">
      <h1 className="font-display text-3xl text-orange-300">Historia · Saga 1</h1>
      <p className="font-semibold text-[var(--dim)]">
        Daikon rompió las realidades. La Saga 1 completa tiene {SAGA1_TOTAL} capítulos y
        {SAGA1_PANELS.toLocaleString("es")} viñetas, incluidos capítulos sin combate de solo
        historia y diálogos. En los combates luchas con el equipo fijo pertinente de cada
        capítulo, nunca con tu mazo. Las cartas creadas solo se desbloquean aquí, nunca en summons.
      </p>
      {CHAPTERS.map((ch) => {
        const done = data.profile.storyChapter >= ch.id;
        const unlocked = data.profile.storyChapter >= ch.id - 1;
        return (
          <section key={ch.id} className={`relative overflow-hidden rounded-3xl ring-1 ring-white/15 ${unlocked ? "" : "opacity-55"}`}>
            <SceneBg scene={ch.scene} />
            <div className="relative p-3">
              <div className="flex items-center gap-3">
                <span className={`font-display flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xl ring-2 ring-yellow-200/70 ${done ? "bg-emerald-600" : "bg-orange-600"} text-white`}>
                  {done ? "✓" : ch.id}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-xl leading-tight text-white drop-shadow-[0_2px_2px_rgba(0,0,0,.85)]">{ch.title}</h2>
                  <p className="text-sm font-semibold italic leading-snug text-yellow-100/95">
                    {fillHero(ch.synopsis, heroName)}
                  </p>
                  <p className="text-sm font-semibold leading-snug text-white/85">
                    {ch.sceneName} · {ch.narrative.length + ch.after.length} viñetas
                    {ch.flashback ? " · Flashback" : ""}
                    {ch.noBattle ? (
                      <><br />Capítulo sin combate · Solo historia y diálogos</>
                    ) : (
                      <>
                        <br />Equipo fijo: {ch.team.map((f) => `${storyFighterLabel(f, heroName)} Nv ${f.level}`).join(" · ")}
                        <br />Rivales: {ch.enemies.map((e) => `${storyFighterLabel(e, heroName)} Nv ${e.level}${e.boss ? " (JEFE)" : ""}`).join(" · ")}
                      </>
                    )}
                  </p>
                </div>
              </div>
              <button type="button" disabled={!unlocked} onClick={() => readChapter(ch)}
                aria-label={`${ch.noBattle ? "Leer capítulo de diálogo" : "Leer viñetas y luchar"} en el capítulo ${ch.id}: ${ch.title}${done ? ", completado" : unlocked ? "" : ", bloqueado"}`}
                className="mt-2.5 w-full rounded-2xl bg-white px-4 py-2.5 font-display text-base tracking-wide text-orange-700 disabled:opacity-50">
                {unlocked ? (done ? "Repetir capítulo" : ch.noBattle ? "Leer capítulo de diálogo" : "Leer viñetas y luchar") : "Bloqueado"}
              </button>
              {ch.grantCards.length > 0 && (
              <div className="mt-2.5 flex flex-wrap items-center gap-2 pb-1">
                <span className="shrink-0 text-xs font-bold text-yellow-200">Desbloquea:</span>
                {ch.grantCards.map((id) => {
                  const o = ownedMap.get(id);
                  return (
                    <div key={id} className="w-[88px] shrink-0">
                      <CardTile card={getCard(id)} heroName={heroName} level={o?.level} owned={!!o}
                        rarityTier={o?.rarityTier} small
                        onClick={() => openZoom(getCard(id))} onInfo={() => openInfo(getCard(id))} />
                    </div>
                  );
                })}
              </div>
              )}
            </div>
          </section>
        );
      })}
      {CHAPTERS.length < SAGA1_TOTAL && (
      <section aria-label="Capítulos próximos de la Saga 1" className="rounded-3xl bg-[var(--surface)] p-4 ring-1 ring-white/10">
        <h2 className="font-display text-xl text-orange-300">Saga 1 continúa</h2>
        <p className="font-semibold text-[var(--dim)]">
          Capítulos {CHAPTERS.length + 1}-{SAGA1_TOTAL}: próximamente, en las siguientes tandas.
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5" aria-hidden>
          {Array.from({ length: SAGA1_TOTAL - CHAPTERS.length }, (_, i) => (
            <span key={i} className="flex h-9 w-9 items-center justify-center rounded-full bg-white/8 font-display text-sm text-white/55 ring-1 ring-white/15">
              {CHAPTERS.length + i + 1}
            </span>
          ))}
        </div>
      </section>
      )}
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
                  className="absolute -right-1 -top-1 z-30 flex h-7 w-7 items-center justify-center rounded-full bg-red-600 font-bold text-white shadow">✕</button>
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
            className="min-w-36 flex-1 rounded-2xl bg-[var(--surface)] px-3 py-2 font-semibold ring-1 ring-white/15 outline-none" />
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
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
          {cards.slice(0, visible).map((c) => {
            const o = ownedMap.get(c.id);
            return (
              <div key={c.id} className="relative">
                <CardTile card={c} heroName={heroName} level={o?.level} owned={!!o} dupes={o?.dupes}
                  rarityTier={o?.rarityTier} pending={(o?.pendingLearn.length ?? 0) > 0} small
                  onClick={() => openZoom(c)} onInfo={() => openInfo(c)} />
                {o && !team.includes(c.id) && (
                  <button type="button" onClick={() => toggleTeam(c.id)} aria-label={`Añadir a ${cardName(c, heroName)} al equipo`}
                    className="absolute -right-1 -top-1 z-30 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 font-bold text-white shadow">+</button>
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
        <div className="flex gap-4">
          <div className="w-32 shrink-0">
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
            <div className="grid grid-cols-2 gap-x-3 gap-y-1">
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
              <div className="max-h-52 space-y-1.5 overflow-y-auto pr-1">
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


const ACHIEVEMENT_UI: { id: string; label: string; goal: number; stones: number; metric: string }[] = [
  { id: "historia-3", label: "Completa el capítulo 3 de la historia", goal: 3, stones: 100, metric: "story" },
  { id: "historia-8", label: "Completa el capítulo 8 de la historia", goal: 8, stones: 200, metric: "story" },
  { id: "historia-14", label: "Completa el capítulo 14 de la historia", goal: 14, stones: 400, metric: "story" },
  { id: "torre-5", label: "Supera el piso 5 de la torre", goal: 6, stones: 150, metric: "tower" },
  { id: "torre-15", label: "Supera el piso 15 de la torre", goal: 16, stones: 300, metric: "tower" },
  { id: "coleccion-25", label: "Reúne 25 cartas", goal: 25, stones: 150, metric: "cards" },
  { id: "coleccion-60", label: "Reúne 60 cartas", goal: 60, stones: 350, metric: "cards" },
  { id: "coleccion-120", label: "Reúne 120 cartas", goal: 120, stones: 700, metric: "cards" },
  { id: "online-5", label: "Gana 5 combates online", goal: 5, stones: 200, metric: "wins" },
  { id: "online-20", label: "Gana 20 combates online", goal: 20, stones: 500, metric: "wins" },
];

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
    onSuccess: (r) => { invalidate(); setNotice(`¡Logro reclamado! +${r.stones} gemas.`); },
    onError: (e) => setNotice(String(e)),
  });
  const pity = data.profile.summonPity;
  const progress = (metric: string) => metric === "story" ? data.profile.storyChapter
    : metric === "tower" ? data.profile.towerFloor
    : metric === "wins" ? data.profile.wins
    : data.owned.length;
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
      <div className="space-y-1.5">
        <p className="font-display text-xl text-orange-300">Logros</p>
        {ACHIEVEMENT_UI.map((a) => {
          const claimed = data.profile.achievements.includes(a.id);
          const done = progress(a.metric) >= a.goal;
          return (
            <div key={a.id} className="flex items-center justify-between gap-2 rounded-xl bg-[var(--surface2)] px-3 py-2 ring-1 ring-white/10">
              <span className="text-sm font-bold leading-snug">
                {a.label} <span className="text-[var(--dim)]">({Math.min(progress(a.metric), a.goal)}/{a.goal})</span>
              </span>
              {claimed
                ? <span className="shrink-0 rounded-full bg-emerald-700 px-2.5 py-1 text-xs font-bold text-white">Reclamado</span>
                : <button type="button" disabled={!done || claim.isPending} onClick={() => claim.mutate(a.id)}
                    aria-label={`Reclamar logro: ${a.label}, ${a.stones} gemas`}
                    className="shrink-0 rounded-full bg-orange-600 px-2.5 py-1 text-xs font-bold text-white disabled:opacity-40">
                    +{a.stones} 💎
                  </button>}
            </div>
          );
        })}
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
  const balls = data.profile.dragonBalls;
  const current = results[idx];
  const currentCard = current ? getCard(current.cardId) : null;

  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl text-orange-300">Invocaciones</h1>
      <p className="font-semibold text-[var(--dim)]">
        Tienes <strong className="text-white">{data.profile.stones} gemas</strong>. En summons salen
        los personajes de Dragon Ball; las cartas de la historia se desbloquean jugando la historia.
        Rarezas: SR → SSR → UR → LR → Divina. Los duplicados se consumen al instante
        y se convierten en XP de rareza: nunca quedan duplicados en tu colección.
      </p>
      <RewardsPanel data={data} invalidate={invalidate} setNotice={setNotice} />

      {/* Invocación especial por Bolas de Dragón */}
      <section className="relative overflow-hidden rounded-3xl ring-1 ring-emerald-300/40">
        <SceneBg scene="vacio" />
        <div className="relative flex flex-wrap items-center gap-4 p-4">
          <DragonRadar balls={balls} size={118} />
          <div className="min-w-56 flex-1">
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

      {BANNERS.map((b) => (
        <section key={b.id} className="rounded-3xl bg-[var(--surface)] p-4 ring-1 ring-white/10">
          <h2 className="font-display text-2xl text-white">{b.name}</h2>
          <p className="font-semibold text-[var(--dim)]">{b.desc}</p>
          <p className="mt-1 text-sm font-bold text-orange-200">{b.rates.map(([r, w]) => `${r} ${w}%`).join(" · ")}</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button type="button" disabled={summon.isPending || data.profile.stones < b.cost1}
              onClick={() => summon.mutate({ bannerId: b.id, count: 1 })}
              aria-label={`Invocar 1 en ${b.name} por ${b.cost1} gemas`}
              className="flex items-center justify-center gap-1.5 rounded-2xl bg-sky-700 py-3 font-bold text-white disabled:opacity-40">
              Invocar x1 · <Gem size={16} /> {b.cost1}
            </button>
            <button type="button" disabled={summon.isPending || data.profile.stones < b.cost10}
              onClick={() => summon.mutate({ bannerId: b.id, count: 10 })}
              aria-label={`Invocar 10 en ${b.name} por ${b.cost10} gemas`}
              className="anim-aura flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-orange-500 to-fuchsia-600 py-3 font-bold text-white disabled:opacity-40">
              Invocar x10 · <Gem size={16} /> {b.cost10}
            </button>
          </div>
          <p className="mt-1.5 text-xs font-semibold text-[var(--dim)]">La multi x10 garantiza al menos un SR y sale más barata que 10 tiradas sueltas. Revelación carta a carta.</p>
        </section>
      ))}

      {/* Animación de invocación y revelación 1 a 1 */}
      {phase !== "idle" && (
        <div className="fixed inset-0 z-[65] overflow-hidden bg-black" role="dialog" aria-label="Invocación">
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
            <div className="perspective-card relative flex h-full flex-col items-center justify-center gap-3 p-4 pb-safe">
              <p className="font-display text-2xl text-white drop-shadow-[0_2px_3px_rgba(0,0,0,.9)]">
                Carta {idx + 1} de {results.length}
              </p>
              <div key={idx} className="anim-card-reveal w-[min(78vw,340px)]">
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
            <div className="relative mx-auto flex h-full w-full max-w-2xl flex-col justify-center gap-3 overflow-y-auto p-4 pb-safe">
              <h2 className="font-display text-center text-4xl text-white drop-shadow-[0_3px_3px_rgba(0,0,0,.9)]">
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
                className="w-full rounded-2xl bg-[var(--accent)] py-3.5 text-lg font-bold text-white">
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
    { id: "facil", label: "Fácil", desc: "Rivales aleatorios por debajo de tu nivel. Para calentar.", levelDelta: -4, count: 3, maxPower: 140, xp: 300, gems: 2, zeni: 900, ball: "3%", scene: "paramo" },
    { id: "normal", label: "Normal", desc: "Rivales aleatorios a tu nivel, distintos en cada intento.", levelDelta: 0, count: 4, maxPower: 185, xp: 540, gems: 4, zeni: 1620, ball: "5%", scene: "namek" },
    { id: "dificil", label: "Difícil", desc: "Rivales aleatorios por encima y con estrategia: cambios y transformaciones.", levelDelta: 6, count: 5, maxPower: 230, xp: 960, gems: 7, zeni: 2880, ball: "8%", scene: "laboratorio" },
    { id: "extremo", label: "Extremo", desc: "Equipo completo aleatorio, cambios tácticos y ultimates al 80% de Ki para rematar.", levelDelta: 12, count: 6, maxPower: 999, xp: 1650, gems: 12, zeni: 4950, ball: "12%", scene: "vacio" },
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
      <div className="grid gap-2 sm:grid-cols-2">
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
                <span className="leading-snug">{i + 1}. {row.name}{row.heroName && row.heroName !== row.name ? ` · ${row.heroName}` : ""} <span className="text-sm opacity-75">({leagueFor(row.points)})</span></span>
                <span className="shrink-0">{row.points} pts · {row.wins}V/{row.losses}D</span>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}
