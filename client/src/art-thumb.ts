// Miniaturas ligeras (384px) para colección/equipo/summons: carga rápida.
// El arte completo solo se carga en zoom, revelación y combate.
import a0 from "./assets/thumb/orig/protagonista-base.webp";
import a1 from "./assets/thumb/orig/protagonista-ssj.webp";
import a2 from "./assets/thumb/orig/protagonista-ssj2.webp";
import a3 from "./assets/thumb/orig/protagonista-ssj3.webp";
import a4 from "./assets/thumb/orig/protagonista-god.webp";
import a5 from "./assets/thumb/orig/protagonista-blue.webp";
import a6 from "./assets/thumb/orig/protagonista-blue-evolution.webp";
import a7 from "./assets/thumb/orig/protagonista-ultra-instinto-senal.webp";
import a8 from "./assets/thumb/orig/protagonista-ultra-instinto.webp";
import a9 from "./assets/thumb/orig/protagonista-ultra-ego.webp";
import a10 from "./assets/thumb/orig/protagonista-ultra-ego-instinto.webp";
import a11 from "./assets/thumb/orig/aka-base.webp";
import a12 from "./assets/thumb/orig/aka-potencial.webp";
import a13 from "./assets/thumb/orig/aka-kaioken.webp";
import a14 from "./assets/thumb/orig/kaito-base.webp";
import a15 from "./assets/thumb/orig/kaito-potencial.webp";
import a16 from "./assets/thumb/orig/kaito-kaioken.webp";
import a17 from "./assets/thumb/orig/nailo-base.webp";
import a18 from "./assets/thumb/orig/nailo-potencial.webp";
import a19 from "./assets/thumb/orig/nailo-orange.webp";
import a20 from "./assets/thumb/orig/nailo-dios.webp";
import a21 from "./assets/thumb/orig/glacier-base.webp";
import a22 from "./assets/thumb/orig/glacier-forma-final.webp";
import a23 from "./assets/thumb/orig/glacier-cooler.webp";
import a24 from "./assets/thumb/orig/glacier-golden-cooler.webp";
import a25 from "./assets/thumb/orig/glacier-black-cooler.webp";
import a26 from "./assets/thumb/orig/lapis-base.webp";
import a27 from "./assets/thumb/orig/lapis-super.webp";
import a28 from "./assets/thumb/orig/rudo-base.webp";
import a29 from "./assets/thumb/orig/rudo-super.webp";
import a30 from "./assets/thumb/orig/lapis-rudo-fusion.webp";
import a31 from "./assets/thumb/orig/biru-purificado.webp";
import a32 from "./assets/thumb/orig/biru-destruccion.webp";
import a33 from "./assets/thumb/orig/biru-corrupto.webp";
import a34 from "./assets/thumb/orig/cellion-base.webp";
import a35 from "./assets/thumb/orig/cellion-perfecto.webp";
import a36 from "./assets/thumb/orig/gomahra-base.webp";
import a37 from "./assets/thumb/orig/gomahra-transformacion.webp";
import a38 from "./assets/thumb/orig/bujin-base.webp";
import a39 from "./assets/thumb/orig/darko-base.webp";
import a40 from "./assets/thumb/orig/narak-base.webp";
import a41 from "./assets/thumb/orig/darkarak-fusion.webp";
import a42 from "./assets/thumb/orig/hatchi-base.webp";
import a43 from "./assets/thumb/orig/morgana-base.webp";
import a44 from "./assets/thumb/orig/zuke-base.webp";
import a45 from "./assets/thumb/orig/zuke-ssj.webp";
import a46 from "./assets/thumb/orig/zuke-ssj-maligno.webp";
import a47 from "./assets/thumb/orig/korn-base.webp";
import a48 from "./assets/thumb/orig/korn-ssj.webp";
import a49 from "./assets/thumb/orig/korn-ssj-maligno.webp";
import a50 from "./assets/thumb/orig/nasu-base.webp";
import a51 from "./assets/thumb/orig/nasu-ssj.webp";
import a52 from "./assets/thumb/orig/nasu-ssj-maligno.webp";
import a53 from "./assets/thumb/orig/daikon-base.webp";
import a54 from "./assets/thumb/orig/daikon-freezer.webp";
import a55 from "./assets/thumb/orig/daikon-cell.webp";
import a56 from "./assets/thumb/orig/daikon-buu.webp";
import a57 from "./assets/thumb/orig/daikon-moro.webp";
import a58 from "./assets/thumb/orig/daikon-forma-final.webp";
import a59 from "./assets/thumb/real/goku-base.webp";
import a60 from "./assets/thumb/real/goku-ssj.webp";
import a61 from "./assets/thumb/real/goku-blue.webp";
import a62 from "./assets/thumb/real/goku-ultra-instinto.webp";
import a63 from "./assets/thumb/real/vegeta-base.webp";
import a64 from "./assets/thumb/real/vegeta-ssj.webp";
import a65 from "./assets/thumb/real/vegeta-blue.webp";
import a66 from "./assets/thumb/real/vegeta-ultra-ego.webp";
import a67 from "./assets/thumb/real/gohan-base.webp";
import a68 from "./assets/thumb/real/gohan-ssj2.webp";
import a69 from "./assets/thumb/real/gohan-potencial.webp";
import a70 from "./assets/thumb/real/gohan-bestia.webp";
import a71 from "./assets/thumb/real/piccolo-base.webp";
import a72 from "./assets/thumb/real/piccolo-potencial.webp";
import a73 from "./assets/thumb/real/piccolo-orange.webp";
import a74 from "./assets/thumb/real/trunks-futuro-base.webp";
import a75 from "./assets/thumb/real/trunks-futuro-ssj.webp";
import a76 from "./assets/thumb/real/trunks-futuro-ssj2.webp";
import a77 from "./assets/thumb/real/trunks-futuro-rage.webp";
import a78 from "./assets/thumb/real/pan-base.webp";
import a79 from "./assets/thumb/real/bardock-base.webp";
import a80 from "./assets/thumb/real/krillin-super.webp";
import a81 from "./assets/thumb/real/tenshinhan-super.webp";
import a82 from "./assets/thumb/real/c18-super.webp";
import a83 from "./assets/thumb/real/cabba-base.webp";
import a84 from "./assets/thumb/real/cabba-ssj.webp";
import a85 from "./assets/thumb/real/cabba-ssj2.webp";
import a86 from "./assets/thumb/real/caulifla-base.webp";
import a87 from "./assets/thumb/real/caulifla-ssj.webp";
import a88 from "./assets/thumb/real/caulifla-ssj2.webp";
import a89 from "./assets/thumb/real/kale-base.webp";
import a90 from "./assets/thumb/real/kale-controlled.webp";
import a91 from "./assets/thumb/real/kale-legendary.webp";
import a92 from "./assets/thumb/real/kefla-base.webp";
import a93 from "./assets/thumb/real/kefla-ssj2.webp";
import a94 from "./assets/thumb/real/gogeta-base.webp";
import a95 from "./assets/thumb/real/gogeta-ssj.webp";
import a96 from "./assets/thumb/real/gogeta-blue.webp";
import a97 from "./assets/thumb/real/vegetto-base.webp";
import a98 from "./assets/thumb/real/freezer-base.webp";
import a99 from "./assets/thumb/real/freezer-final.webp";
import a100 from "./assets/thumb/real/freezer-golden.webp";
import a101 from "./assets/thumb/real/freezer-black.webp";
import a102 from "./assets/thumb/real/cooler-base.webp";
import a103 from "./assets/thumb/real/cooler-final.webp";
import a104 from "./assets/thumb/real/cell-base.webp";
import a105 from "./assets/thumb/real/cell-perfecto.webp";
import a106 from "./assets/thumb/real/buu-gordo.webp";
import a107 from "./assets/thumb/real/buu-flaco.webp";
import a108 from "./assets/thumb/real/super-buu.webp";
import a109 from "./assets/thumb/real/kid-buu.webp";
import a110 from "./assets/thumb/real/hit-base.webp";
import a111 from "./assets/thumb/real/jiren-base.webp";
import a112 from "./assets/thumb/real/jiren-full-power.webp";
import a113 from "./assets/thumb/real/toppo-base.webp";
import a114 from "./assets/thumb/real/toppo-hakaishin.webp";
import a115 from "./assets/thumb/real/granolah-base.webp";
import a116 from "./assets/thumb/real/granolah-full-power.webp";
import a117 from "./assets/thumb/real/gas-base.webp";
import a118 from "./assets/thumb/real/gas-full-power.webp";
import a119 from "./assets/thumb/real/gas-esqueletico.webp";
import a120 from "./assets/thumb/real/moro-base.webp";
import a121 from "./assets/thumb/real/moro-androide.webp";
import a122 from "./assets/thumb/real/moro-merus.webp";
import a123 from "./assets/thumb/real/merus-patrulla.webp";
import a124 from "./assets/thumb/real/zeno-base.webp";
import a125 from "./assets/thumb/real/whis-base.webp";
import a126 from "./assets/thumb/real/vados-base.webp";
import a127 from "./assets/thumb/real/iwan-base.webp";
import a128 from "./assets/thumb/real/helles-base.webp";
import a129 from "./assets/thumb/real/mosco-base.webp";
import a130 from "./assets/thumb/real/quitela-base.webp";
import a131 from "./assets/thumb/real/arak-base.webp";
import a132 from "./assets/thumb/real/champa-base.webp";
import a133 from "./assets/thumb/real/bills-base.webp";
import a134 from "./assets/thumb/real/liquiir-base.webp";
import a135 from "./assets/thumb/real/sidra-base.webp";
import a136 from "./assets/thumb/real/rumsshi-base.webp";
import a137 from "./assets/thumb/real/belmod-base.webp";
import a138 from "./assets/thumb/real/geene-base.webp";
import a139 from "./assets/thumb/real/c17-super.webp";
import a140 from "./assets/thumb/real/goku-gt-ssj4.webp";
import a141 from "./assets/thumb/real/vegeta-gt-ssj4.webp";
import a142 from "./assets/thumb/real/vegetto-ssj.webp";
import a143 from "./assets/thumb/real/vegetto-blue.webp";
import a144 from "./assets/thumb/real/goten-gt-base.webp";
import a145 from "./assets/thumb/real/goten-gt-ssj.webp";
import a146 from "./assets/thumb/real/gohan-gt-base.webp";
import a147 from "./assets/thumb/real/gohan-gt-ssj.webp";
import a148 from "./assets/thumb/real/trunks-gt-base.webp";
import a149 from "./assets/thumb/real/trunks-gt-ssj.webp";
import a150 from "./assets/thumb/real/uub-base.webp";
import a151 from "./assets/thumb/real/majuub-base.webp";
import a152 from "./assets/thumb/real/baby-base.webp";
import a153 from "./assets/thumb/real/baby-vegeta.webp";
import a154 from "./assets/thumb/real/super-baby-vegeta.webp";
import a155 from "./assets/thumb/real/super-baby-vegeta-2.webp";
import a156 from "./assets/thumb/real/baby-ozaru-dorado.webp";
import a157 from "./assets/thumb/real/super-c17-gt.webp";
import a158 from "./assets/thumb/real/haze-shenron.webp";
import a159 from "./assets/thumb/real/rage-shenron.webp";
import a160 from "./assets/thumb/real/oceanus-shenron.webp";
import a161 from "./assets/thumb/real/nuova-shenron.webp";
import a162 from "./assets/thumb/real/eis-shenron.webp";
import a163 from "./assets/thumb/real/syn-shenron.webp";
import a164 from "./assets/thumb/real/omega-shenron.webp";
import a165 from "./assets/thumb/real/goku-daima-ssj4.webp";
import a166 from "./assets/thumb/real/goku-mini-ssj4.webp";
import a167 from "./assets/thumb/real/vegeta-daima-ssj3.webp";
import a168 from "./assets/thumb/real/vegeta-mini-ssj3.webp";
import a169 from "./assets/thumb/real/glorio-base.webp";
import a170 from "./assets/thumb/real/panzy-base.webp";
import a171 from "./assets/thumb/real/gomah-base.webp";
import a172 from "./assets/thumb/real/gomah-tercer-ojo.webp";
import a173 from "./assets/thumb/real/tamagami-1.webp";
import a174 from "./assets/thumb/real/tamagami-3.webp";
import a175 from "./assets/thumb/real/majin-kuu.webp";
import a176 from "./assets/thumb/real/majin-duu.webp";
import a177 from "./assets/thumb/real/tamagami-2.webp";
import a178 from "./assets/thumb/real/arinsu-base.webp";
import a179 from "./assets/thumb/real/degesu-base.webp";
import a180 from "./assets/thumb/real/shin-adulto.webp";
import a181 from "./assets/thumb/real/broly-z-base.webp";
import a182 from "./assets/thumb/real/broly-z-ssj.webp";
import a183 from "./assets/thumb/real/broly-z-legendary.webp";
import a184 from "./assets/thumb/real/broly-super-base.webp";
import a185 from "./assets/thumb/real/broly-super-rage.webp";
import a186 from "./assets/thumb/real/broly-super-ssj.webp";
import a187 from "./assets/thumb/real/broly-super-legendary.webp";
import a188 from "./assets/thumb/orig/protagonista-ssj4.webp";
import a189 from "./assets/thumb/orig/protagonista-ssj4-limit-breaker.webp";
import a190 from "./assets/thumb/real/janemba-base.webp";
import a191 from "./assets/thumb/real/zamasu-base.webp";
import a192 from "./assets/thumb/real/goku-black-base.webp";
import a193 from "./assets/thumb/orig/protagonista-chica-base.webp";
import a194 from "./assets/thumb/orig/protagonista-chica-ssj.webp";
import a195 from "./assets/thumb/orig/protagonista-chica-ssj2.webp";
import a196 from "./assets/thumb/orig/protagonista-chica-ssj3.webp";
import a197 from "./assets/thumb/orig/protagonista-chica-ssj4.webp";
import a198 from "./assets/thumb/orig/protagonista-chica-ssj4-limit-breaker.webp";
import a199 from "./assets/thumb/orig/protagonista-chica-god.webp";
import a200 from "./assets/thumb/orig/protagonista-chica-blue.webp";
import a201 from "./assets/thumb/orig/protagonista-chica-blue-evolution.webp";
import a202 from "./assets/thumb/orig/protagonista-chica-ultra-instinto-senal.webp";
import a203 from "./assets/thumb/orig/protagonista-chica-ultra-instinto.webp";
import a204 from "./assets/thumb/orig/protagonista-chica-ultra-ego.webp";
import a205 from "./assets/thumb/orig/protagonista-chica-ultra-ego-instinto.webp";

