import { useLayoutEffect, useRef, useState } from "react";
import { findings } from "./content.js";

// Two hand-placed layouts, so labels stay readable on a phone.
const WIDE = {
  size: [640, 410],
  box: [136, 60],
  zone: [236, 148, 396, 252],
  zoneLabel: [250, 388],
  nodes: { browser: [76, 62], model: [556, 62], api: [320, 210], db: [556, 340], reviewer: [76, 340] },
  edges: {
    direct: ["M144 62H482", [486, 62, 0]],
    submit: ["M108 92V210H246", [250, 210, 0]],
    same: ["M44 92V304", [44, 308, 90]],
    approve: ["M144 340H300V246", [300, 242, -90]],
    server: ["M388 210H556V98", [556, 94, -90]],
    save: ["M340 240V340H482", [486, 340, 0]],
  },
  pins: [
    { open: [315, 62], fixed: [472, 210] },
    { open: [624, 32] },
    { open: [44, 200], fixed: [144, 312] },
    { open: [412, 340] },
  ],
  labels: [
    { open: ["API key", 315, 38], fixed: ["LiteLLM", 472, 188] },
    { open: ["429 on bursts", 548, 21], fixed: ["waits, then retries", 542, 21] },
    null,
    { open: ["saved unchecked", 412, 318], fixed: ["person accepts", 412, 318] },
  ],
};
const NARROW = {
  size: [340, 392],
  box: [112, 56],
  zone: [176, 146, 162, 242],
  zoneLabel: [190, 380],
  nodes: { browser: [60, 62], model: [270, 62], api: [270, 190], db: [270, 332], reviewer: [60, 332] },
  edges: {
    direct: ["M116 62H206", [210, 62, 0]],
    submit: ["M86 90V182H206", [210, 182, 0]],
    same: ["M32 90V296", [32, 300, 90]],
    approve: ["M116 332H160V200H206", [210, 200, 0]],
    server: ["M270 162V98", [270, 94, -90]],
    save: ["M270 218V296", [270, 300, 90]],
  },
  pins: [
    { open: [162, 62], fixed: [270, 126] },
    { open: [324, 34] },
    { open: [32, 194], fixed: [114, 306] },
    { open: [270, 258] },
  ],
  labels: [
    { open: ["API key", 162, 40], fixed: ["LiteLLM", 224, 131] },
    { open: ["429 on bursts", 256, 23], fixed: ["waits, retries", 256, 23] },
    null,
    { open: ["unchecked", 218, 263], fixed: ["accepted", 218, 263] },
  ],
};

function Edge({ shape, tone = "", hidden }) {
  const [d, [x, y, turn]] = shape;
  return (
    <g className={`edge ${tone} ${hidden ? "hidden" : ""}`}>
      <path d={d} pathLength="1" />
      <path className="head" d="M0 0L-10 -5.500V5.500Z" transform={`translate(${x} ${y}) rotate(${turn})`} />
    </g>
  );
}

