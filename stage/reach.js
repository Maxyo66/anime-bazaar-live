// Weapons have reach (REACH-1231). the owner 12-31: "A lot of the blade hits are waaaay too close and quite literally defeat the
// purpose of using a weapon. To have reach and to not be within kissing distance".
// S3.reachFar[move] = how many metres further back than before the armed attacker plants their feet, so the last part of the
// blade does the cutting and the body stays out of the enemy's face. Used by spotBy (stage/tanjiro.js), and by the moves
// that work out their own spot through S3.far(K). Finishers are 'win:' + the figure. Real distance: the move goes there, so
// effects, trails and the hit follow. Timing and damage do not change.
// Measured with tools/clip/reach_check.cjs; after a change here run tools/clip/ease_bake.cjs --only <move>, then walk_check.
(function(){'use strict';const S3=window.STAGE3D;if(!S3)return;
S3.reachFar={
  blades:0.12,
  eld_gunther:.22,
  knight_lance:1,
  shadow_igris:.6,
  knight_blade:.58,
  sun_halo:.5,
  ainz_spuit:1.32,
  aizen_blade:0.2,
  aura_guillotine:1.05,
  aura_soldier:0.31,
  blood_hammer:1.63,
  bokuto:0.24,
  cocytus:1.46,
  bojji_sword:.5,
  dagger_rush:0.3,
  demon_king_daggers:0.59,
  dual_blades:0.26,
  eisen:0.49,
  fiber_rend:0.53,
  ginjo_blade:0.75,
  giyu:0.41,
  greatsword:0.8,
  headless_blade:0.37,
  hinokami:0.36,
  kamish:0.68,
  kanao:0.5,
  kasaka_fang:0.28,
  kenpachi:0.42,
  king_blade:0.08,
  kisame_same:0.18,
  ling:0.1,
  linie_axe:0.92,
  linie_copy:0.6,
  lust_nails:0.12,
  murasame:.4,
  nichirin:0.46,
  oluo:0.28,
  replica_sword:0.43,
  scissor_blade:0.98,
  scripture_spear:0.54,
  severing:0.71,
  shalltear_frenzy:1.48,
  slicer_blades:0.42,
  striking_tide:0.08,
  sword:0.36,
  tensa:.4,
  thirteenth:0.17,
  tsukishima_book:0.14,
  water_wheel:0.3,
  wings_freedom:0.15,
  yhwach_sword:1.9,
  zangetsu:1.11,
  'win:igris':.5,'win:aizen':.65,'win:tanjiro':.3,'win:cknight':.45,'win:bscaptain':.8,'win:headless':.3,'win:slicer':.4,
};
// Cuts made in passing (a dash, a leap or a swing past the enemy): how much further to the side than shoulder to shoulder
// they go by, in metres. A move of the fighter by its name, a friend as '+' and the figure. Read by stage/walk.js.
S3.reachPass={strongest:.35,beast_takedown:.35,spin_slash:.35,shippu:.4,'+tsukishima':.45,'+zenitsu':.4,'+mikasa':.35,senjin:.5};
// the extra distance of the move that is being played (its timers count as the move)
S3.far=(K,me,id)=>{const v=S3.reachFar[id||K&&K.s&&K.s.mv];return typeof v==='number'?v:0};
})();
