export type StoryEffectKind = "ninguno" | "pelea" | "impacto" | "explosion" | "tecnica" | "transformacion" | "serio";
export interface StoryEffect { kind: StoryEffectKind; color?: string; label?: string; onomatopoeia?: string; art?: string; serioTone?: string }
export interface StoryLineLike { speaker: string; text: string; note?: string; art?: string }
export interface StoryEffectContext { chapterId: number; sceneTitle: string }
export const SPEAKER_ART: Record<string,string> = {"Shion": "shion", "Shara": "shara", "Glacier": "glacier", "Daikon": "daikon", "Daikon vagabundo": "daikon-vagabundo", "Maestro Ren": "ren", "Ryo": "ryo", "Akira": "akira", "Maestro Genbu": "genbu", "Zargon": "zargon", "Bruk": "bruk", "Vex": "vex", "Mira": "mira", "Soldado Explorador 1": "explorador1", "Soldado Explorador 2": "explorador2", "Shion Super Saiyan Legendario": "legendario", "Soldado Imperial 1": "soldado-imperial-1", "Soldado Imperial 2": "soldado-imperial-2", "Soldado Imperial 3": "soldado-imperial-3", "Guardia Glacier 1": "guardia-glacier-1", "Guardia Glacier 2": "guardia-glacier-2", "Monstruo Herido": "monstruo-herido", "Luchador Tramposo": "luchador-tramposo", "Aldeano": "aldeano-pueblo", "Luchador Local 1": "luchador-local-1", "Luchador Local 2": "luchador-local-2", "Bandido 1": "bandido-1", "Bandido 2": "bandido-2", "Anciana": "anciana-carta", "Hijo de la Anciana": "hijo-anciana", "Humano Ciudad 1": "humano-ciudad-1", "Humano Ciudad 2": "humano-ciudad-2", "Luchador Torneo 1": "luchador-torneo-1", "Luchador Torneo 2": "luchador-torneo-2", "Luchador Torneo 3": "luchador-torneo-3", "Público Torneo": "publico-torneo", "Ren": "ren", "Genbu": "genbu", "Soldado imperial": "soldado-imperial-1"};
export const DIALOGUE_ART: Record<string,string> = {};
export const MISSING_ART_SPEAKERS: ReadonlySet<string> = new Set();
export const FLASHBACK_SCENES: ReadonlySet<string> = new Set();
export function isFlashbackScene(chapterId:number,_sceneIdx:number,_title:string,flashback?:boolean){return !!flashback||chapterId===1;}
export function narrationArt(text:string){for(const [name,id] of Object.entries(SPEAKER_ART)) if(text.includes(name)) return id; return undefined;}
export function isMetaLine(_speaker:string,text:string){return text.startsWith('# ');}
export function isShout(panel:{text:string}){return /¡.*!/.test(panel.text);}
export function isThought(_panel:{text:string}){return false;}
export function classifyStoryLine(line:StoryLineLike,_ctx:StoryEffectContext):StoryEffect{
 const t=line.text.toLowerCase();
 if(/super saiyan legendario/.test(t)) return {kind:'transformacion',color:'#a3e635',label:'¡SUPER SAIYAN LEGENDARIO!',art:'legendario'};
 if(/explosi|estalla|detona/.test(t)) return {kind:'explosion',color:'#fb923c',onomatopoeia:'¡BOOM!'};
 if(/onda|rayo|ki |energía|ataque/.test(t)) return {kind:'tecnica',color:'#facc15'};
 if(/golpe|puño|patada|pelea|combate|ataca/.test(t)) return {kind:'pelea',color:'#fb923c',onomatopoeia:'¡ZAS!'};
 if(/muere|muerto|herida|prisionero|extermin/.test(t)) return {kind:'serio'};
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
  const art=effect.art??line.art??SPEAKER_ART[line.speaker]??(line.speaker==='Narración'?narrationArt(line.text):undefined);
  out.push({sceneIdx:si+sceneOffset,sceneTitle:sc.title,lineIdx:li,speaker:line.speaker,text:line.text,note:line.note,art,arts:line.arts,effect,side:sides.get(line.speaker)!,firstOfScene:li===0,flashback:isFlashbackScene(chapterId,si,sc.title,sc.flashback),sceneBg:scene});
 });});
 return out;
}
