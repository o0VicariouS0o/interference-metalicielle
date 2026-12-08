'use client';
import { useRef, useState } from 'react';
import type { CSSProperties, ChangeEvent } from 'react';
const source = '/media/bande-demo.mp3';
const PLAYER_ASSET = '/assets/im/player';
const LED_ASSET = '/assets/ui/status-led';
const pdf = '/media/dossier-presentation.pdf';
const fmt = new Intl.NumberFormat('fr-FR');
function time(value: number, round = false) {
  const seconds = Number.isFinite(value) ? Math.max(0, (round ? Math.round(value) : Math.floor(value))) : 0;
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}
export function DemoPlayer({ values }: { values: ReadonlyArray<readonly [string, number | null | undefined]> }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(100);
  const [muted, setMuted] = useState(false);
  const progress = duration > 0 ? Math.min(100, position / duration * 100) : 0;
  async function toggle() {
    const el = audio.current;
    if (!el) return;
    if (!el.paused) { el.pause(); return; }
    try { setError(false); await el.play(); } catch { setError(true); }
  }
  function seek(value: number) {
    const el = audio.current;
    if (!el || !Number.isFinite(el.duration) || el.duration <= 0) return;
    el.currentTime = Math.max(0, Math.min(el.duration, value));
    setPosition(el.currentTime);
  }
  function toggleMute() { if (audio.current) audio.current.muted = !audio.current.muted; }
  function changeVolume(e: ChangeEvent<HTMLInputElement>) { if (audio.current) { audio.current.volume = Number(e.target.value)/100; audio.current.muted = false; } }
  function changeProgress(e: ChangeEvent<HTMLInputElement>) { seek(Number(e.target.value)/100 * duration); }
  return (<div className="diffTerminal">
    <audio ref={audio} preload="metadata" src={source} hidden onLoadedMetadata={e => setDuration(e.currentTarget.duration)} onDurationChange={e => setDuration(e.currentTarget.duration)} onTimeUpdate={e => setPosition(e.currentTarget.currentTime)} onVolumeChange={e => { setVolume(Math.round(e.currentTarget.volume * 100)); setMuted(e.currentTarget.muted); }} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => setError(true)} />
    <div className="diffTerminalQuick"><button type="button" className="diffAction diffActionPrimary" onClick={toggle}>{playing ? 'Ⅱ Mettre en pause' : '▶ Écouter la démo'}</button><a className="diffAction" href={pdf} target="_blank" rel="noopener noreferrer">Consulter le PDF ↗</a></div>

    <section className="imPlayer diffTerminalMachine" aria-label="Lecteur Interférence Métalicielle">
      <div className="imPlayer__machine">
        {/* Couche 1 : visuel derrière la façade */}
        <div className="imPlayer__visualWindow"><img className="imPlayer__visualImage" src="/assets/diffuseurs/dossier-couverture.webp" alt="Couverture du dossier de présentation" /></div>
        {/* Couche 2 : façade complète */}
        <img
          className="imPlayer__background"
          src={`${PLAYER_ASSET}/player-background.png`}
          alt=""
          aria-hidden="true"
        />

        {/* Couche 3 : informations HTML */}
        <div className="imPlayer__content">
          <a className="diffCoverLink" href={pdf} target="_blank" rel="noopener noreferrer" aria-label="Consulter le dossier de présentation (nouvel onglet)" />
          <div className="imPlayer__visualLabels">
            <strong>Dossier de présentation</strong>
            <span>Documentation diffuseurs</span>
          </div>

          <div className="imPlayer__visualStatus">
            <span>PDF · 8 pages</span>
            <span>4,4 Mo</span>
          </div>

          <p className="imPlayer__id diffTerminalId">IM // SIGNAL DE PRÉSENTATION</p>
          <div className="imPlayer__mainInfo">
            <h2 className="imPlayer__title">Bande démo officielle</h2>
            <p className="imPlayer__description">Découvrez l’univers sonore d’Interférence Metalicielle.</p>
            <button type="button" className="diffAction diffActionPrimary diffTerminalPlay" onClick={toggle}>{playing ? 'Ⅱ Mettre en pause' : '▶ Écouter la démo'}</button>
            <div className="diffTerminalFacts"><span>90 minutes</span><span>Hebdomadaire</span><span>Gratuit</span><span>Non exclusif</span></div>
            <p className="diffTerminalFormat">Bande démo · 4 min 04 · MP3 320 kb/s</p>
          </div>

          <div className="imPlayer__progressLabels">
            <span>Progression de la transmission</span>
            <strong>{progress.toFixed(1)}%</strong>
          </div>

          <div className="imPlayer__timeRow">
            <span>{time(position, duration > 0 && position >= duration)}</span>
            <span>{duration > 0 ? time(duration, true) : '4:04'}</span>
          </div>

          <div className="imPlayer__signalControls">
            <button
              type="button"
              className={`imPlayer__signalButton ${muted ? 'is-muted' : ''}`}
              onClick={toggleMute}
              aria-pressed={muted}
            >
              {muted ? 'Signal coupé' : 'Signal actif'}
            </button>

            <input
              className="imPlayer__volume"
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={changeVolume}
              aria-label="Niveau du signal audio"
            />

            <span>{volume}%</span>
          </div>

          <div className="imPlayer__metaTitle">Mémoire active</div>
          <dl className="imPlayer__metaList">
            {values.slice(0,4).map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value == null ? '—' : fmt.format(value)}</dd></div>)}
            <div className="diffTerminalPair">{values.slice(4).map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value == null ? '—' : fmt.format(value)}</dd></div>)}</div>
          </dl>
          <a className="imPlayer__playlist" href={pdf} target="_blank" rel="noopener noreferrer">Consulter le PDF</a>
        </div>

        {/* Barre active placée dans son ouverture */}
        <div
          className="imPlayer__progress"
          style={{ '--progress': `${progress}%` } as CSSProperties}
        >
          <img
            className="imPlayer__progressBase"
            src={`${PLAYER_ASSET}/progress.png`}
            alt=""
            aria-hidden="true"
          />
          <span className="imPlayer__progressFill" aria-hidden="true">
            <img src={`${PLAYER_ASSET}/progress.png`} alt="" />
          </span>
          <input
            type="range"
            min="0"
            max="100"
            step="0.1"
            value={progress}
            onChange={changeProgress}
            aria-label="Position dans la transmission"
          />
        </div>

        {/* Couche 4 : ombres et profondeur */}
        <img
          className="imPlayer__shadows"
          src={`${PLAYER_ASSET}/player-shadows.png`}
          alt=""
          aria-hidden="true"
        />

        {/* Couche 5 : pièces mobiles et voyants */}
        <button
          type="button"
          className="imPlayer__skip imPlayer__skip--minus"
          onClick={() => seek(position - 30)}
          aria-label="Reculer de 30 secondes"
        >
          <img src={`${PLAYER_ASSET}/button-minus30.png`} alt="" aria-hidden="true" />
        </button>

        <button
          type="button"
          className="imPlayer__selector"
          onClick={toggle}
          aria-label={playing ? 'Mettre la transmission en pause' : 'Lire la transmission'}
          aria-pressed={playing}
        >
          <img
            src={`${PLAYER_ASSET}/${playing ? 'selector-play.png' : 'selector-wait.png'}`}
            alt=""
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          className="imPlayer__skip imPlayer__skip--plus"
          onClick={() => seek(position + 30)}
          aria-label="Avancer de 30 secondes"
        >
          <img src={`${PLAYER_ASSET}/button-plus30.png`} alt="" aria-hidden="true" />
        </button>

        <img
          className={`imPlayer__led imPlayer__led--wait ${playing ? 'is-inactive' : 'is-active'}`}
          src={`${LED_ASSET}/${playing ? 'status-led-red1.png' : 'status-led-red1.png'}`}
          alt=""
          aria-hidden="true"
        />

        <img
          className={`imPlayer__led imPlayer__led--play ${playing ? 'is-active' : 'is-inactive'}`}
          src={`${LED_ASSET}/${playing ? 'status-led-green1.png' : 'status-led-green1.png'}`}
          alt=""
          aria-hidden="true"
        />

      </div>
    </section>
    {error && <p role="alert">Lecture indisponible. Vous pouvez télécharger le MP3.</p>}
    <div className="diffTerminalDownloads"><a className="diffAction" href={source} download>Télécharger le MP3</a><a className="diffAction" href={pdf} download>Télécharger le PDF</a></div>
    <p className="diffMeta">Statistiques issues des archives IM.</p>
    </div>
  );
}