function Diagram({ map, fixed, active, onSelect }) {
  const [w, h] = map.box;
  const nodes = {
    browser: ["Browser", "React app"],
    model: ["Model", "Azure OpenAI"],
    api: ["API", "FastAPI"],
    db: ["Database", "PostgreSQL"],
    reviewer: ["Reviewer", fixed[2] ? "Someone else" : "Also the author"],
  };
  const open = findings.filter((_, i) => !fixed[i]).map((f) => f.title);
  return (
    <svg
      className={map === NARROW ? "diagram tall" : "diagram"}
      viewBox={`0 0 ${map.size.join(" ")}`}
      role="img"
      aria-label={`Example system: a browser, an API, an AI model, a database and a reviewer. ${
        open.length ? `Open problems: ${open.join(", ")}.` : "All problems fixed."
      }`}
    >
      <rect className="zone" x={map.zone[0]} y={map.zone[1]} width={map.zone[2]} height={map.zone[3]} rx="10" />
      <text className="zone-label" x={map.zoneLabel[0]} y={map.zoneLabel[1]}>
        Private network
      </text>

      <Edge shape={map.edges.submit} />
      <Edge shape={map.edges.approve} />
      <Edge shape={map.edges.direct} tone="bad" hidden={fixed[0]} />
      <Edge shape={map.edges.server} tone="good" hidden={!fixed[0]} />
      <Edge shape={map.edges.same} tone="bad" hidden={fixed[2]} />
      <Edge shape={map.edges.save} tone={fixed[3] ? "good" : "bad"} />

      {Object.entries(nodes).map(([key, [title, sub]]) => {
        const [x, y] = map.nodes[key];
        return (
          <g key={key} className="node" transform={`translate(${x} ${y})`}>
            <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="8" />
            <text y="-4">{title}</text>
            <text className="sub" y="16">
              {sub}
            </text>
          </g>
        );
      })}

      {map.labels.map((label, i) => {
        if (!label) return null;
        const [text, x, y] = fixed[i] ? label.fixed : label.open;
        return (
          <text key={i} className={`edge-label ${fixed[i] ? "good" : "bad"}`} x={x} y={y}>
            {text}
          </text>
        );
      })}

      {map.pins.map((pin, i) => {
        const [x, y] = (fixed[i] && pin.fixed) || pin.open;
        return (
          <g
            key={i}
            className={`pin ${fixed[i] ? "good" : "bad"} ${active === i ? "active" : ""}`}
            style={{ transform: `translate(${x}px, ${y}px)` }}
            onClick={() => onSelect(i)}
          >
            <circle className="hit" r="22" />
            <circle className="ring" r="18" />
            <circle className="dot" r="13" />
            {fixed[i] ? <path d="M-5.500 0.500L-1.500 4.500L6 -4" /> : <text y="5">{i + 1}</text>}
          </g>
        );
      })}
    </svg>
  );
}

const NONE = findings.map(() => false);

export default function Review() {
  const [fixed, setFixed] = useState(NONE);
  const [active, setActive] = useState(0);
  const [map, setMap] = useState(WIDE);
  const frame = useRef(null);

  // Measure before the first paint, so phones never flash the wide layout.
  useLayoutEffect(() => {
    const fit = () => setMap(frame.current.clientWidth < 520 ? NARROW : WIDE);
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  const left = fixed.filter((f) => !f).length;
  const finding = findings[active];
  const isFixed = fixed[active];

  let action = finding.action;
  let run = () => setFixed(fixed.map((f, i) => f || i === active));
  if (isFixed && left > 0) {
    action = "Next problem";
    run = () => setActive([1, 2, 3].map((n) => (active + n) % 4).find((i) => !fixed[i]));
  } else if (isFixed) {
    action = "Start over";
    run = () => {
      setFixed(NONE);
      setActive(0);
    };
  }

  return (
    <section className="review" aria-labelledby="review-title">
      <header>
        <h2 id="review-title">{left ? "Can you fix this AI app?" : "Design approved"}</h2>
        <p className={left ? "bad" : "good"} role="status">
          {left ? `${left} open ${left === 1 ? "problem" : "problems"}` : "No open problems"}
        </p>
      </header>

      <div ref={frame}>
        {/* The key stops pins from sliding between layouts. */}
        <Diagram key={map.size[0]} map={map} fixed={fixed} active={active} onSelect={setActive} />
      </div>

      <div className="picker" role="group" aria-label="Problems">
        {findings.map((f, i) => (
          <button
            key={f.title}
            type="button"
            className={fixed[i] ? "good" : "bad"}
            aria-pressed={active === i}
            onClick={() => setActive(i)}
          >
            <span>{f.title}</span>
            <small>{fixed[i] ? "Fixed" : `Problem ${i + 1}`}</small>
          </button>
        ))}
      </div>

      <div className="detail">
        <p aria-live="polite">{isFixed ? finding.fixed : finding.problem}</p>
        <button type="button" className={isFixed ? "button quiet" : "button"} onClick={run}>
          {action}
        </button>
      </div>
    </section>
  );
}
