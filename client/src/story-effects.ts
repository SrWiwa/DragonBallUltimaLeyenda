export type StoryEffectKind = "ninguno" | "pelea" | "impacto" | "explosion" | "tecnica" | "transformacion" | "serio";
export interface StoryEffect { kind: StoryEffectKind; color?: string; label?: string; onomatopoeia?: string; art?: string; serioTone?: string }
export interface StoryLineLike { speaker: string; text: string; note?: string; art?: string }
export interface StoryEffectContext { chapterId: number; sceneTitle: string }
export const SPEAKER_ART: Record<string,string> = {"Shion": "shion", "Shara": "shara", "Glacier": "glacier", "Daikon": "daikon", "Daikon Prisionero": "daikon-vagabundo", "Daikon vagabundo": "daikon-vagabundo", "Maestro Ren": "ren", "Ryo": "ryo", "Akira": "akira", "Maestro Genbu": "genbu", "Zargon": "zargon", "Bruk": "bruk", "Vex": "vex", "Mira": "mira", "Soldado Explorador 1": "explorador1", "Soldado Explorador 2": "explorador2", "Shion Super Saiyan Legendario": "legendario", "Soldado Imperial 1": "soldado-imperial-1", "Guardia Glacier 1": "guardia-glacier-1", "Monstruo Herido": "monstruo-herido", "Luchador Tramposo": "luchador-tramposo", "Anciana": "anciana-carta", "Ren": "ren", "Genbu": "genbu", "Soldado imperial": "soldado-imperial-1", "Daikon Libre": "daikon-libre", "Daikon Rejuvenecido": "daikon-rejuvenecido", "Rey Carmesí": "rey-carmesi", "Coronel Escarlata": "coronel-escarlata", "Capitana Rubí": "capitana-rubi", "Teniente Granate": "teniente-granate", "Sargento Carmín": "sargento-carmin", "Doctor Óxido": "doctor-oxido", "Naril": "naril", "Androide A-7": "androide-a7", "Androide A-8": "androide-a8", "Androide A-9": "androide-a9", "Androide Cero": "androide-cero", "Shenron": "shenron", "Dragón": "shenron", "Shion SSJL Controlado": "shion-ssjl-controlado", "Patrón de barco": "patron-de-barco", "Monje Guardián": "monje-guardian", "Soldado carmesí": "soldado-carmesi", "Militar Carmesí": "militar-carmesi", "Aldeano": "aldeano-pueblo", "Hijo de la anciana": "hijo-anciana", "Humano Ciudad 1": "humano-ciudad-1", "Humano Ciudad 2": "humano-ciudad-2", "Luchador local 1": "luchador-local-1"};
export const DIALOGUE_ART: Record<string,string> = {};
export const MISSING_ART_SPEAKERS: ReadonlySet<string> = new Set();
export const FLASHBACK_SCENES: ReadonlySet<string> = new Set();
export function isFlashbackScene(chapterId:number,_sceneIdx:number,_title:string,flashback?:boolean){return !!flashback||chapterId===1;}

// Iconos de TODOS los personajes nombrados en una viñeta de narración
// (orden de Jesus): no solo el primero. Se reconocen los nombres propios
// de las 36 cartas y los colectivos inequívocos de la Saga 1 —el
// escuadrón son Zargon, Bruk, Vex y Mira; los cuatro chavales son Shion,
// Shara, Ryo y Akira; bandidos/exploradores/guardias son las dos cartas
// de cada grupo—, en el orden en que la narración los nombra y sin
// repetir. Pronombres y descripciones ambiguas no inventan iconos.
const SQUAD = ["zargon", "bruk", "vex", "mira"];
const FOUR_KIDS = ["shion", "shara", "ryo", "akira"];

interface MentionRule { pattern: string; ids: string[]; flags?: string }

