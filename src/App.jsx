import React, { useState, useEffect, useMemo } from 'react';
import {
  Compass, Moon, Thermometer, Gauge, Activity, Play, Square,
  Fish, Mic, Award, Layers, Eye, Waves, ChevronRight, Plus,
  TrendingUp, Menu, X,
} from 'lucide-react';
import { C } from './lib/theme.js';
import {
  CONDITIONS, CATCHES, SESSIONS, LESSONS, NOTES, TRACKS,
} from './data/mock.js';

// ============================================================
//  PREDATOR INTELLIGENCE — Mobile-first App
// ============================================================

// ─── Atoms ───────────────────────────────────────────────────
const H1 = ({ children, sub }) => (
  <div style={{ marginBottom: 28 }}>
    <h1 style={{
      fontSize: 26, fontWeight: 500, color: C.text,
      letterSpacing: '-0.025em', margin: 0, lineHeight: 1.1,
    }}>
      {children}
    </h1>
    {sub && (
      <p style={{ fontSize: 14, color: C.textDim, marginTop: 6, fontWeight: 400 }}>
        {sub}
      </p>
    )}
  </div>
);

const SectionLabel = ({ children, style = {} }) => (
  <div style={{
    fontSize: 11, color: C.textMute, fontWeight: 500,
    letterSpacing: '0.05em', textTransform: 'uppercase',
    marginBottom: 12, ...style,
  }}>
    {children}
  </div>
);

const Card = ({ children, style = {}, onClick, hover = false, padding = 18 }) => (
  <div
    onClick={onClick}
    style={{
      background: C.surface, border: `1px solid ${C.borderSoft}`,
      borderRadius: 12, padding,
      cursor: onClick ? 'pointer' : 'default',
      transition: 'border-color 0.15s',
      ...style,
    }}
    onMouseEnter={(e) => { if (hover) e.currentTarget.style.borderColor = C.border; }}
    onMouseLeave={(e) => { if (hover) e.currentTarget.style.borderColor = C.borderSoft; }}
  >
    {children}
  </div>
);

// ─── TopBar ──────────────────────────────────────────────────
const TopBar = ({ sessionActive, sessionTime, onMenuClick, isMobile }) => {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');

  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '12px 18px', borderBottom: `1px solid ${C.borderSoft}`,
      background: C.bg, position: 'sticky', top: 0, zIndex: 50,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {isMobile && (
          <button
            onClick={onMenuClick}
            style={{
              background: 'transparent', border: 'none', padding: 4,
              cursor: 'pointer', display: 'flex', color: C.text,
            }}
            aria-label="Menü"
          >
            <Menu size={20} strokeWidth={1.75} />
          </button>
        )}
        <div style={{ width: 7, height: 7, borderRadius: '50%', background: C.accent }} />
        <span style={{ fontSize: 14, color: C.text, fontWeight: 600, letterSpacing: '-0.01em' }}>
          Predator
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        {sessionActive && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '4px 10px', background: C.surface, borderRadius: 20,
            border: `1px solid ${C.borderSoft}`,
          }}>
            <div style={{
              width: 5, height: 5, borderRadius: '50%',
              background: C.night, animation: 'pulse 1.5s infinite',
            }} />
            <span style={{ fontSize: 12, color: C.text, fontVariantNumeric: 'tabular-nums' }}>
              {sessionTime}
            </span>
          </div>
        )}
        <span style={{ fontSize: 13, color: C.textDim, fontVariantNumeric: 'tabular-nums' }}>
          {hh}:{mm}
        </span>
      </div>
    </div>
  );
};

// ─── Navigation ─────────────────────────────────────────────
const NAV_ITEMS = [
  { key: 'dashboard', icon: Gauge, label: 'Übersicht' },
  { key: 'session', icon: Activity, label: 'Session' },
  { key: 'journal', icon: Fish, label: 'Journal' },
  { key: 'patterns', icon: TrendingUp, label: 'Muster' },
  { key: 'water', icon: Waves, label: 'Wasserlesen' },
  { key: 'map', icon: Layers, label: 'Karte' },
  { key: 'notes', icon: Mic, label: 'Notizen' },
  { key: 'progress', icon: Award, label: 'Fortschritt' },
];

