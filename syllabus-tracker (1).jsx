import { useState, useEffect, useCallback } from "react";

// ─── Syllabus Data ───────────────────────────────────────────────────────────
const SYLLABUS = [
  {
    id: "electrical-machines",
    subject: "Electrical Machines",
    code: "EEM-301",
    color: "#00f5c4",
    glow: "rgba(0,245,196,0.4)",
    units: [
      {
        id: "em-u3", label: "Unit 3 — DC Machines",
        topics: [
          "EMF equation of DC Generators",
          "Classification on methods of excitation",
          "Armature reaction",
          "Interpoles and compensating winding",
          "Commutation",
          "Characteristic of DC generators",
          "Losses and efficiency",
          "Voltage regulation & parallel operation",
          "DC Motors – Torque equation",
          "Characteristic curves of shunt, series and compound motors",
          "Starter and grading of starting resistance",
          "Speed control – armature voltage & field control",
          "Ward Leonard method",
          "Speed regulation, losses and efficiency",
          "Swinburn's test, back to back test, brake test",
        ],
      },
      {
        id: "em-u4", label: "Unit 4 — Transformers",
        topics: [
          "Transformer EMF equation",
          "Phasor diagram and equivalent circuit",
          "Per unit equivalent resistance and reactance",
          "Open circuit and short circuit tests",
          "Back to back test",
          "Voltage regulation, losses and efficiency",
          "All day efficiency",
          "Two winding and three winding transformers",
          "Auto transformer",
          "Three phase transformer and winding connections",
          "Parallel operation",
        ],
      },
      {
        id: "em-u5", label: "Unit 5 — Induction Motors",
        topics: [
          "Principle of operation of poly phase induction motors",
          "Equivalent circuit and phasor diagram",
          "Torque and power, speed-torque curve",
          "Effect of rotor resistance",
          "Deep bar and double cage rotors",
          "Performance calculation from circle diagram",
          "Methods of speed control",
          "Testing, losses and efficiency",
          "Induction generators and induction regulator",
        ],
      },
    ],
  },
  {
    id: "power-systems",
    subject: "Power Systems",
    code: "EPS-402",
    color: "#3d9eff",
    glow: "rgba(61,158,255,0.4)",
    units: [
      {
        id: "ps-u3", label: "Unit 3 — Transmission Systems",
        topics: [
          "Introduction to Transmission Systems",
          "Transmission voltages",
          "Classification of transmission system",
          "Advantages of high voltage transmission",
          "Comparison of overhead and underground supply system",
          "Comparison of AC and DC transmission system",
          "Economic choice of conductor size",
          "Kelvin's law and problems",
        ],
      },
      {
        id: "ps-u4", label: "Unit 4 — Line Constants",
        topics: [
          "Introduction to Overhead Transmission Line Constants",
          "Resistance of overhead line",
          "Inductance of solid cylindrical conductor",
          "Composite conductors",
          "Two conductor single phase line",
          "Three phase single circuit and double circuit lines",
          "Symmetrical and unsymmetrical spacing",
          "Transposed and un transposed line",
          "Capacitance of two wire line",
          "Three phase symmetrical and unsymmetrical line",
          "Charging current, effect of earth on capacitance",
          "Skin and Proximity Effects",
          "Corona – critical disruptive and visual disruptive voltages",
          "Factors effecting corona, corona power loss",
        ],
      },
      {
        id: "ps-u5", label: "Unit 5 — Insulators & Cables",
        topics: [
          "Overhead line insulators and its types",
          "Voltage grading of insulators, string efficiency",
          "Methods of improving string efficiency, grading",
          "Sag in overhead line, calculation of sag",
          "Ice and wind loading, Stringing chart",
          "Underground cables – general construction",
          "Classification of cables",
          "Capacitance of a single core cable",
          "Capacitance of three core cables",
          "Most economical size of conductor, grading of cables",
          "Types of grading, breakdown voltages",
        ],
      },
      {
        id: "ps-u6", label: "Unit 6 — Distribution Systems",
        topics: [
          "Introduction to Distribution Systems (DS)",
          "Classification of DS, feeders, distributors, service mains",
          "Primary AC DS – radial feeders, parallel feeders, loop feeders",
          "Interconnected network system",
          "Secondary AC DS – three phase four wire system",
          "Single phase two wire DS",
          "Methods of calculation of AC DS",
          "Current loading and voltage drop diagram",
        ],
      },
    ],
  },
  {
    id: "digital-electronics",
    subject: "Digital Electronics",
    code: "EDE-203",
    color: "#bf5fff",
    glow: "rgba(191,95,255,0.4)",
    units: [
      {
        id: "de-u3", label: "Unit 3 — Combinational Logic",
        topics: [
          "Two-level and Multi-level logics",
          "Single and Multi-output functions",
          "Logic minimization",
          "K-Map and Quine-Mclauski's Method",
          "Multiplexers and Demultiplexers",
          "Encoder and Decoder",
          "Priority Encoder, parity checkers",
          "Half-adders and Full adders",
        ],
      },
      {
        id: "de-u4", label: "Unit 4 — Sequential Logic",
        topics: [
          "Latches and Flip-flops: RS, JK, D-type",
          "Master-slave flip-flops",
          "Edge triggered FF",
          "Shift Registers – serial and parallel and mixed modes",
          "Counters – Binary, Ripple, Synchronous",
          "Asynchronous, Mod-K and decade counters and their design",
        ],
      },
      {
        id: "de-u5", label: "Unit 5 — ADC / DAC",
        topics: [
          "Flash ADC",
          "Dual slope ADC",
          "Successive approximation ADC",
          "DAC – R-2R ladder network",
          "Weighted resistance DAC",
          "Weighted capacitance DAC",
        ],
      },
    ],
  },
  {
    id: "network-theory",
    subject: "Network Theory",
    code: "ENT-304",
    color: "#ff6b35",
    glow: "rgba(255,107,53,0.4)",
    units: [
      {
        id: "nt-u4", label: "Unit 4 — Graph Theory",
        topics: [
          "Definition of node, branch, loop and mesh",
          "Graph of a network, Tree, Co-tree",
          "Incidence matrix, cut-set matrix, tie-set matrix",
          "Loop currents, Number of possible trees of a graph",
          "Analysis of Networks, Network Equilibrium Equation",
          "Duality",
        ],
      },
      {
        id: "nt-u5", label: "Unit 5 — Laplace Transform",
        topics: [
          "Familiarization with standard electrical signals",
          "Waveform Synthesis",
          "Theorems and properties of Laplace Transform",
          "Initial and Final Value theorems",
          "Circuit response to arbitrary inputs using Laplace Transform",
        ],
      },
      {
        id: "nt-u6", label: "Unit 6 — Frequency Response",
        topics: [
          "Concept of complex frequency, complex frequency plane",
          "Pole and zero, plot of poles and zeros of RL, RC and RLC circuits",
          "Polar plot",
          "Concept of resonance – series and parallel resonance",
          "Q-factor, half power frequencies",
          "Concept of transfer function of a network",
        ],
      },
      {
        id: "nt-u7", label: "Unit 7 — Fourier Analysis",
        topics: [
          "Application of Trigonometric Fourier series",
          "Fourier coefficients",
          "Exponential Fourier Series",
          "Waveform symmetry and Fourier transform",
          "Fourier transform for finding response of electric circuits",
        ],
      },
      {
        id: "nt-u8", label: "Unit 8 — Filter Circuits",
        topics: [
          "Classification of filters, Ideal filter",
          "T and π sectional representation of a filter circuit",
          "Constant (k) type filters – LP, HP, band pass, band rejection, all pass",
          "M-derived filters – Theory of LP and HP filters",
          "Butterworth and Chebyshev filters (Basic theory only)",
        ],
      },
    ],
  },
  {
    id: "microprocessors",
    subject: "Microprocessors & μC",
    code: "EMP-405",
    color: "#ffdd00",
    glow: "rgba(255,221,0,0.4)",
    units: [
      {
        id: "mp-u5", label: "Unit 5 — Advanced Microprocessors",
        topics: [
          "Introduction to 8086/8088 Microprocessor",
          "Pin assignments of 8086/8088",
          "Architecture of 8086/8088",
          "Introduction to Pentium Pro microprocessor",
        ],
      },
      {
        id: "mp-u6", label: "Unit 6 — Microcontrollers",
        topics: [
          "Architecture of 8051 microcontroller",
          "Instruction set of 8051",
          "Assembly language programming of 8051",
          "Registers of 8051",
          "Timers and Counters of 8051",
        ],
      },
    ],
  },
  {
    id: "data-structures",
    subject: "Data Structures & Algo",
    code: "ECS-201",
    color: "#ff3d6e",
    glow: "rgba(255,61,110,0.4)",
    units: [
      {
        id: "ds-nl", label: "Non-linear Data Structures",
        topics: [
          "Binary Trees, Traversals and Threads",
          "Binary Search Trees, Insertion and Deletion algorithms",
          "Height-balanced and weight-balanced trees",
          "B-trees, B+ trees, B* trees",
          "Application of trees",
          "Graphs – Representations",
          "Breadth-first and Depth-first Search",
        ],
      },
      {
        id: "ds-hash", label: "Hashing",
        topics: [
          "Hashing Functions",
          "Collision Resolution Techniques",
        ],
      },
      {
        id: "ds-sort", label: "Sorting & Searching",
        topics: [
          "Bubble sort", "Selection Sort", "Insertion Sort",
          "Quicksort", "Merge Sort", "Heapsort and Radix Sort",
        ],
      },
      {
        id: "ds-file", label: "File Structures",
        topics: [
          "Sequential and Direct Access",
          "Relative Files, Indexed Files",
          "B+ tree as index",
          "Multi-indexed Files, Inverted Files",
          "Hashed Files",
        ],
      },
    ],
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function getAllTopicIds() {
  const ids = [];
  SYLLABUS.forEach((s) => s.units.forEach((u) => u.topics.forEach((_, i) => ids.push(`${u.id}-${i}`))));
  return ids;
}
const STORAGE_KEY = "syllabus_futuristic_v1";
function loadProgress() { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch { return {}; } }
function saveProgress(d) { localStorage.setItem(STORAGE_KEY, JSON.stringify(d)); }

// ─── SVG Progress Ring ────────────────────────────────────────────────────────
function Ring({ pct, color, size = 54 }) {
  const r = (size - 7) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)", display: "block" }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={3.5} />
      <circle
        cx={size/2} cy={size/2} r={r} fill="none"
        stroke={color} strokeWidth={3.5}
        strokeDasharray={`${dash} ${circ - dash}`}
        strokeLinecap="round"
        style={{ transition: "stroke-dasharray 0.6s cubic-bezier(0.4,0,0.2,1)", filter: `drop-shadow(0 0 5px ${color})` }}
      />
    </svg>
  );
}

