import React from 'react';
import { STAGES } from '../data/pokemonData';
import type { EnemyScreens, Pokemon, StageId, WeatherState } from '../types/battle';
import { BattleHud } from './BattleHud';
import { PokemonSprite } from './PokemonSprite';
import { TrainerSprite } from './TrainerSprite';

export interface IntroVisualState {
  show: boolean;
  open: boolean;
  flashGo: boolean;
  barPhase: 'idle' | 'in' | 'out';
}

interface BattleArenaProps {
  stage: StageId;
  weather: WeatherState | null;
  playerMon: Pokemon;
  enemyMon: Pokemon;
  playerTeam: Pokemon[];
  enemyTeam: Pokemon[];
  arenaRef: React.RefObject<HTMLDivElement | null>;
  snowCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  fxCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  fxOverlayRef: React.RefObject<HTMLDivElement | null>;
  playerWrapRef: React.RefObject<HTMLDivElement | null>;
  enemyWrapRef: React.RefObject<HTMLDivElement | null>;
  arenaQuake: boolean;
  hideEnemyHud: boolean;
  hidePlayerHud: boolean;
  playerAnimClass: string;
  enemyAnimClass: string;
  intro: IntroVisualState;
  playerScreens?: EnemyScreens;
  enemyScreens?: EnemyScreens;
  playerStealthRock?: boolean;
  enemyStealthRock?: boolean;
}

export const BattleArena: React.FC<BattleArenaProps> = ({
  stage,
  weather,
  playerMon,
  enemyMon,
  playerTeam,
  enemyTeam,
  arenaRef,
  snowCanvasRef,
  fxCanvasRef,
  fxOverlayRef,
  playerWrapRef,
  enemyWrapRef,
  arenaQuake,
  hideEnemyHud,
  hidePlayerHud,
  playerAnimClass,
  enemyAnimClass,
  intro,
  playerScreens,
  enemyScreens,
  playerStealthRock = false,
  enemyStealthRock = false,
}) => {
  const meta = STAGES[stage];
  const arenaClasses = ['arena', meta.arenaClass, arenaQuake ? 'quake' : '']
    .filter(Boolean)
    .join(' ');

  const tagBorderClass =
    stage === 'CYNTHIA'
      ? 'border-yellow-400 text-yellow-200'
      : stage === 'GREEN'
        ? 'border-green-400 text-green-200'
        : stage === 'N'
          ? 'border-emerald-400 text-emerald-200'
          : stage === 'GIOVANNI'
            ? 'border-rose-500 text-rose-200'
            : 'border-red-500 text-white';

  return (
    <div ref={arenaRef} className={arenaClasses}>
      {/* VS Shutter Intro Overlay */}
      <div
        className={`intro-ov ${intro.show ? 'show' : ''} ${intro.open ? 'open' : ''}`}
      >
        <div className="sh-top" />
        <div className="sh-bot" />
        <div className={`in-flash ${intro.flashGo ? 'go' : ''}`} />
        <div
          className={`vs-bar ${meta.vsClass} ${
            intro.barPhase === 'in' ? 'in' : intro.barPhase === 'out' ? 'out' : ''
          }`}
        >
          <div className="relative z-[1] w-[108px] h-[108px] flex items-center justify-center drop-shadow-[0_6px_12px_rgba(0,0,0,0.7)]">
            <img
              src={meta.trainerSprites[0]}
              alt={meta.trainerName}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain [image-rendering:pixelated]"
            />
          </div>
          <div className="relative z-[1] text-[32px] sm:text-[44px] font-black italic text-yellow-300 tracking-[-2px] drop-shadow-[3px_3px_0_#0f172a]">
            VS
          </div>
          <div className="relative z-[1] text-left">
            <div className="text-xs font-extrabold tracking-[1.5px] text-slate-200/90">
              {meta.subLabel}
            </div>
            <div className="text-[20px] sm:text-[26px] font-black text-white drop-shadow-[2px_2px_0_rgba(0,0,0,0.6)] my-0.5">
              {meta.trainerName}
            </div>
            <div className="text-[13px] font-bold text-yellow-200">{meta.quote}</div>
          </div>
        </div>
      </div>

      {/* Stage 1: Green (Viridian Gym) */}
      <div className="green-bg">
        <div className="g-pill p1" />
        <div className="g-pill p2" />
        <div className="g-wall" />
        <div className="g-emb" />
      </div>

      {/* Stage 2: Red (Mt. Silver) */}
      <div className="snow-bg">
        <div className="mb" />
        <div className="mm" />
        <div className="pine" />
      </div>

      {/* Stage 3: Cynthia (Kalos League) */}
      <div className="kalos-bg">
        <div className="k-spot s1" />
        <div className="k-spot s2" />
        <div className="k-arch" />
        <div className="k-crowd" />
        <div className="k-court" />
      </div>

      {/* Stage 4: N (N's Castle) */}
      <div className="n-bg">
        <div className="n-throne" />
        <div className="n-crest" />
        <div className="n-floor" />
      </div>

      {/* Stage 5: Giovanni (Team Rocket HQ) */}
      <div className="rocket-bg">
        <div className="r-pillar p1" />
        <div className="r-pillar p2" />
        <div className="r-crest" />
        <div className="r-floor" />
      </div>

      {/* Weather Sun Overlay */}
      <div
        className={`sun-overlay ${
          weather?.type === 'SUN' || weather?.type === 'SUN_EX' ? 'on' : ''
        }`}
      />

      {/* Ambient Particles & FX Canvas */}
      <canvas
        ref={snowCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-[6]"
      />
      <div
        ref={fxOverlayRef}
        className="absolute inset-0 pointer-events-none z-[7] overflow-hidden"
      />
      <canvas
        ref={fxCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-[8]"
      />

      {/* Trainer Tag */}
      <div
        className={`absolute right-4 top-3 bg-slate-900/85 px-3 py-1 rounded-full text-xs font-bold border z-[5] ${tagBorderClass}`}
      >
        {meta.tag}
      </div>

      {/* Enemy HUD & Trainer */}
      <BattleHud
        mon={enemyMon}
        team={enemyTeam}
        isPlayer={false}
        hidden={hideEnemyHud}
        screens={enemyScreens}
        stealthRock={enemyStealthRock}
      />
      <TrainerSprite
        stage={stage}
        className="absolute right-3 sm:right-10 top-[46px] w-[88px] h-[88px] sm:w-[108px] sm:h-[108px] z-[2]"
      />

      {/* Enemy Platform & Pokemon */}
      <div className="plat-e" />
      <PokemonSprite
        mon={enemyMon}
        isBack={false}
        wrapRef={enemyWrapRef}
        className={enemyAnimClass}
      />

      {/* Player Platform & Pokemon */}
      <div className="plat-p" />
      <PokemonSprite
        mon={playerMon}
        isBack={true}
        wrapRef={playerWrapRef}
        className={playerAnimClass}
      />

      {/* Player HUD */}
      <BattleHud
        mon={playerMon}
        team={playerTeam}
        isPlayer={true}
        hidden={hidePlayerHud}
        screens={playerScreens}
        stealthRock={playerStealthRock}
      />
    </div>
  );
};