export const ART_THUMB: Record<string, string> = {
  "orig/protagonista-base": a0,
  "orig/protagonista-ssj": a1,
  "orig/protagonista-ssj2": a2,
  "orig/protagonista-ssj3": a3,
  "orig/protagonista-god": a4,
  "orig/protagonista-blue": a5,
  "orig/protagonista-blue-evolution": a6,
  "orig/protagonista-ultra-instinto-senal": a7,
  "orig/protagonista-ultra-instinto": a8,
  "orig/protagonista-ultra-ego": a9,
  "orig/protagonista-ultra-ego-instinto": a10,
  "orig/aka-base": a11,
  "orig/aka-potencial": a12,
  "orig/aka-kaioken": a13,
  "orig/kaito-base": a14,
  "orig/kaito-potencial": a15,
  "orig/kaito-kaioken": a16,
  "orig/nailo-base": a17,
  "orig/nailo-potencial": a18,
  "orig/nailo-orange": a19,
  "orig/nailo-dios": a20,
  "orig/glacier-base": a21,
  "orig/glacier-forma-final": a22,
  "orig/glacier-cooler": a23,
  "orig/glacier-golden-cooler": a24,
  "orig/glacier-black-cooler": a25,
  "orig/lapis-base": a26,
  "orig/lapis-super": a27,
  "orig/rudo-base": a28,
  "orig/rudo-super": a29,
  "orig/lapis-rudo-fusion": a30,
  "orig/biru-purificado": a31,
  "orig/biru-destruccion": a32,
  "orig/biru-corrupto": a33,
  "orig/cellion-base": a34,
  "orig/cellion-perfecto": a35,
  "orig/gomahra-base": a36,
  "orig/gomahra-transformacion": a37,
  "orig/bujin-base": a38,
  "orig/darko-base": a39,
  "orig/narak-base": a40,
  "orig/darkarak-fusion": a41,
  "orig/hatchi-base": a42,
  "orig/morgana-base": a43,
  "orig/zuke-base": a44,
  "orig/zuke-ssj": a45,
  "orig/zuke-ssj-maligno": a46,
  "orig/korn-base": a47,
  "orig/korn-ssj": a48,
  "orig/korn-ssj-maligno": a49,
  "orig/nasu-base": a50,
  "orig/nasu-ssj": a51,
  "orig/nasu-ssj-maligno": a52,
  "orig/daikon-base": a53,
  "orig/daikon-freezer": a54,
  "orig/daikon-cell": a55,
  "orig/daikon-buu": a56,
  "orig/daikon-moro": a57,
  "orig/daikon-forma-final": a58,
  "real/goku-base": a59,
  "real/goku-ssj": a60,
  "real/goku-blue": a61,
  "real/goku-ultra-instinto": a62,
  "real/vegeta-base": a63,
  "real/vegeta-ssj": a64,
  "real/vegeta-blue": a65,
  "real/vegeta-ultra-ego": a66,
  "real/gohan-base": a67,
  "real/gohan-ssj2": a68,
  "real/gohan-potencial": a69,
  "real/gohan-bestia": a70,
  "real/piccolo-base": a71,
  "real/piccolo-potencial": a72,
  "real/piccolo-orange": a73,
  "real/trunks-futuro-base": a74,
  "real/trunks-futuro-ssj": a75,
  "real/trunks-futuro-ssj2": a76,
  "real/trunks-futuro-rage": a77,
  "real/pan-base": a78,
  "real/bardock-base": a79,
  "real/krillin-super": a80,
  "real/tenshinhan-super": a81,
  "real/c18-super": a82,
  "real/cabba-base": a83,
  "real/cabba-ssj": a84,
  "real/cabba-ssj2": a85,
  "real/caulifla-base": a86,
  "real/caulifla-ssj": a87,
  "real/caulifla-ssj2": a88,
  "real/kale-base": a89,
  "real/kale-controlled": a90,
  "real/kale-legendary": a91,
  "real/kefla-base": a92,
  "real/kefla-ssj2": a93,
  "real/gogeta-base": a94,
  "real/gogeta-ssj": a95,
  "real/gogeta-blue": a96,
  "real/vegetto-base": a97,
  "real/freezer-base": a98,
  "real/freezer-final": a99,
  "real/freezer-golden": a100,
  "real/freezer-black": a101,
  "real/cooler-base": a102,
  "real/cooler-final": a103,
  "real/cell-base": a104,
  "real/cell-perfecto": a105,
  "real/buu-gordo": a106,
  "real/buu-flaco": a107,
  "real/super-buu": a108,
  "real/kid-buu": a109,
  "real/hit-base": a110,
  "real/jiren-base": a111,
  "real/jiren-full-power": a112,
  "real/toppo-base": a113,
  "real/toppo-hakaishin": a114,
  "real/granolah-base": a115,
  "real/granolah-full-power": a116,
  "real/gas-base": a117,
  "real/gas-full-power": a118,
  "real/gas-esqueletico": a119,
  "real/moro-base": a120,
  "real/moro-androide": a121,
  "real/moro-merus": a122,
  "real/merus-patrulla": a123,
  "real/zeno-base": a124,
  "real/whis-base": a125,
  "real/vados-base": a126,
  "real/iwan-base": a127,
  "real/helles-base": a128,
  "real/mosco-base": a129,
  "real/quitela-base": a130,
  "real/arak-base": a131,
  "real/champa-base": a132,
  "real/bills-base": a133,
  "real/liquiir-base": a134,
  "real/sidra-base": a135,
  "real/rumsshi-base": a136,
  "real/belmod-base": a137,
  "real/geene-base": a138,
  "real/c17-super": a139,
  "real/goku-gt-ssj4": a140,
  "real/vegeta-gt-ssj4": a141,
  "real/vegetto-ssj": a142,
  "real/vegetto-blue": a143,
  "real/goten-gt-base": a144,
  "real/goten-gt-ssj": a145,
  "real/gohan-gt-base": a146,
  "real/gohan-gt-ssj": a147,
  "real/trunks-gt-base": a148,
  "real/trunks-gt-ssj": a149,
  "real/uub-base": a150,
  "real/majuub-base": a151,
  "real/baby-base": a152,
  "real/baby-vegeta": a153,
  "real/super-baby-vegeta": a154,
  "real/super-baby-vegeta-2": a155,
  "real/baby-ozaru-dorado": a156,
  "real/super-c17-gt": a157,
  "real/haze-shenron": a158,
  "real/rage-shenron": a159,
  "real/oceanus-shenron": a160,
  "real/nuova-shenron": a161,
  "real/eis-shenron": a162,
  "real/syn-shenron": a163,
  "real/omega-shenron": a164,
  "real/goku-daima-ssj4": a165,
  "real/goku-mini-ssj4": a166,
  "real/vegeta-daima-ssj3": a167,
  "real/vegeta-mini-ssj3": a168,
  "real/glorio-base": a169,
  "real/panzy-base": a170,
  "real/gomah-base": a171,
  "real/gomah-tercer-ojo": a172,
  "real/tamagami-1": a173,
  "real/tamagami-3": a174,
  "real/majin-kuu": a175,
  "real/majin-duu": a176,
  "real/tamagami-2": a177,
  "real/arinsu-base": a178,
  "real/degesu-base": a179,
  "real/shin-adulto": a180,
  "real/broly-z-base": a181,
  "real/broly-z-ssj": a182,
  "real/broly-z-legendary": a183,
  "real/broly-super-base": a184,
  "real/broly-super-rage": a185,
  "real/broly-super-ssj": a186,
  "real/broly-super-legendary": a187,
  "orig/protagonista-ssj4": a188,
  "orig/protagonista-ssj4-limit-breaker": a189,
  "real/janemba-base": a190,
  "real/zamasu-base": a191,
  "real/goku-black-base": a192,
  "orig/protagonista-chica-base": a193,
  "orig/protagonista-chica-ssj": a194,
  "orig/protagonista-chica-ssj2": a195,
  "orig/protagonista-chica-ssj3": a196,
  "orig/protagonista-chica-ssj4": a197,
  "orig/protagonista-chica-ssj4-limit-breaker": a198,
  "orig/protagonista-chica-god": a199,
  "orig/protagonista-chica-blue": a200,
  "orig/protagonista-chica-blue-evolution": a201,
  "orig/protagonista-chica-ultra-instinto-senal": a202,
  "orig/protagonista-chica-ultra-instinto": a203,
  "orig/protagonista-chica-ultra-ego": a204,
  "orig/protagonista-chica-ultra-ego-instinto": a205,
};