// ─── Glowing Progress Bar ─────────────────────────────────────────────────────
function ScanBar({ pct, color, glow }) {
  return (
    <div style={{ position: "relative", height: 3, background: "rgba(255,255,255,0.06)", borderRadius: 2, overflow: "visible" }}>
      <div style={{
        width: `${pct}%`, height: "100%", background: color,
        borderRadius: 2, transition: "width 0.55s cubic-bezier(0.4,0,0.2,1)",
        boxShadow: `0 0 8px ${glow}, 0 0 2px ${color}`,
        position: "relative",
      }}>
        {pct > 1 && pct < 100 && (
          <div style={{
            position: "absolute", right: -3, top: -4,
            width: 11, height: 11, borderRadius: "50%",
            background: color, boxShadow: `0 0 12px ${color}, 0 0 24px ${glow}`,
          }} />
        )}
      </div>
    </div>
  );
}

// ─── Topic Row ────────────────────────────────────────────────────────────────
function TopicRow({ topicKey, topic, checked, color, glow, onToggle, index }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onClick={() => onToggle(topicKey)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "flex", alignItems: "flex-start", gap: 11,
        padding: "7px 10px", borderRadius: 5, cursor: "pointer",
        background: hover ? "rgba(255,255,255,0.03)" : "transparent",
        borderLeft: `2px solid ${hover ? color : "transparent"}`,
        transition: "all 0.15s",
        animation: `fadeIn 0.3s ease both`,
        animationDelay: `${Math.min(index * 22, 400)}ms`,
      }}
    >
      <div style={{
        width: 15, height: 15, borderRadius: 3, flexShrink: 0, marginTop: 2,
        border: checked ? `1.5px solid ${color}` : "1.5px solid rgba(255,255,255,0.18)",
        background: checked ? color : "transparent",
        boxShadow: checked ? `0 0 8px ${glow}` : "none",
        display: "flex", alignItems: "center", justifyContent: "center",
        transition: "all 0.2s",
      }}>
        {checked && (
          <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
            <path d="M1 3.5L3.2 5.8L8 1" stroke="#000" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </div>
      <span style={{
        fontSize: 12.5, lineHeight: 1.55,
        color: checked ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.7)",
        textDecoration: checked ? "line-through" : "none",
        textDecorationColor: "rgba(255,255,255,0.15)",
        transition: "all 0.2s",
        fontFamily: "'Rajdhani', sans-serif",
        letterSpacing: "0.025em",
      }}>
        {topic}
      </span>
    </div>
  );
}

