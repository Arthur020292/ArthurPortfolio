import { useCallback, useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { logLines } from './BuildLog';

// The AI team drawn as a loose neural network around the build log: labelled agents
// among unlabelled nodes, each wired to its nearest neighbours. When the build log
// moves to a new step, a signal travels from the last agent to the next one, and
// smaller signals fire at random in between. Purely decorative.
const agents = [
  { id: 'pm', x: 200, y: 52 },
  { id: 'dev-1', x: 320, y: 22 },
  { id: 'dev-2', x: 430, y: 82 },
  { id: 'dev-3', x: 545, y: 36 },
  { id: 'reviewer', x: 548, y: 430 },
  { id: 'ci', x: 420, y: 488 },
  { id: 'lead', x: 285, y: 540 },
  { id: 'release', x: 130, y: 650, accent: true },
];

const hidden = [
  [120, 95], [290, 102], [445, 110], [600, 20], [662, 92],
  [585, 255], [650, 310], [660, 470],
  [215, 430], [390, 420], [540, 560], [170, 530], [400, 610],
  [255, 650], [560, 680], [40, 590], [55, 720], [200, 742],
  [350, 720], [480, 745], [645, 600],
].map(([x, y], index) => ({ id: `n${index}`, x, y }));

const nodes = [...agents, ...hidden];
const agentIndex = Object.fromEntries(agents.map((agent, index) => [agent.id, index]));
const NEIGHBOURS = 3;

const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

const edges = (() => {
  const set = new Map();
  const add = (a, b) => {
    const [i, j] = a < b ? [a, b] : [b, a];
    set.set(`${i}-${j}`, [i, j]);
  };
  nodes.forEach((node, i) => {
    nodes
      .map((other, j) => ({ j, d: distance(node, other) }))
      .filter(({ j }) => j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, NEIGHBOURS)
      .forEach(({ j }) => add(i, j));
  });
  // Keep the team's own hand-offs connected, whatever the nearest neighbours are.
  agents.slice(1).forEach((_, index) => add(index, index + 1));
  return [...set.values()];
})();

const adjacency = nodes.map(() => []);
edges.forEach(([i, j]) => {
  adjacency[i].push(j);
  adjacency[j].push(i);
});

const edgePath = edges
  .map(([i, j]) => `M${nodes[i].x} ${nodes[i].y}L${nodes[j].x} ${nodes[j].y}`)
  .join('');

function shortestPath(from, to) {
  const previous = new Map([[from, null]]);
  const queue = [from];
  while (queue.length) {
    const current = queue.shift();
    if (current === to) break;
    adjacency[current].forEach((next) => {
      if (!previous.has(next)) {
        previous.set(next, current);
        queue.push(next);
      }
    });
  }
  const path = [];
  for (let step = to; step !== null && step !== undefined; step = previous.get(step)) path.unshift(step);
  return path[0] === from ? path : [from, to];
}

function randomWalk(hops) {
  const path = [Math.floor(Math.random() * nodes.length)];
  for (let hop = 0; hop < hops; hop += 1) {
    const current = path[path.length - 1];
    const options = adjacency[current].filter((next) => next !== path[path.length - 2]);
    if (!options.length) break;
    path.push(options[Math.floor(Math.random() * options.length)]);
  }
  return path;
}

const SPEED = 260; // px per second
const AMBIENT_MS = 900;

export function AgentNetwork({ className = '', step = null }) {
  const reducedMotion = usePrefersReducedMotion();
  const [signals, setSignals] = useState([]);
  const [activeActor, setActiveActor] = useState(null);
  const nextId = useRef(0);
  const lastActor = useRef(null);
  const timers = useRef(new Set());

  const fire = useCallback((path, strong = false) => {
    if (path.length < 2) return;
    const points = path.map((index) => nodes[index]);
    const lengths = points.slice(1).map((point, index) => distance(points[index], point));
    const total = lengths.reduce((sum, length) => sum + length, 0);
    const duration = Math.max(500, (total / SPEED) * 1000);
    let travelled = 0;
    const arrivals = [0, ...lengths.map((length) => (travelled += length) / total)];
    const id = nextId.current++;

    setSignals((current) => [...current.slice(-7), { arrivals, duration, id, points, strong }]);
    const timer = setTimeout(() => {
      timers.current.delete(timer);
      setSignals((current) => current.filter((signal) => signal.id !== id));
    }, duration + 900);
    timers.current.add(timer);
  }, []);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (reducedMotion) return undefined;
    const timer = setInterval(() => fire(randomWalk(2 + Math.floor(Math.random() * 2))), AMBIENT_MS);
    return () => clearInterval(timer);
  }, [fire, reducedMotion]);

  useEffect(() => {
    const actor = step ? logLines[step - 1]?.actor : null;
    setActiveActor(actor ?? null);
    if (!actor || reducedMotion || !(actor in agentIndex)) return;
    const from = lastActor.current in agentIndex ? lastActor.current : null;
    lastActor.current = actor;
    if (from && from !== actor) fire(shortestPath(agentIndex[from], agentIndex[actor]), true);
  }, [fire, reducedMotion, step]);

  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 700 760">
      <path className="agent-edge" d={edgePath} />

      {signals.map(({ arrivals, duration, id, points, strong }) => (
        <g key={id}>
          <path
            className={strong ? 'agent-signal agent-signal-strong' : 'agent-signal'}
            d={`M${points.map((point) => `${point.x} ${point.y}`).join('L')}`}
            pathLength="100"
            style={{ animationDuration: `${duration}ms` }}
          />
          {points.slice(1).map((point, index) => (
            <circle
              className="agent-fire"
              cx={point.x}
              cy={point.y}
              key={`${point.x}-${point.y}`}
              r={strong ? 10 : 7}
              style={{ animationDelay: `${arrivals[index + 1] * duration}ms` }}
            />
          ))}
        </g>
      ))}

      {hidden.map((node) => (
        <circle className="agent-hidden" cx={node.x} cy={node.y} key={node.id} r="2.5" />
      ))}

      {agents.map((agent) => {
        const left = agent.x > 500;
        return (
          <g className={agent.id === activeActor ? 'agent-active' : undefined} key={agent.id}>
            <circle className="agent-ring" cx={agent.x} cy={agent.y} r="12" />
            <circle
              className={agent.accent ? 'agent-node agent-node-accent' : 'agent-node'}
              cx={agent.x}
              cy={agent.y}
              r="5"
            />
            <text
              className="agent-label"
              textAnchor={left ? 'end' : 'start'}
              x={left ? agent.x - 11 : agent.x + 11}
              y={agent.y - 9}
            >
              {agent.id}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
