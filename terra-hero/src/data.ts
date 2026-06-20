import {
  Layers,
  GitBranch,
  Radar,
  Share2,
  Boxes,
  Cpu,
} from "lucide-react"

export const FEATURES = [
  {
    icon: Layers,
    cmd: "terra layers add",
    title: "vector + raster layers",
    body: "Stack unlimited tile layers, GeoJSON, and live feeds. Drag, reorder, and blend — all from the layer stack pane.",
  },
  {
    icon: GitBranch,
    cmd: "terra branch map",
    title: "git-style map versioning",
    body: "Branch a map, edit fearlessly, diff geometry, and merge. Every commit is an atlas you can roll back.",
  },
  {
    icon: Radar,
    cmd: "terra query --within",
    title: "spatial intelligence",
    body: "Run R-tree indexed queries: buffers, intersections, isochrones. Sub-millisecond on millions of features.",
  },
  {
    icon: Share2,
    cmd: "terra share --live",
    title: "real-time collaboration",
    body: "Multiplayer cursors, shared viewports, and presence. Pair-map with your whole team in one session.",
  },
  {
    icon: Boxes,
    cmd: "terra deploy tiles",
    title: "edge tile pipeline",
    body: "Compile, optimize, and ship vector tiles to a global edge cache with a single command.",
  },
  {
    icon: Cpu,
    cmd: "terra pipe --gpu",
    title: "gpu-accelerated render",
    body: "WebGL2 rendering keeps 1M+ features at 60fps. Style with declarative expressions, see results instantly.",
  },
]

export const STEPS = [
  {
    n: "01",
    cmd: "terra init",
    title: "scaffold a project",
    body: "Spin up a workspace, pick a projection, import your first dataset — done in seconds.",
  },
  {
    n: "02",
    cmd: "terra style ./theme.json",
    title: "design your map",
    body: "Author styles as code or in the visual editor. Hot-reload every tweak across all viewports.",
  },
  {
    n: "03",
    cmd: "terra ship --prod",
    title: "publish & embed",
    body: "Push to the edge and drop a single <script> tag anywhere. Versioned, cacheable, fast.",
  },
]

export const STATS = [
  { label: "features/sec rendered", value: "1.2M" },
  { label: "edge tile regions", value: "38" },
  { label: "p99 query latency", value: "0.7ms" },
  { label: "uptime SLA", value: "99.99%" },
]

export const PLANS = [
  {
    name: "hobby",
    price: "$0",
    period: "/forever",
    cmd: "terra plan hobby",
    blurb: "for solo cartographers and weekend hacks.",
    features: ["3 projects", "10k tiles / mo", "community mesh", "public maps"],
    cta: "[ start_free ]",
    featured: false,
  },
  {
    name: "team",
    price: "$29",
    period: "/seat/mo",
    cmd: "terra plan team",
    blurb: "for crews shipping spatial products.",
    features: [
      "unlimited projects",
      "5M tiles / mo",
      "real-time collab",
      "map versioning + diff",
      "edge deploy pipeline",
    ],
    cta: "[ deploy_team ]",
    featured: true,
  },
  {
    name: "enterprise",
    price: "custom",
    period: "",
    cmd: "terra plan enterprise",
    blurb: "for fleets, gov, and planet-scale data.",
    features: ["self-host option", "SSO + audit log", "dedicated mesh", "24/7 on-call ops"],
    cta: "[ contact_ops ]",
    featured: false,
  },
]

export const FAQS = [
  {
    q: "is terra really driven from a CLI?",
    a: "Yes — every action in the UI maps to a terra command. Script it in CI, automate map builds, or stay fully visual. Your call.",
  },
  {
    q: "what data formats can i import?",
    a: "GeoJSON, Shapefile, GeoPackage, CSV with coords, PMTiles, MBTiles, and live WFS/PostGIS connections.",
  },
  {
    q: "can i self-host the edge pipeline?",
    a: "Enterprise plans ship a Docker image of the full tile pipeline and mesh node, deployable on your own infra.",
  },
  {
    q: "how fast are spatial queries?",
    a: "Our R-tree index keeps p99 under 1ms for typical within/intersect queries across millions of features.",
  },
  {
    q: "do you support offline maps?",
    a: "Yes. Compile a region to a single PMTiles bundle and serve it from anywhere — no connection required.",
  },
]