// ─── Unit Panel ───────────────────────────────────────────────────────────────
function UnitPanel({ unit, color, glow, progress, onToggle }) {
  const [open, setOpen] = useState(true);
  const done = unit.topics.filter((_, i) => progress[`${unit.id}-${i}`]).length;
  const total = unit.topics.length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  return (
    <div style={{ marginBottom: 10 }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: "100%", display: "flex", alignItems: "center",
          gap: 10, background: "none", border: "none", cursor: "pointer", padding: "5px 2px",
        }}
      >
        <span style={{
          fontSize: 8.5, color, fontFamily: "'Share Tech Mono', monospace",
          letterSpacing: "0.14em", textTransform: "uppercase",
          textShadow: `0 0 8px ${color}`, minWidth: 76, textAlign: "left", flexShrink: 0,
        }}>{unit.label}</span>
        <div style={{ flex: 1 }}><ScanBar pct={pct} color={color} glow={glow} /></div>
        <span style={{ fontSize: 9, color: "rgba(255,255,255,0.3)", fontFamily: "'Share Tech Mono', monospace", minWidth: 30, textAlign: "right" }}>
          {done}/{total}
        </span>
        <span style={{
          fontSize: 8, color: "rgba(255,255,255,0.18)",
          transform: open ? "rotate(90deg)" : "rotate(0deg)",
          transition: "transform 0.2s", display: "inline-block", marginLeft: 4,
        }}>▶</span>
      </button>
      {open && (
        <div style={{ marginTop: 2 }}>
          {unit.topics.map((topic, i) => (
            <TopicRow
              key={`${unit.id}-${i}`}
              topicKey={`${unit.id}-${i}`}
              topic={topic}
              checked={!!progress[`${unit.id}-${i}`]}
              color={color} glow={glow}
              onToggle={onToggle}
              index={i}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Subject Card ─────────────────────────────────────────────────────────────
function SubjectCard({ subject, progress, onToggle, animIndex }) {
  const [collapsed, setCollapsed] = useState(false);
  const [hover, setHover] = useState(false);

  const allKeys = subject.units.flatMap((u) => u.topics.map((_, i) => `${u.id}-${i}`));
  const done = allKeys.filter((k) => progress[k]).length;
  const total = allKeys.length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: "rgba(8,10,22,0.9)",
        border: `1px solid ${hover ? subject.color : "rgba(255,255,255,0.07)"}`,
        borderRadius: 12,
        overflow: "hidden",
        transition: "border-color 0.3s, box-shadow 0.3s",
        boxShadow: hover
          ? `0 0 0 1px ${subject.color}22, 0 8px 40px ${subject.glow}30, inset 0 1px 0 rgba(255,255,255,0.04)`
          : `0 4px 24px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.03)`,
        animation: `cardIn 0.5s ease both`,
        animationDelay: `${animIndex * 75}ms`,
        position: "relative",
      }}
    >
      {/* Corner brackets */}
      <div style={{ position:"absolute", top:0, right:0, width:32, height:32,
        borderTop:`2px solid ${subject.color}`, borderRight:`2px solid ${subject.color}`,
        borderRadius:"0 12px 0 0", opacity: hover ? 0.9 : 0.25, transition:"opacity 0.3s" }} />
      <div style={{ position:"absolute", bottom:0, left:0, width:22, height:22,
        borderBottom:`1px solid ${subject.color}`, borderLeft:`1px solid ${subject.color}`,
        borderRadius:"0 0 0 12px", opacity: hover ? 0.5 : 0.12, transition:"opacity 0.3s" }} />

      {/* Colored top stripe */}
      <div style={{ height: 2, background: `linear-gradient(90deg, ${subject.color} ${pct}%, rgba(255,255,255,0.04) ${pct}%)`, transition:"background 0.5s" }} />

      {/* Header */}
      <div
        onClick={() => setCollapsed(c => !c)}
        style={{
          padding: "14px 18px", cursor: "pointer",
          display: "flex", alignItems: "center", gap: 14,
          borderBottom: collapsed ? "none" : "1px solid rgba(255,255,255,0.05)",
        }}
      >
        {/* Ring with % */}
        <div style={{ position: "relative", flexShrink: 0 }}>
          <Ring pct={pct} color={subject.color} size={52} />
          <div style={{
            position: "absolute", inset: 0, display: "flex",
            alignItems: "center", justifyContent: "center",
            fontSize: 9.5, fontWeight: 700, color: subject.color,
            fontFamily: "'Share Tech Mono', monospace",
            textShadow: `0 0 10px ${subject.color}`,
          }}>{pct}%</div>
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <h2 style={{
            margin: "0 0 3px", fontSize: 13.5, fontWeight: 700,
            color: "#fff", fontFamily: "'Rajdhani', sans-serif",
            letterSpacing: "0.06em", textTransform: "uppercase",
          }}>{subject.subject}</h2>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span style={{
              fontSize: 8.5, color: subject.color, fontFamily: "'Share Tech Mono', monospace",
              letterSpacing: "0.15em", textShadow: `0 0 6px ${subject.color}`,
            }}>{subject.code}</span>
            <span style={{ width: 2, height: 2, borderRadius: "50%", background: "rgba(255,255,255,0.15)", flexShrink: 0 }} />
            <span style={{ fontSize: 8.5, color: "rgba(255,255,255,0.28)", fontFamily: "'Share Tech Mono', monospace" }}>
              {done}/{total} DONE
            </span>
          </div>
        </div>

        <span style={{
          fontSize: 8, color: "rgba(255,255,255,0.18)",
          transform: collapsed ? "rotate(0deg)" : "rotate(180deg)", transition: "transform 0.3s",
        }}>▼</span>
      </div>

      {/* Body */}
      {!collapsed && (
        <div style={{ padding: "12px 14px 14px" }}>
          {subject.units.map((unit) => (
            <UnitPanel key={unit.id} unit={unit} color={subject.color} glow={subject.glow} progress={progress} onToggle={onToggle} />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── HUD Header ───────────────────────────────────────────────────────────────
function HUDHeader({ progress, onReset }) {
  const allIds = getAllTopicIds();
  const done = allIds.filter((k) => progress[k]).length;
  const total = allIds.length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("en-US", { hour12: false }));
    tick();
    const iv = setInterval(tick, 1000);
    return () => clearInterval(iv);
  }, []);

  return (
    <div style={{
      position: "sticky", top: 0, zIndex: 200,
      background: "rgba(4,5,14,0.94)", backdropFilter: "blur(24px)",
      borderBottom: "1px solid rgba(0,245,196,0.09)",
    }}>
      {/* Master progress stripe */}
      <div style={{
        height: 2,
        background: `linear-gradient(90deg, #00f5c4 ${pct}%, rgba(255,255,255,0.04) ${pct}%)`,
        transition: "background 0.6s",
        boxShadow: pct > 0 ? "0 0 10px rgba(0,245,196,0.4)" : "none",
      }} />

      <div style={{ maxWidth: 1060, margin: "0 auto", padding: "13px 24px", display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 7,
            border: "1px solid rgba(0,245,196,0.5)",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 16px rgba(0,245,196,0.25), inset 0 0 12px rgba(0,245,196,0.05)",
          }}>
            <span style={{ fontSize: 16, lineHeight: 1 }}>⬡</span>
          </div>
          <div>
            <div style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 15, letterSpacing: "0.1em", color: "#fff" }}>
              SYLLABUS<span style={{ color: "#00f5c4" }}>_OS</span>
            </div>
            <div style={{ fontSize: 7.5, color: "rgba(255,255,255,0.25)", fontFamily: "'Share Tech Mono', monospace", letterSpacing: "0.1em" }}>
              ACADEMIC TRACKING SYSTEM v2.4
            </div>
          </div>
        </div>

        <div style={{ flex: 1 }} />

        {/* Stats */}
        <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
          {[
            { label: "DONE", value: done, color: "#00f5c4" },
            { label: "LEFT", value: total - done, color: "rgba(255,255,255,0.5)" },
            { label: "COMPLETE", value: `${pct}%`, color: "#00f5c4" },
          ].map(({ label, value, color }) => (
            <div key={label} style={{ textAlign: "center" }}>
              <div style={{
                fontSize: 20, fontWeight: 700, color,
                fontFamily: "'Share Tech Mono', monospace",
                textShadow: color === "#00f5c4" ? "0 0 12px rgba(0,245,196,0.7)" : "none",
                lineHeight: 1,
              }}>{value}</div>
              <div style={{ fontSize: 7.5, color: "rgba(255,255,255,0.22)", fontFamily: "'Share Tech Mono', monospace", letterSpacing: "0.14em", marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.18)", fontFamily: "'Share Tech Mono', monospace", letterSpacing: "0.08em" }}>{time}</span>
          <button
            onClick={onReset}
            style={{
              background: "transparent", border: "1px solid rgba(255,61,110,0.35)",
              borderRadius: 5, padding: "5px 12px", fontSize: 8.5,
              color: "rgba(255,61,110,0.65)", cursor: "pointer",
              fontFamily: "'Share Tech Mono', monospace", letterSpacing: "0.1em", transition: "all 0.2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,61,110,0.1)"; e.currentTarget.style.borderColor = "#ff3d6e"; e.currentTarget.style.color = "#ff3d6e"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(255,61,110,0.35)"; e.currentTarget.style.color = "rgba(255,61,110,0.65)"; }}
          >
            RESET_ALL
          </button>
        </div>
      </div>

      {/* Per-subject mini tags */}
      <div style={{ maxWidth: 1060, margin: "0 auto", padding: "0 24px 10px", display: "flex", gap: 14, flexWrap: "wrap" }}>
        {SYLLABUS.map((subj) => {
          const keys = subj.units.flatMap((u) => u.topics.map((_, i) => `${u.id}-${i}`));
          const d = keys.filter((k) => progress[k]).length;
          const p = keys.length ? Math.round((d / keys.length) * 100) : 0;
          return (
            <div key={subj.id} style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ width: 5, height: 5, borderRadius: "50%", background: subj.color, boxShadow: `0 0 6px ${subj.color}` }} />
              <span style={{ fontSize: 7.5, color: "rgba(255,255,255,0.25)", fontFamily: "'Share Tech Mono', monospace", letterSpacing: "0.08em" }}>{subj.code}</span>
              <span style={{ fontSize: 7.5, color: subj.color, fontFamily: "'Share Tech Mono', monospace", textShadow: `0 0 4px ${subj.color}` }}>{p}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Background Grid ──────────────────────────────────────────────────────────
function GridBG() {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
      backgroundImage: `linear-gradient(rgba(0,245,196,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,196,0.025) 1px, transparent 1px)`,
      backgroundSize: "52px 52px",
    }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(0,245,196,0.05) 0%, transparent 70%)" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 50% 40% at 85% 85%, rgba(61,158,255,0.04) 0%, transparent 60%)" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 40% 30% at 10% 60%, rgba(191,95,255,0.03) 0%, transparent 60%)" }} />
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [progress, setProgress] = useState(loadProgress);
  useEffect(() => { saveProgress(progress); }, [progress]);
  const handleToggle = useCallback((key) => setProgress((p) => ({ ...p, [key]: !p[key] })), []);
  const handleReset = () => { if (window.confirm("RESET ALL PROGRESS?")) setProgress({}); };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;600;700&family=Share+Tech+Mono&display=swap');
        *, *::before, *::after { box-sizing: border-box; }
        body { margin: 0; background: #04050e; color: #fff; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(0,245,196,0.18); border-radius: 999px; }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateX(-5px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes cardIn {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }
      `}</style>

      <GridBG />

      <div style={{ position: "relative", zIndex: 1, minHeight: "100vh", paddingBottom: 80 }}>
        <HUDHeader progress={progress} onReset={handleReset} />

        <div style={{ maxWidth: 1060, margin: "0 auto", padding: "28px 24px 0" }}>
          {/* Section header */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 22 }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#00f5c4", boxShadow: "0 0 10px #00f5c4", animation: "blink 2s infinite" }} />
            <span style={{ fontSize: 8.5, color: "rgba(255,255,255,0.25)", fontFamily: "'Share Tech Mono', monospace", letterSpacing: "0.2em" }}>
              ACTIVE MODULES // {SYLLABUS.length} SUBJECTS LOADED
            </span>
            <div style={{ flex: 1, height: 1, background: "linear-gradient(90deg, rgba(0,245,196,0.15), transparent)" }} />
          </div>

          {/* Cards grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(460px, 1fr))", gap: 14 }}>
            {SYLLABUS.map((subj, i) => (
              <SubjectCard key={subj.id} subject={subj} progress={progress} onToggle={handleToggle} animIndex={i} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