function mentionRules(chapterId: number): MentionRule[] {
  // Daikon Prisionero desde el capítulo 18: su icono es el de
  // esa forma, igual que en sus diálogos de esos capítulos.
  const daikon = chapterId >= 44 ? "daikon-rejuvenecido" : chapterId >= 23 ? "daikon-libre" : chapterId >= 18 ? "daikon-vagabundo" : "daikon";
  return [
    // Formas y nombres largos primero: al solaparse gana la mención larga
    // (Maestro Ren sobre Ren, Hijo de la Anciana sobre Anciana…).
    { pattern: "Shion Super Saiyan Legendario|Super Saiyan Legendario", ids: ["legendario"] },
    { pattern: "Shion SSJL Controlado|Super Saiyan Legendario Controlado|Legendario Controlado", ids: ["shion-ssjl-controlado"] },
    { pattern: "Daikon Rejuvenecido", ids: ["daikon-rejuvenecido"] },
    { pattern: "Rey Carmesí", ids: ["rey-carmesi"] },
    { pattern: "Coronel Escarlata|Escarlata", ids: ["coronel-escarlata"] },
    { pattern: "Capitana Rubí|Rubí", ids: ["capitana-rubi"] },
    { pattern: "Teniente Granate|Granate", ids: ["teniente-granate"] },
    { pattern: "Sargento Carmín|Carmín", ids: ["sargento-carmin"] },
    { pattern: "Doctor Óxido|Óxido", ids: ["doctor-oxido"] },
    { pattern: "Androide Cero|Cero", ids: ["androide-cero"] },
    { pattern: "Androide A-7|A-7", ids: ["androide-a7"] },
    { pattern: "Androide A-8|A-8", ids: ["androide-a8"] },
    { pattern: "Androide A-9|A-9", ids: ["androide-a9"] },
    { pattern: "Naril", ids: ["naril"] },
    { pattern: "Shenron", ids: ["shenron"] },
    { pattern: "Monje Guardián", ids: ["monje-guardian"] },
    { pattern: "Patrón de barco|patrón", ids: ["patron-de-barco"], flags: "i" },
    { pattern: "Militar Carmesí|militar carmesí", ids: ["militar-carmesi"], flags: "i" },
    { pattern: "soldados carmesí|soldado carmesí|Ejército Carmesí", ids: ["soldado-carmesi"], flags: "i" },
    { pattern: "Daikon Prisionero|Daikon vagabundo", ids: ["daikon-vagabundo"] },
    { pattern: "Hijo de la Anciana", ids: ["hijo-anciana"] },
    { pattern: "Soldado Explorador 1|Explorador 1", ids: ["explorador1"] },
    { pattern: "Soldado Explorador 2|Explorador 2", ids: ["explorador2"] },
    { pattern: "Soldado Imperial 1", ids: ["soldado-imperial-1"] },
    { pattern: "Soldado Imperial 2", ids: ["soldado-imperial-2"] },
    { pattern: "Soldado Imperial 3", ids: ["soldado-imperial-3"] },
    { pattern: "Guardia Glacier 1", ids: ["guardia-glacier-1"] },
    { pattern: "Guardia Glacier 2", ids: ["guardia-glacier-2"] },
    { pattern: "Luchador Local 1", ids: ["luchador-local-1"] },
    { pattern: "Luchador Local 2", ids: ["luchador-local-2"] },
    { pattern: "Luchador Torneo 1", ids: ["luchador-torneo-1"] },
    { pattern: "Luchador Torneo 2", ids: ["luchador-torneo-2"] },
    { pattern: "Luchadora Torneo 3", ids: ["luchador-torneo-3"] },
    { pattern: "Humano Ciudad 1", ids: ["humano-ciudad-1"] },
    { pattern: "Humana Ciudad 2", ids: ["humano-ciudad-2"] },
    { pattern: "Bandido 1", ids: ["bandido-1"] },
    { pattern: "Bandido 2", ids: ["bandido-2"] },
    { pattern: "Maestro Ren|Ren", ids: ["ren"] },
    { pattern: "Maestro Genbu|Genbu", ids: ["genbu"] },
    { pattern: "Luchador Tramposo|tramposo", ids: ["luchador-tramposo"], flags: "i" },
    { pattern: "Monstruo Herido|animal gigante|animal herido|el animal|al animal|del animal", ids: ["monstruo-herido"], flags: "i" },
    { pattern: "Público Torneo|público", ids: ["publico-torneo"], flags: "i" },
    { pattern: "Anciana|anciana", ids: ["anciana-carta"] },
    { pattern: "Aldeano|aldeanos", ids: ["aldeano-pueblo"], flags: "i" },
    // Colectivos inequívocos de la saga.
    { pattern: "escuadrón|cuatro razas distintas", ids: SQUAD, flags: "i" },
    { pattern: "cuatro chavales|los cuatro", ids: FOUR_KIDS, flags: "i" },
    { pattern: "soldados exploradores|exploradores|un explorador", ids: ["explorador1", "explorador2"], flags: "i" },
    { pattern: "bandidos", ids: ["bandido-1", "bandido-2"], flags: "i" },
    { pattern: "guardias", ids: ["guardia-glacier-1", "guardia-glacier-2"], flags: "i" },
    { pattern: "luchadores locales", ids: ["luchador-local-1", "luchador-local-2"], flags: "i" },
    { pattern: "luchadores humanos desconocidos|luchadores del torneo", ids: ["luchador-torneo-1", "luchador-torneo-2", "luchador-torneo-3"], flags: "i" },
    { pattern: "soldados imperiales|soldados de muchos mundos|los soldados|unos soldados", ids: ["soldado-imperial-1", "soldado-imperial-2", "soldado-imperial-3"], flags: "i" },
    { pattern: "soldado raso|soldado imperial", ids: ["soldado-imperial-1"], flags: "i" },
    // Nombres propios sueltos (Mira con mayúscula: «mira» es un verbo).
    { pattern: "Shion", ids: ["shion"] },
    { pattern: "Shara", ids: ["shara"] },
    { pattern: "Glacier", ids: ["glacier"] },
    { pattern: "Daikon", ids: [daikon] },
    { pattern: "Ryo", ids: ["ryo"] },
    { pattern: "Akira", ids: ["akira"] },
    { pattern: "Zargon", ids: ["zargon"] },
    { pattern: "Bruk", ids: ["bruk"] },
    { pattern: "Vex", ids: ["vex"] },
    { pattern: "Mira", ids: ["mira"] },
  ];
}