const Sidebar = ({ view, setView, isMobile, mobileOpen, onClose }) => {
  const content = (
    <>
      {NAV_ITEMS.map((it) => {
        const Icon = it.icon;
        const active = view === it.key;
        return (
          <div
            key={it.key}
            onClick={() => {
              setView(it.key);
              if (isMobile) onClose();
            }}
            style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 14px', cursor: 'pointer', borderRadius: 8,
              background: active ? C.surface : 'transparent',
              transition: 'background 0.12s', marginBottom: 2,
            }}
          >
            <Icon size={17} strokeWidth={1.75} color={active ? C.text : C.textDim} />
            <span style={{
              fontSize: 14, color: active ? C.text : C.textDim,
              fontWeight: active ? 500 : 400, letterSpacing: '-0.01em',
            }}>
              {it.label}
            </span>
          </div>
        );
      })}
    </>
  );

  if (isMobile) {
    return (
      <>
        {mobileOpen && (
          <div
            onClick={onClose}
            style={{
              position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
              zIndex: 90, backdropFilter: 'blur(4px)',
            }}
          />
        )}
        <div style={{
          position: 'fixed', top: 0, left: 0, bottom: 0,
          width: 260, background: C.bg,
          borderRight: `1px solid ${C.borderSoft}`,
          padding: '20px 12px',
          transform: mobileOpen ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform 0.25s ease-out',
          zIndex: 100, display: 'flex', flexDirection: 'column',
        }}>
          <div style={{
            display: 'flex', justifyContent: 'space-between',
            alignItems: 'center', padding: '0 14px 16px 14px',
          }}>
            <span style={{ fontSize: 15, color: C.text, fontWeight: 600 }}>Predator</span>
            <button
              onClick={onClose}
              style={{ background: 'transparent', border: 'none', color: C.textDim, cursor: 'pointer' }}
            >
              <X size={18} />
            </button>
          </div>
          {content}
        </div>
      </>
    );
  }

  return (
    <div style={{
      width: 220, background: C.bg,
      borderRight: `1px solid ${C.borderSoft}`,
      padding: '20px 12px',
      display: 'flex', flexDirection: 'column',
      minHeight: 'calc(100vh - 49px)',
    }}>
      {content}
      <div style={{ marginTop: 'auto', padding: '16px 12px 4px 12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%', background: C.surface2,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: `1px solid ${C.border}`,
          }}>
            <span style={{ fontSize: 12, color: C.text, fontWeight: 600 }}>VC</span>
          </div>
          <div>
            <div style={{ fontSize: 13, color: C.text, fontWeight: 500 }}>Vato</div>
            <div style={{ fontSize: 11, color: C.textDim }}>Luzern</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Dashboard Cards ─────────────────────────────────────────
const WindCard = () => (
  <Card>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
      <span style={{ fontSize: 13, color: C.textDim, fontWeight: 500 }}>Wind</span>
      <Compass size={15} color={C.textMute} strokeWidth={1.75} />
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <svg width="56" height="56" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r="28" fill="none" stroke={C.border} strokeWidth="1" />
        <circle cx="32" cy="32" r="22" fill="none" stroke={C.borderSoft} strokeWidth="0.5" />
        {['N','E','S','W'].map((c, i) => {
          const a = (i * 90 - 90) * Math.PI / 180;
          return (
            <text key={c} x={32 + Math.cos(a) * 28} y={32 + Math.sin(a) * 28 + 2}
              textAnchor="middle" style={{ fontSize: 7, fill: C.textMute }}>
              {c}
            </text>
          );
        })}
        <g transform={`rotate(${CONDITIONS.wind.angle} 32 32)`}>
          <line x1="32" y1="32" x2="32" y2="14" stroke={C.accent} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="32" cy="14" r="2" fill={C.accent} />
          <circle cx="32" cy="32" r="2" fill={C.accent} />
        </g>
      </svg>
      <div>
        <div style={{ fontSize: 24, color: C.text, fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1 }}>
          {CONDITIONS.wind.dir}
        </div>
        <div style={{ fontSize: 13, color: C.textDim, marginTop: 6, fontVariantNumeric: 'tabular-nums' }}>
          {CONDITIONS.wind.speed} km/h
        </div>
      </div>
    </div>
  </Card>
);

const StatCard = ({ label, value, unit, sub, icon: Icon }) => (
  <Card>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
      <span style={{ fontSize: 13, color: C.textDim, fontWeight: 500 }}>{label}</span>
      <Icon size={15} color={C.textMute} strokeWidth={1.75} />
    </div>
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
      <span style={{
        fontSize: 28, fontWeight: 500, color: C.text,
        letterSpacing: '-0.03em', lineHeight: 1, fontVariantNumeric: 'tabular-nums',
      }}>
        {value}
      </span>
      {unit && <span style={{ fontSize: 13, color: C.textDim }}>{unit}</span>}
    </div>
    {sub && <div style={{ fontSize: 12, color: C.textDim, marginTop: 10 }}>{sub}</div>}
  </Card>
);

const MoonCard = () => (
  <Card>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
      <span style={{ fontSize: 13, color: C.textDim, fontWeight: 500 }}>Mond</span>
      <Moon size={15} color={C.textMute} strokeWidth={1.75} />
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <div style={{ position: 'relative', width: 40, height: 40 }}>
        <div style={{ width: 40, height: 40, borderRadius: '50%', background: C.surface2 }} />
        <div style={{
          position: 'absolute', top: 0, left: 0, width: 40, height: 40,
          borderRadius: '50%', background: C.text,
          clipPath: 'inset(0 0 0 22%)', opacity: 0.9,
        }} />
      </div>
      <div>
        <div style={{ fontSize: 22, color: C.text, fontWeight: 500, letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums', lineHeight: 1 }}>
          {CONDITIONS.moon.illum} %
        </div>
        <div style={{ fontSize: 12.5, color: C.textDim, marginTop: 5 }}>{CONDITIONS.moon.phase}</div>
      </div>
    </div>
  </Card>
);

const Advisory = () => (
  <Card padding={0}>
    <div style={{ padding: '16px 18px 0 18px' }}>
      <SectionLabel style={{ marginBottom: 14 }}>Bedingungen heute</SectionLabel>
    </div>
    <div style={{ padding: '0 18px 16px 18px', display: 'flex', gap: 24, alignItems: 'flex-end' }}>
      <div>
        <div style={{ fontSize: 12, color: C.textDim, marginBottom: 6 }}>Session-Score</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <span style={{ fontSize: 34, color: C.accent, fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>
            8.4
          </span>
          <span style={{ fontSize: 14, color: C.textDim }}>/ 10</span>
        </div>
      </div>
      <div style={{ width: 1, height: 32, background: C.borderSoft }} />
      <div>
        <div style={{ fontSize: 12, color: C.textDim, marginBottom: 6 }}>Bestes Zeitfenster</div>
        <div style={{ fontSize: 17, color: C.text, fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>
          22:40 – 04:20
        </div>
      </div>
    </div>
    <div style={{ borderTop: `1px solid ${C.borderSoft}`, padding: '16px 18px' }}>
      <SectionLabel style={{ marginBottom: 12 }}>Übereinstimmung mit letzten 30 Tagen</SectionLabel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
        {[
          { f: 'WSW Wind 12–18 km/h', m: 94 },
          { f: 'Druck fallend 1010–1016 hPa', m: 87 },
          { f: 'Mond 70–85 %', m: 81 },
          { f: 'Wassertemperatur 10–13 °C', m: 76 },
        ].map((r, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 13, color: C.text, flex: 1 }}>{r.f}</span>
            <div style={{ width: 80, height: 3, background: C.surface2, borderRadius: 2, overflow: 'hidden' }}>
              <div style={{ width: `${r.m}%`, height: '100%', background: C.accent }} />
            </div>
            <span style={{ fontSize: 12, color: C.textDim, width: 36, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
              {r.m} %
            </span>
          </div>
        ))}
      </div>
    </div>
  </Card>
);

// ─── Dashboard ───────────────────────────────────────────────
const Dashboard = ({ startSession, sessionActive, isMobile }) => (
  <div style={{ padding: isMobile ? 18 : 28, maxWidth: 1200 }}>
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: isMobile ? 'stretch' : 'flex-end',
      flexDirection: isMobile ? 'column' : 'row',
      gap: 16,
      marginBottom: 28,
    }}>
      <div>
        <h1 style={{
          fontSize: isMobile ? 24 : 28, fontWeight: 500, color: C.text,
          letterSpacing: '-0.03em', margin: 0, lineHeight: 1.1,
        }}>
          Mittwoch, 27. Mai
        </h1>
        <p style={{ fontSize: 14, color: C.textDim, marginTop: 6 }}>
          Vierwaldstättersee · Sonnenuntergang 21:18
        </p>
      </div>
      <button
        onClick={startSession}
        disabled={sessionActive}
        style={{
          background: sessionActive ? C.surface : C.text,
          color: sessionActive ? C.textDim : C.bg,
          border: 'none', padding: '12px 18px',
          fontSize: 14, fontWeight: 500, letterSpacing: '-0.01em',
          cursor: sessionActive ? 'not-allowed' : 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          borderRadius: 8, minHeight: 44,
        }}
      >
        <Play size={13} fill={sessionActive ? C.textDim : C.bg} />
        {sessionActive ? 'Session läuft' : 'Session starten'}
      </button>
    </div>

    <div style={{
      display: 'grid',
      gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
      gap: 10, marginBottom: 24,
    }}>
      <WindCard />
      <StatCard label="Luftdruck" value={CONDITIONS.pressure.value} unit="hPa"
        sub={`Fallend · ${CONDITIONS.pressure.delta}/6h`} icon={Gauge} />
      <MoonCard />
      <StatCard label="Wasser" value={CONDITIONS.temp.water} unit="°C"
        sub={`Luft ${CONDITIONS.temp.air} °C`} icon={Thermometer} />
    </div>

    <div style={{
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1.5fr 1fr',
      gap: 10, marginBottom: 24,
    }}>
      <Advisory />
      <Card padding={0}>
        <div style={{ padding: '16px 18px 12px 18px', borderBottom: `1px solid ${C.borderSoft}` }}>
          <SectionLabel style={{ marginBottom: 0 }}>Statistik</SectionLabel>
        </div>
        <div style={{ padding: '4px 18px 12px 18px' }}>
          {[
            { l: 'Sessions dieses Jahr', v: '47' },
            { l: 'Kontakte pro Session', v: '2.3' },
            { l: 'Landungsquote', v: '68 %' },
            { l: 'Nachtsessions', v: '31' },
            { l: 'Persönlicher Bestfang', v: 'Hecht 92 cm' },
          ].map((r, i, arr) => (
            <div key={i} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '11px 0',
              borderBottom: i < arr.length - 1 ? `1px solid ${C.borderSoft}` : 'none',
            }}>
              <span style={{ fontSize: 13, color: C.textDim }}>{r.l}</span>
              <span style={{ fontSize: 14, color: C.text, fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>
                {r.v}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </div>

    <SectionLabel>Letzte Sessions</SectionLabel>
    <Card padding={0}>
      {SESSIONS.map((s, i) => (
        <div key={s.id} style={{
          display: isMobile ? 'block' : 'grid',
          gridTemplateColumns: '80px 1fr 120px 80px 1fr',
          padding: '14px 18px',
          borderBottom: i < SESSIONS.length - 1 ? `1px solid ${C.borderSoft}` : 'none',
          alignItems: 'center', gap: 14,
        }}>
          {isMobile ? (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 14, color: C.text, fontWeight: 500 }}>{s.water}</span>
                <span style={{ fontSize: 13, color: C.accent, fontWeight: 500 }}>{s.contacts} Kontakte</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 12, color: C.textDim, fontVariantNumeric: 'tabular-nums' }}>
                  {s.date} · {s.start}–{s.end}
                </span>
                <span style={{ fontSize: 12, color: C.textDim }}>{s.focus}</span>
              </div>
            </>
          ) : (
            <>
              <span style={{ fontSize: 13, color: C.textDim, fontVariantNumeric: 'tabular-nums' }}>{s.date}</span>
              <span style={{ fontSize: 14, color: C.text }}>{s.water}</span>
              <span style={{ fontSize: 13, color: C.textDim, fontVariantNumeric: 'tabular-nums' }}>{s.start} – {s.end}</span>
              <span style={{ fontSize: 13, color: C.accent, fontWeight: 500 }}>{s.contacts} Kontakte</span>
              <span style={{ fontSize: 13, color: C.textDim }}>{s.focus}</span>
            </>
          )}
        </div>
      ))}
    </Card>
  </div>
);

// ─── Session ─────────────────────────────────────────────────
const Session = ({ sessionActive, startSession, stopSession, sessionTime, nightMode, setNightMode, sessionStart, isMobile }) => {
  const [spots, setSpots] = useState([
    { id: 1, time: '21:14', name: 'Steinpackung Nord', contacts: 2 },
    { id: 2, time: '23:38', name: 'Hafenkante Ost', contacts: 0 },
  ]);
  const [newSpot, setNewSpot] = useState('');

  const nbg = '#0a0606', nsurf = '#100808', nbor = '#2a1818', ntxt = '#d4574a', ndim = '#8a3a3a';
  const bg = nightMode ? nbg : 'transparent';
  const surf = nightMode ? nsurf : C.surface;
  const bor = nightMode ? nbor : C.borderSoft;
  const txt = nightMode ? ntxt : C.text;
  const dim = nightMode ? ndim : C.textDim;
  const acc = nightMode ? ntxt : C.accent;

  return (
    <div style={{ padding: isMobile ? 18 : 28, background: bg, minHeight: 'calc(100vh - 49px)', maxWidth: 1200 }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: isMobile ? 'stretch' : 'flex-end',
        flexDirection: isMobile ? 'column' : 'row',
        gap: 16, marginBottom: 28,
      }}>
        <div>
          <h1 style={{ fontSize: isMobile ? 24 : 28, fontWeight: 500, color: txt, letterSpacing: '-0.03em', margin: 0 }}>
            {sessionActive ? 'Session läuft' : 'Bereit'}
          </h1>
          <p style={{ fontSize: 14, color: dim, marginTop: 6 }}>
            {sessionActive ? 'Aufzeichnung aktiv' : 'Starte eine Session, wenn du am Wasser bist'}
          </p>
        </div>
        <button
          onClick={() => setNightMode(!nightMode)}
          style={{
            background: 'transparent', color: dim,
            border: `1px solid ${bor}`, padding: '10px 14px',
            fontSize: 13, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            borderRadius: 8, minHeight: 44,
          }}
        >
          <Eye size={13} strokeWidth={1.75} />
          {nightMode ? 'Nachtmodus an' : 'Nachtmodus aus'}
        </button>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1.2fr 1fr',
        gap: 10,
      }}>
        <div style={{
          background: surf, border: `1px solid ${bor}`,
          borderRadius: 12, padding: isMobile ? 24 : 28,
        }}>
          <div style={{ fontSize: 12, color: dim, marginBottom: 12 }}>Sessiondauer</div>
          <div style={{
            fontSize: isMobile ? 48 : 56, fontWeight: 500,
            color: sessionActive ? acc : dim,
            letterSpacing: '-0.04em', lineHeight: 1,
            fontVariantNumeric: 'tabular-nums',
          }}>
            {sessionTime}
          </div>
          <div style={{ fontSize: 13, color: dim, marginTop: 10 }}>
            {sessionActive ? `Gestartet ${sessionStart}` : 'Noch nicht gestartet'}
          </div>
          <div style={{ marginTop: 24, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {!sessionActive ? (
              <button onClick={startSession} style={{
                background: acc, color: nightMode ? nbg : C.bg, border: 'none',
                padding: '12px 22px', fontSize: 14, fontWeight: 500,
                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
                borderRadius: 8, minHeight: 44,
              }}>
                <Play size={13} fill={nightMode ? nbg : C.bg} /> Starten
              </button>
            ) : (
              <button onClick={stopSession} style={{
                background: nightMode ? '#5c1a1a' : '#8a3a3a', color: C.text,
                border: 'none', padding: '12px 22px', fontSize: 14, fontWeight: 500,
                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
                borderRadius: 8, minHeight: 44,
              }}>
                <Square size={11} fill={C.text} /> Beenden
              </button>
            )}
            <button style={{
              background: 'transparent', color: txt,
              border: `1px solid ${bor}`, padding: '12px 18px',
              fontSize: 14, cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 8,
              borderRadius: 8, minHeight: 44,
            }}>
              <Plus size={13} /> Kontakt
            </button>
          </div>
        </div>

        <div style={{ background: surf, border: `1px solid ${bor}`, borderRadius: 12, padding: 22 }}>
          <div style={{
            fontSize: 11, color: dim, fontWeight: 500,
            letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: 14,
          }}>
            Bedingungen
          </div>
          {[
            { l: 'Wind', v: 'WSW · 14 km/h' },
            { l: 'Druck', v: '1014 hPa, fallend' },
            { l: 'Mond', v: '78 % zunehmend' },
            { l: 'Wasser', v: '11.4 °C' },
            { l: 'Luft', v: '8 °C' },
            { l: 'Licht', v: 'Bürgerliche Dämmerung' },
          ].map((r, i, arr) => (
            <div key={i} style={{
              display: 'flex', justifyContent: 'space-between', padding: '9px 0',
              borderBottom: i < arr.length - 1 ? `1px solid ${bor}` : 'none',
            }}>
              <span style={{ fontSize: 13, color: dim }}>{r.l}</span>
              <span style={{ fontSize: 13.5, color: txt, fontWeight: 500 }}>{r.v}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 24 }}>
        <div style={{
          fontSize: 11, color: nightMode ? ndim : C.textMute,
          fontWeight: 500, letterSpacing: '0.05em',
          textTransform: 'uppercase', marginBottom: 12,
        }}>
          Spots
        </div>
        <div style={{ background: surf, border: `1px solid ${bor}`, borderRadius: 12, overflow: 'hidden' }}>
          {spots.map((s, i) => (
            <div key={s.id} style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '60px 1fr 80px' : '60px 80px 1fr 100px',
              padding: '14px 18px',
              borderBottom: `1px solid ${bor}`, alignItems: 'center', gap: 8,
            }}>
              <span style={{ fontSize: 12, color: dim }}>Spot {i + 1}</span>
              {!isMobile && <span style={{ fontSize: 13, color: dim, fontVariantNumeric: 'tabular-nums' }}>{s.time}</span>}
              <span style={{ fontSize: 14, color: txt }}>{s.name}</span>
              <span style={{
                fontSize: 12, color: s.contacts > 0 ? acc : dim,
                textAlign: 'right', fontWeight: 500,
              }}>
                {s.contacts} {s.contacts === 1 ? 'Kontakt' : 'Kontakte'}
              </span>
            </div>
          ))}
          <div style={{ padding: '14px 18px', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <input
              value={newSpot}
              onChange={(e) => setNewSpot(e.target.value)}
              placeholder="Neuer Spot"
              style={{
                flex: 1, minWidth: 140, background: 'transparent',
                border: `1px solid ${bor}`, color: txt, padding: '10px 12px',
                fontSize: 14, outline: 'none', borderRadius: 8, minHeight: 44,
              }}
            />
            <button
              onClick={() => {
                if (newSpot.trim()) {
                  const now = new Date();
                  const t = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
                  setSpots([...spots, { id: Date.now(), time: t, name: newSpot.trim(), contacts: 0 }]);
                  setNewSpot('');
                }
              }}
              style={{
                background: 'transparent', color: acc,
                border: `1px solid ${acc}`, padding: '10px 16px',
                fontSize: 13, fontWeight: 500, cursor: 'pointer',
                borderRadius: 8, minHeight: 44,
              }}
            >
              Hinzufügen
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Journal ──────────────────────────────────────────────────
const Journal = ({ isMobile }) => {
  const [filter, setFilter] = useState('Alle');
  const [selected, setSelected] = useState(null);
  const filtered = filter === 'Alle' ? CATCHES : CATCHES.filter((c) => c.species === filter);

  return (
    <div style={{ padding: isMobile ? 18 : 28, maxWidth: 1200 }}>
      <H1 sub={`${CATCHES.length} dokumentierte Kontakte`}>Journal</H1>

      <div style={{ display: 'flex', gap: 6, marginBottom: 18, flexWrap: 'wrap' }}>
        {['Alle', 'Zander', 'Hecht', 'Seeforelle'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              background: filter === f ? C.surface2 : 'transparent',
              color: filter === f ? C.text : C.textDim,
              border: `1px solid ${filter === f ? C.border : C.borderSoft}`,
              padding: '8px 14px', fontSize: 13, fontWeight: 500,
              cursor: 'pointer', borderRadius: 20,
            }}
          >
            {f}
          </button>
        ))}
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: selected && !isMobile ? '1fr 340px' : '1fr',
        gap: 10,
      }}>
        <Card padding={0}>
          {filtered.map((c, i) => (
            <div
              key={c.id}
              onClick={() => setSelected(c)}
              style={{
                display: 'grid',
                gridTemplateColumns: isMobile ? '1fr 60px' : '100px 70px 70px 1fr 1fr 60px',
                padding: '14px 18px',
                borderBottom: i < filtered.length - 1 ? `1px solid ${C.borderSoft}` : 'none',
                alignItems: 'center', gap: 12, cursor: 'pointer',
                background: selected?.id === c.id ? C.surface2 : 'transparent',
              }}
            >
              {isMobile ? (
                <>
                  <div>
                    <div style={{ fontSize: 14, color: C.text, fontWeight: 500, marginBottom: 3 }}>
                      {c.species} <span style={{ color: C.accent }}>{c.size} cm</span>
                    </div>
                    <div style={{ fontSize: 12, color: C.textDim }}>{c.lure} · {c.tech}</div>
                  </div>
                  <span style={{ fontSize: 12, color: C.textDim, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
                    {c.time}
                  </span>
                </>
              ) : (
                <>
                  <span style={{ fontSize: 14, color: C.text, fontWeight: 500 }}>{c.species}</span>
                  <span style={{ fontSize: 16, color: C.accent, fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>
                    {c.size}<span style={{ fontSize: 12, color: C.textDim }}> cm</span>
                  </span>
                  <span style={{ fontSize: 13, color: C.textDim, fontVariantNumeric: 'tabular-nums' }}>{c.time}</span>
                  <span style={{ fontSize: 13, color: C.textDim }}>{c.lure}</span>
                  <span style={{ fontSize: 13, color: C.textDim }}>{c.tech}</span>
                  <span style={{ fontSize: 13, color: C.text, fontVariantNumeric: 'tabular-nums', textAlign: 'right' }}>
                    {c.depth} m
                  </span>
                </>
              )}
            </div>
          ))}
        </Card>

        {selected && (
          <Card padding={0} style={isMobile ? { position: 'fixed', inset: 0, zIndex: 90, borderRadius: 0, overflowY: 'auto' } : {}}>
            <div style={{ padding: '16px 20px', borderBottom: `1px solid ${C.borderSoft}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13, color: C.textDim, fontWeight: 500 }}>Detail</span>
              <button onClick={() => setSelected(null)} style={{ background: 'transparent', border: 'none', color: C.textDim, cursor: 'pointer', fontSize: 22, padding: 0, minHeight: 44, minWidth: 44 }}>×</button>
            </div>
            <div style={{ padding: 20 }}>
              <div style={{ fontSize: 22, color: C.text, fontWeight: 500, letterSpacing: '-0.02em' }}>
                {selected.species} <span style={{ color: C.accent }}>{selected.size} cm</span>
              </div>
              <div style={{ fontSize: 13, color: C.textDim, marginTop: 4 }}>
                {selected.water} · {selected.time}
              </div>
              <div style={{ marginTop: 20 }}>
                {[
                  ['Köder', selected.lure],
                  ['Farbe', selected.color],
                  ['Technik', selected.tech],
                  ['Tiefe', `${selected.depth} m`],
                  ['Struktur', selected.structure],
                  ['Wind', selected.wind],
                  ['Druck', `${selected.pressure} hPa`],
                  ['Mond', `${selected.moon} %`],
                  ['Licht', selected.light],
                ].map(([l, v], i, arr) => (
                  <div key={i} style={{
                    display: 'flex', justifyContent: 'space-between', padding: '11px 0',
                    borderBottom: i < arr.length - 1 ? `1px solid ${C.borderSoft}` : 'none',
                  }}>
                    <span style={{ fontSize: 13, color: C.textDim }}>{l}</span>
                    <span style={{ fontSize: 13.5, color: C.text, fontWeight: 500 }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

// ─── Patterns ─────────────────────────────────────────────────
const Patterns = ({ isMobile }) => {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const hourActivity = { 22: 4, 23: 6, 0: 3, 1: 4, 2: 2, 3: 1, 4: 3, 5: 5, 6: 4, 7: 2 };
  const max = 6;

  return (
    <div style={{ padding: isMobile ? 18 : 28, maxWidth: 1200 }}>
      <H1 sub="47 Sessions · 108 Kontakte · letzte 12 Monate">Muster</H1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
        gap: 10, marginBottom: 24,
      }}>
        {[
          { l: 'Beste Windrichtung', v: 'SW – W', s: '64 %' },
          { l: 'Beste Stunde', v: '23:00', s: '6 Kontakte' },
          { l: 'Bester Köder', v: 'Keitech 4.8"', s: '21 % Quote' },
          { l: 'Druckbereich', v: '1010–1016', s: 'fallend' },
        ].map((k, i) => (
          <Card key={i}>
            <div style={{ fontSize: 13, color: C.textDim, marginBottom: 8 }}>{k.l}</div>
            <div style={{ fontSize: 18, color: C.text, fontWeight: 500, letterSpacing: '-0.02em' }}>{k.v}</div>
            <div style={{ fontSize: 12, color: C.textDim, marginTop: 6 }}>{k.s}</div>
          </Card>
        ))}
      </div>

      <Card padding={0} style={{ marginBottom: 10 }}>
        <div style={{ padding: '16px 22px 12px 22px', borderBottom: `1px solid ${C.borderSoft}` }}>
          <div style={{ fontSize: 14, color: C.text, fontWeight: 500 }}>Aktivität über den Tag</div>
        </div>
        <div style={{ padding: '20px 22px' }}>
          <div style={{ display: 'flex', gap: 3, alignItems: 'flex-end', height: 120 }}>
            {hours.map((h) => {
              const v = hourActivity[h] || 0;
              const pct = (v / max) * 100;
              const isPrime = v >= 4;
              return (
                <div key={h} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <div style={{
                    width: '100%', height: Math.max(pct, 2) + '%',
                    background: isPrime ? C.accent : (v > 0 ? C.accentSoft : C.surface2),
                    borderRadius: 3,
                  }} />
                  <span style={{
                    fontSize: 10, color: h % 3 === 0 ? C.textDim : C.textMute,
                    fontVariantNumeric: 'tabular-nums',
                  }}>
                    {String(h).padStart(2, '0')}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </Card>

      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
        gap: 10,
      }}>
        <Card padding={0}>
          <div style={{ padding: '16px 22px 12px 22px', borderBottom: `1px solid ${C.borderSoft}` }}>
            <div style={{ fontSize: 14, color: C.text, fontWeight: 500 }}>Strukturen</div>
          </div>
          <div style={{ padding: '18px 22px' }}>
            {[
              { s: 'Steinpackung', c: 18 },
              { s: 'Kantenübergang', c: 11 },
              { s: 'Hafenkante', c: 9 },
              { s: 'Schilfkante', c: 7 },
              { s: 'Tiefkante', c: 5 },
            ].map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0' }}>
                <span style={{ fontSize: 13, color: C.text, flex: 1 }}>{s.s}</span>
                <div style={{ width: 80, height: 6, background: C.surface2, borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ width: `${(s.c / 18) * 100}%`, height: '100%', background: C.accent }} />
                </div>
                <span style={{ fontSize: 12, color: C.textDim, width: 22, textAlign: 'right' }}>{s.c}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card padding={0}>
          <div style={{ padding: '16px 22px 12px 22px', borderBottom: `1px solid ${C.borderSoft}` }}>
            <div style={{ fontSize: 14, color: C.text, fontWeight: 500 }}>Beste Köder</div>
          </div>
          <div style={{ padding: '18px 22px' }}>
            {[
              { n: 'Keitech Easy Shiner 4.8"', c: 23 },
              { n: 'Westin Shadteez 9cm', c: 14 },
              { n: 'Fox Rage Slick Shad 11cm', c: 11 },
              { n: 'Savage Gear 4Play 19cm', c: 8 },
              { n: 'Spöket 18g', c: 6 },
            ].map((l, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0' }}>
                <span style={{ fontSize: 13, color: C.text, flex: 1 }}>{l.n}</span>
                <div style={{ width: 60, height: 6, background: C.surface2, borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ width: `${(l.c / 23) * 100}%`, height: '100%', background: C.accent }} />
                </div>
                <span style={{ fontSize: 12, color: C.textDim, width: 22, textAlign: 'right' }}>{l.c}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

// ─── Water Reading ──────────────────────────────────────────
const WaterReading = ({ isMobile }) => {
  const [cat, setCat] = useState('Alle');
  const cats = ['Alle', 'Wind', 'Struktur', 'Nacht', 'Strömung', 'Verhalten', 'Mobilität'];
  const filtered = cat === 'Alle' ? LESSONS : LESSONS.filter(l => l.cat === cat);

  return (
    <div style={{ padding: isMobile ? 18 : 28, maxWidth: 1200 }}>
      <H1 sub="Lernbereich für systematisches Wasserlesen">Wasserlesen</H1>

      <Card padding={0} style={{ marginBottom: 22, overflow: 'hidden' }}>
        <div style={{
          padding: isMobile ? 22 : 28,
          background: `linear-gradient(135deg, ${C.surface} 0%, ${C.surface2} 100%)`,
        }}>
          <div style={{
            fontSize: 11, color: C.accent, fontWeight: 500,
            letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 14,
          }}>
            Empfohlen heute
          </div>
          <div style={{ fontSize: 22, color: C.text, fontWeight: 500, letterSpacing: '-0.02em', marginBottom: 12 }}>
            Wind als Köderachse lesen
          </div>
          <div style={{ fontSize: 14, color: C.textDim, lineHeight: 1.6, maxWidth: 600 }}>
            Wind treibt Bait fish gegen Strukturen. Die windzugewandte Seite einer Steinpackung,
            Mole oder Schilfkante wird zur Stossfront. Lies Wind nicht als Hindernis — lies ihn
            als Pfeil, der dir zeigt, wo gejagt wird.
          </div>
          <button style={{
            background: C.text, color: C.bg, border: 'none',
            padding: '10px 18px', fontSize: 14, fontWeight: 500,
            cursor: 'pointer', borderRadius: 8, marginTop: 20, minHeight: 44,
          }}>
            Lektion öffnen
          </button>
        </div>
      </Card>

      <div style={{ display: 'flex', gap: 6, marginBottom: 16, flexWrap: 'wrap', overflowX: isMobile ? 'auto' : 'visible' }}>
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            style={{
              background: cat === c ? C.surface2 : 'transparent',
              color: cat === c ? C.text : C.textDim,
              border: `1px solid ${cat === c ? C.border : C.borderSoft}`,
              padding: '7px 14px', fontSize: 13, fontWeight: 500,
              cursor: 'pointer', borderRadius: 20, whiteSpace: 'nowrap',
            }}
          >
            {c}
          </button>
        ))}
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
        gap: 10,
      }}>
        {filtered.map((l) => (
          <Card key={l.id} hover style={{ cursor: 'pointer' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
              <span style={{
                fontSize: 11.5, color: C.accent, fontWeight: 500,
                letterSpacing: '0.02em', textTransform: 'uppercase',
              }}>
                {l.cat}
              </span>
              {l.done && (
                <div style={{
                  width: 16, height: 16, borderRadius: '50%', background: C.accent,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <span style={{ color: C.bg, fontSize: 10, fontWeight: 700 }}>✓</span>
                </div>
              )}
            </div>
            <div style={{
              fontSize: 15.5, color: C.text, fontWeight: 500,
              letterSpacing: '-0.01em', lineHeight: 1.35, marginBottom: 14,
            }}>
              {l.title}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 12.5, color: C.textDim }}>{l.read} Lesezeit</span>
              <ChevronRight size={15} color={C.textDim} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ─── Map ─────────────────────────────────────────────────────
const MapView = ({ isMobile }) => {
  const [layers, setLayers] = useState({ depth: true, wind: true, spots: true, structure: true });
  return (
    <div style={{ padding: isMobile ? 18 : 28, maxWidth: 1200 }}>
      <H1 sub="Strukturen und persönliche Marker (Tiefenkarten folgen)">Karte</H1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1fr 240px',
        gap: 10,
      }}>
        <div style={{
          background: '#10120f', border: `1px solid ${C.borderSoft}`,
          borderRadius: 12, height: isMobile ? 380 : 520,
          position: 'relative', overflow: 'hidden',
        }}>
          <svg width="100%" height="100%" viewBox="0 0 800 580" preserveAspectRatio="xMidYMid meet">
            <defs>
              <pattern id="grid2" width="48" height="48" patternUnits="userSpaceOnUse">
                <path d="M 48 0 L 0 0 0 48" fill="none" stroke={C.borderSoft} strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="800" height="580" fill="url(#grid2)" />
            <path
              d="M 50 380 Q 120 320 200 340 T 360 280 Q 460 240 560 280 T 740 360 Q 760 420 720 480 Q 600 540 480 520 Q 320 500 220 540 Q 120 560 50 500 Z"
              fill="#0c0e0c" stroke={C.border} strokeWidth="1.5"
            />
            {layers.depth && [
              'M 100 420 Q 200 380 320 390 T 560 380 Q 680 400 720 450',
              'M 130 440 Q 220 410 330 420 T 560 410 Q 660 430 700 460',
              'M 170 460 Q 250 440 340 450 T 560 440 Q 640 460 680 470',
            ].map((d, i) => (
              <path key={i} d={d} stroke={C.accentSoft} strokeWidth="0.8" fill="none" opacity={0.5 - i * 0.1} />
            ))}
            {layers.spots && [
              { x: 270, y: 360, label: 'Steinpackung Nord', n: 4 },
              { x: 460, y: 290, label: 'Hafenmole', n: 2 },
              { x: 615, y: 350, label: 'Schilfkante Ost', n: 3 },
            ].map((m, i) => (
              <g key={i}>
                <circle cx={m.x} cy={m.y} r="11" fill={C.accent} opacity="0.15" />
                <circle cx={m.x} cy={m.y} r="5" fill={C.accent} stroke={C.bg} strokeWidth="1.5" />
                <text x={m.x + 13} y={m.y - 5} fontSize="11" fill={C.text} fontWeight="500">{m.label}</text>
                <text x={m.x + 13} y={m.y + 8} fontSize="10" fill={C.textDim}>{m.n} Kontakte</text>
              </g>
            ))}
          </svg>
        </div>

        <Card padding={0}>
          <div style={{ padding: '14px 16px', borderBottom: `1px solid ${C.borderSoft}` }}>
            <div style={{ fontSize: 13, color: C.text, fontWeight: 500 }}>Ebenen</div>
          </div>
          {[
            { k: 'depth', l: 'Tiefenlinien' },
            { k: 'wind', l: 'Wind' },
            { k: 'structure', l: 'Strukturen' },
            { k: 'spots', l: 'Meine Marker' },
          ].map((row, i, arr) => (
            <div key={row.k} style={{
              display: 'flex', alignItems: 'center',
              padding: '12px 16px', cursor: 'pointer',
              borderBottom: i < arr.length - 1 ? `1px solid ${C.borderSoft}` : 'none',
            }} onClick={() => setLayers({ ...layers, [row.k]: !layers[row.k] })}>
              <div style={{
                width: 34, height: 20, background: layers[row.k] ? C.accent : C.surface2,
                borderRadius: 12, position: 'relative', marginRight: 12,
                transition: 'background 0.15s',
              }}>
                <div style={{
                  width: 16, height: 16, background: C.text, borderRadius: '50%',
                  position: 'absolute', top: 2, left: layers[row.k] ? 16 : 2,
                  transition: 'left 0.15s',
                }} />
              </div>
              <span style={{ fontSize: 13.5, color: C.text }}>{row.l}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};

// ─── Notes ───────────────────────────────────────────────────
const Notes = ({ isMobile }) => {
  const [notes, setNotes] = useState(NOTES);
  const [input, setInput] = useState('');

  const addNote = () => {
    if (!input.trim()) return;
    const now = new Date();
    const date = `${now.getDate()}. ${['Jan','Feb','März','Apr','Mai','Juni','Juli','Aug','Sep','Okt','Nov','Dez'][now.getMonth()]} · ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setNotes([{ id: Date.now(), date, water: 'Aktuelle Session', text: input.trim() }, ...notes]);
    setInput('');
  };

  return (
    <div style={{ padding: isMobile ? 18 : 28, maxWidth: 900 }}>
      <H1 sub="Beobachtungen, Hypothesen, Patterns">Notizen</H1>

      <Card padding={16} style={{ marginBottom: 18 }}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Was ist dir aufgefallen?"
          rows={3}
          style={{
            width: '100%', background: 'transparent',
            border: `1px solid ${C.borderSoft}`, color: C.text,
            padding: '12px 14px', fontSize: 14, lineHeight: 1.55,
            resize: 'vertical', outline: 'none', borderRadius: 8,
          }}
        />
        <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
          <button
            onClick={addNote}
            style={{
              background: C.text, color: C.bg, border: 'none',
              padding: '11px 18px', fontSize: 13.5, fontWeight: 500,
              cursor: 'pointer', borderRadius: 8, minHeight: 44, flex: 1,
            }}
          >
            Speichern
          </button>
          <button style={{
            background: 'transparent', color: C.text,
            border: `1px solid ${C.borderSoft}`,
            padding: '11px 18px', fontSize: 13.5, cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 6,
            justifyContent: 'center', borderRadius: 8, minHeight: 44,
          }}>
            <Mic size={13} strokeWidth={1.75} /> Sprache
          </button>
        </div>
      </Card>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {notes.map((n) => (
          <Card key={n.id} padding={18}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontSize: 12, color: C.textDim }}>{n.date}</span>
              <span style={{ fontSize: 12, color: C.textDim }}>{n.water}</span>
            </div>
            <div style={{ fontSize: 14, color: C.text, lineHeight: 1.6 }}>
              {n.text}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ─── Progress ────────────────────────────────────────────────
const Progress = ({ isMobile }) => (
  <div style={{ padding: isMobile ? 18 : 28, maxWidth: 1200 }}>
    <H1 sub="Dokumentierte Erfahrung über die Zeit">Fortschritt</H1>

    <Card padding={24} style={{ marginBottom: 24 }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexDirection: isMobile ? 'column-reverse' : 'row', gap: 20,
      }}>
        <div>
          <div style={{ fontSize: 13, color: C.textDim, marginBottom: 12 }}>Aktuelles Niveau</div>
          <div style={{ fontSize: 28, color: C.text, fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1 }}>
            Fortgeschritten
          </div>
          <div style={{ fontSize: 14, color: C.textDim, marginTop: 10, maxWidth: 420, lineHeight: 1.5 }}>
            Noch 28 Kompetenzen bis zum nächsten Niveau.
          </div>
        </div>
        <svg width="90" height="90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="42" fill="none" stroke={C.borderSoft} strokeWidth="3" />
          <circle cx="50" cy="50" r="42" fill="none" stroke={C.accent} strokeWidth="3"
            strokeDasharray={`${(52 / 80) * 264} 264`} transform="rotate(-90 50 50)" strokeLinecap="round" />
          <text x="50" y="52" textAnchor="middle" fontSize="19" fill={C.text} fontWeight="500">65%</text>
          <text x="50" y="66" textAnchor="middle" fontSize="10" fill={C.textDim}>52 / 80</text>
        </svg>
      </div>
    </Card>

    <SectionLabel>Kompetenzbereiche</SectionLabel>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24 }}>
      {TRACKS.map((t) => (
        <Card key={t.id} hover style={{ cursor: 'pointer' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr 60px' : '1fr 100px 1fr 60px',
            alignItems: 'center', gap: 14,
          }}>
            <div>
              <div style={{ fontSize: 14.5, color: C.text, fontWeight: 500 }}>{t.name}</div>
              {isMobile && (
                <div style={{ height: 3, background: C.surface2, borderRadius: 2, overflow: 'hidden', marginTop: 8 }}>
                  <div style={{ width: `${t.progress}%`, height: '100%', background: C.accent }} />
                </div>
              )}
              {isMobile && <div style={{ fontSize: 12, color: C.textDim, marginTop: 6 }}>{t.lessons}</div>}
            </div>
            {!isMobile && <div style={{ fontSize: 12.5, color: C.textDim }}>{t.lessons}</div>}
            {!isMobile && (
              <div style={{ height: 4, background: C.surface2, borderRadius: 2, overflow: 'hidden' }}>
                <div style={{ width: `${t.progress}%`, height: '100%', background: C.accent }} />
              </div>
            )}
            <div style={{ fontSize: 13, color: C.text, fontWeight: 500, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
              {t.progress} %
            </div>
          </div>
        </Card>
      ))}
    </div>
  </div>
);

// ─── ROOT ────────────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState('dashboard');
  const [sessionActive, setSessionActive] = useState(false);
  const [sessionStart, setSessionStart] = useState(null);
  const [sessionElapsed, setSessionElapsed] = useState(0);
  const [nightMode, setNightMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    let i;
    if (sessionActive) i = setInterval(() => setSessionElapsed((e) => e + 1), 1000);
    return () => clearInterval(i);
  }, [sessionActive]);

  const sessionTime = useMemo(() => {
    const h = Math.floor(sessionElapsed / 3600);
    const m = Math.floor((sessionElapsed % 3600) / 60);
    const s = sessionElapsed % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }, [sessionElapsed]);

  const startSession = () => {
    if (sessionActive) return;
    const now = new Date();
    setSessionStart(`${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`);
    setSessionElapsed(0);
    setSessionActive(true);
    setView('session');
  };
  const stopSession = () => setSessionActive(false);

  const sharedProps = { isMobile };

  return (
    <div style={{ background: C.bg, minHeight: '100vh', color: C.text }}>
      <TopBar
        sessionActive={sessionActive}
        sessionTime={sessionTime}
        onMenuClick={() => setMobileMenuOpen(true)}
        isMobile={isMobile}
      />

      <div style={{ display: 'flex' }}>
        <Sidebar
          view={view}
          setView={setView}
          isMobile={isMobile}
          mobileOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
        />
        <div style={{ flex: 1, minWidth: 0 }}>
          {view === 'dashboard' && <Dashboard startSession={startSession} sessionActive={sessionActive} {...sharedProps} />}
          {view === 'session' && <Session
            sessionActive={sessionActive}
            startSession={startSession}
            stopSession={stopSession}
            sessionTime={sessionTime}
            nightMode={nightMode}
            setNightMode={setNightMode}
            sessionStart={sessionStart}
            {...sharedProps}
          />}
          {view === 'journal' && <Journal {...sharedProps} />}
          {view === 'patterns' && <Patterns {...sharedProps} />}
          {view === 'water' && <WaterReading {...sharedProps} />}
          {view === 'map' && <MapView {...sharedProps} />}
          {view === 'notes' && <Notes {...sharedProps} />}
          {view === 'progress' && <Progress {...sharedProps} />}
        </div>
      </div>
    </div>
  );
}