export function narrationArts(text: string, chapterId = 0): string[] {
  interface Hit { start: number; end: number; ids: string[] }
  const hits: Hit[] = [];
  for (const rule of mentionRules(chapterId)) {
    const re = new RegExp(
      `(?<![\\p{L}\\p{N}])(?:${rule.pattern})(?![\\p{L}\\p{N}])`,
      `gu${rule.flags ?? ""}`,
    );
    for (const m of text.matchAll(re)) {
      hits.push({ start: m.index, end: m.index + m[0].length, ids: rule.ids });
    }
  }
  // En orden de mención; si dos menciones se solapan gana la más larga.
  hits.sort((a, b) => a.start - b.start || (b.end - b.start) - (a.end - a.start));
  const accepted: Hit[] = [];
  for (const hit of hits) {
    if (accepted.some((a) => hit.start < a.end && a.start < hit.end)) continue;
    accepted.push(hit);
  }
  const out: string[] = [];
  for (const hit of accepted) {
    for (const id of hit.ids) if (!out.includes(id)) out.push(id);
  }
  // Shion y su forma Legendaria son la misma persona: se queda la forma
  // que la narración está mostrando, no las dos.
  if (out.includes("legendario")) return out.filter((id) => id !== "shion");
  return out;
}

export function narrationArt(text:string){return narrationArts(text)[0];}
export function isMetaLine(_speaker:string,text:string){return text.startsWith('# ');}
export function isShout(panel:{text:string}){return /¡.*!/.test(panel.text);}
export function isThought(_panel:{text:string}){return false;}
export function classifyStoryLine(line:StoryLineLike,_ctx:StoryEffectContext):StoryEffect{
 // Viñetas sin ningún efecto visual (orden de Jesus): nada de ki, luz,
 // aura, onomatopeyas ni pelea. Solo se conserva el arte del Legendario.
 if(/legendario controlado|ssjl controlado/i.test(line.text)) return {kind:'ninguno',art:'shion-ssjl-controlado'};
 if(_ctx.chapterId>=41&&/super saiyan legendario/i.test(line.text)) return {kind:'ninguno',art:'shion-ssjl-controlado'};
 if(/super saiyan legendario/i.test(line.text)) return {kind:'ninguno',art:'legendario'};
 return {kind:'ninguno'};
}
export interface StoryPanel { sceneIdx:number; sceneTitle:string; lineIdx:number; speaker:string; text:string; note?:string; art?:string; arts?:string[]; effect:StoryEffect; side:'left'|'right'; firstOfScene:boolean; flashback:boolean; sceneBg:string }
export interface BuildPanelsOptions { initialHeroForm?:string; battleHeroForm?:string }
export function panelScene(_chapterId:number,_sceneIdx:number,_title:string,scene:string){return scene;}
export function buildStoryPanels(chapterId:number,scene:string,scenes:{title:string;flashback?:boolean;lines:(StoryLineLike&{arts?:string[]})[]}[],_gender:'chico'|'chica',sceneOffset:number,_swap:(id:string,g:'chico'|'chica')=>string,_opts:BuildPanelsOptions={}):StoryPanel[]{
 const out:StoryPanel[]=[]; const sides=new Map<string,'left'|'right'>();
 scenes.forEach((sc,si)=>{ sc.lines.forEach((line,li)=>{
  if(!sides.has(line.speaker)) sides.set(line.speaker,sides.size%2?'right':'left');
  const effect=classifyStoryLine(line,{chapterId,sceneTitle:sc.title});
  // Narración: iconos de todos los nombrados en el texto, no uno solo.
  const mentioned=line.speaker==='Narración'&&!line.arts?.length?narrationArts(line.text,chapterId):undefined;
  const arts=line.arts?.length?line.arts:(mentioned&&mentioned.length>1?mentioned:undefined);
  const art=effect.art??line.art??SPEAKER_ART[line.speaker]??(mentioned?mentioned[0]:undefined);
  out.push({sceneIdx:si+sceneOffset,sceneTitle:sc.title,lineIdx:li,speaker:line.speaker,text:line.text,note:line.note,art,arts,effect,side:sides.get(line.speaker)!,firstOfScene:li===0,flashback:isFlashbackScene(chapterId,si,sc.title,sc.flashback),sceneBg:scene});
 });});
 return out;
}
