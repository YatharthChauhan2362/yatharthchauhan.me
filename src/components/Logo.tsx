/*
  Real brand marks. Sources: simple-icons (CC0 paths) and devicon (MIT SVGs in /public/logos).
  Rendered on a white chip so every original-color logo stays legible on any world palette.
*/
import * as si from "simple-icons";

type SI = { path: string; hex: string; title: string };
const SIMPLE: Record<string, SI> = {
  anthropic: si.siAnthropic,
  sap: si.siSap,
  claude: si.siClaude,
  github: si.siGithub,
  google: si.siGoogle,
  nvidia: si.siNvidia,
  youtube: si.siYoutube,
  instagram: si.siInstagram,
  x: si.siX,
  supabase: si.siSupabase,
  vercel: si.siVercel,
  langchain: si.siLangchain,
  udemy: si.siUdemy,
  databricks: si.siDatabricks,
  zoho: si.siZoho,
  n8n: si.siN8n,
  razorpay: si.siRazorpay,
  framer: si.siFramer,
  notion: si.siNotion,
  medium: si.siMedium,
  whatsapp: si.siWhatsapp,
  googlemeet: si.siGooglemeet,
  gemini: si.siGooglegemini,
  huggingface: si.siHuggingface,
  perplexity: si.siPerplexity,
  mistral: si.siMistralai,
  ollama: si.siOllama,
  meta: si.siMeta,
  cursor: si.siCursor,
  deepseek: si.siDeepseek,
  cncf: si.siCncf,
  linuxfoundation: si.siLinuxfoundation,
  hashicorp: si.siHashicorp,
  comptia: si.siComptia,
  cisco: si.siCisco,
  coursera: si.siCoursera,
  mongodb: si.siMongodb,
  snowflake: si.siSnowflake,
  epicgames: si.siEpicgames,
  unrealengine: si.siUnrealengine,
  typescript: si.siTypescript,
  javascript: si.siJavascript,
  nodejs: si.siNodedotjs,
  tailwind: si.siTailwindcss,
  git: si.siGit,
  gitlab: si.siGitlab,
  postgresql: si.siPostgresql,
  mysql: si.siMysql,
  fastapi: si.siFastapi,
  flask: si.siFlask,
  django: si.siDjango,
  go: si.siGo,
  graphql: si.siGraphql,
  postman: si.siPostman,
  cloudflare: si.siCloudflare,
  pytorch: si.siPytorch,
  tensorflow: si.siTensorflow,
  jupyter: si.siJupyter,
  langgraph: si.siLanggraph,
  crewai: si.siCrewai,
  streamlit: si.siStreamlit,
  qdrant: si.siQdrant,
  datadog: si.siDatadog,
  elastic: si.siElastic,
  ubuntu: si.siUbuntu,
  nginx: si.siNginx,
  vault: si.siVault,
  istio: si.siIstio,
  airflow: si.siApacheairflow,
  expo: si.siExpo,
  appstore: si.siAppstore,
  googleplay: si.siGoogleplay,
  sketch: si.siSketch,
  miro: si.siMiro,
  blender: si.siBlender,
  webflow: si.siWebflow,
  dribbble: si.siDribbble,
  behance: si.siBehance,
  jira: si.siJira,
  zapier: si.siZapier,
  make: si.siMake,
  openrouter: si.siOpenrouter,
  colab: si.siGooglecolab,
  replit: si.siReplit,
  pandas: si.siPandas,
  mlflow: si.siMlflow,
  linkedin: {
    title: "LinkedIn",
    hex: "0A66C2",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
};

const FILES: Record<string, string> = {
  aws: "amazonwebservices",
  azure: "azure",
  gcp: "googlecloud",
  oracle: "oracle",
  kubernetes: "kubernetes",
  docker: "docker",
  terraform: "terraform",
  githubactions: "githubactions",
  python: "python",
  react: "react",
  nextjs: "nextjs",
  figma: "figma",
  linux: "linux",
  grafana: "grafana",
  prometheus: "prometheus",
  jenkins: "jenkins",
  ansible: "ansible",
  redis: "redis",
  neo4j: "neo4j",
  azuredevops: "azuredevops",
  copilot: "githubcopilot",
  salesforce: "salesforce",
  openai: "ai/openai.svg",
  grok: "ai/grok.svg",
  midjourney: "ai/midjourney.svg",
  runway: "ai/runway.svg",
  kling: "ai/kling.svg",
  sora: "ai/sora.svg",
  nanobanana: "ai/nanobanana.svg",
  antigravity: "ai/antigravity.svg",
  claudecode: "ai/claudecode.svg",
  codex: "ai/codex.svg",
  lovable: "ai/lovable.svg",
  elevenlabs: "ai/elevenlabs.svg",
  suno: "ai/suno.svg",
  ideogram: "ai/ideogram.svg",
  notebooklm: "ai/notebooklm.svg",
  manus: "ai/manus.svg",
  kiro: "ai/kiro.svg",
  windsurf: "ai/windsurf.svg",
  v0: "ai/v0.svg",
  qwen: "ai/qwen.svg",
  krea: "ai/krea.svg",
  comfyui: "ai/comfyui.svg",
  dify: "ai/dify.svg",
  aistudio: "ai/aistudio.svg",
  stability: "ai/stability.svg",
  pika: "ai/pika.svg",
  higgsfield: "ai/higgsfield.png",
  flow: "ai/flow.png",
  canva: "design/canva.svg",
  photoshop: "design/photoshop.svg",
  illustrator: "design/illustrator.svg",
  xd: "design/xd.svg",
  aftereffects: "design/aftereffects.svg",
  premierepro: "design/premierepro.svg",
  vscode: "vscode",
  slack: "slack",
  java: "java",
  kafka: "apachekafka",
  helm: "helm",
  argocd: "argocd",
  android: "android",
  apple: "apple",
  swift: "swift",
  kotlin: "kotlin",
  flutter: "flutter",
  xcode: "xcode",
  androidstudio: "androidstudio",
  reactnative: "reactnative",
  firebase: "firebase",
  kodekloud: "kodekloud.png",
};

export const LABELS: Record<string, string> = {
  kodekloud: "KodeKloud",
  aws: "AWS", azure: "Azure", gcp: "Google Cloud", oracle: "Oracle", kubernetes: "Kubernetes", docker: "Docker",
  terraform: "Terraform", githubactions: "GitHub Actions", python: "Python", react: "React", nextjs: "Next.js",
  figma: "Figma", linux: "Linux", grafana: "Grafana", prometheus: "Prometheus", jenkins: "Jenkins", ansible: "Ansible",
  redis: "Redis", neo4j: "Neo4j", azuredevops: "Azure DevOps", copilot: "GitHub Copilot", microsoft: "Microsoft",
  anthropic: "Anthropic", sap: "SAP", claude: "Claude", github: "GitHub", google: "Google", nvidia: "NVIDIA", youtube: "YouTube",
  instagram: "Instagram", x: "X", supabase: "Supabase", vercel: "Vercel", langchain: "LangChain", udemy: "Udemy",
  databricks: "Databricks", zoho: "Zoho", n8n: "n8n", razorpay: "Razorpay", framer: "Framer", notion: "Notion", medium: "Medium", whatsapp: "WhatsApp", googlemeet: "Google Meet", gemini: "Gemini", openai: "OpenAI", huggingface: "Hugging Face", perplexity: "Perplexity", mistral: "Mistral AI", ollama: "Ollama", meta: "Meta", cursor: "Cursor", deepseek: "DeepSeek", cncf: "CNCF", linuxfoundation: "Linux Foundation", hashicorp: "HashiCorp", comptia: "CompTIA", cisco: "Cisco", coursera: "Coursera", mongodb: "MongoDB", snowflake: "Snowflake", salesforce: "Salesforce", linkedin: "LinkedIn", epicgames: "Epic Games", unrealengine: "Unreal Engine",
  typescript: "TypeScript", javascript: "JavaScript", nodejs: "Node.js", tailwind: "Tailwind CSS", git: "Git", gitlab: "GitLab", postgresql: "PostgreSQL", mysql: "MySQL", fastapi: "FastAPI", flask: "Flask", django: "Django", go: "Go", graphql: "GraphQL", postman: "Postman", cloudflare: "Cloudflare", pytorch: "PyTorch", tensorflow: "TensorFlow", jupyter: "Jupyter", langgraph: "LangGraph", crewai: "CrewAI", streamlit: "Streamlit", qdrant: "Qdrant", datadog: "Datadog", elastic: "Elastic", ubuntu: "Ubuntu", nginx: "NGINX", vault: "Vault", istio: "Istio", airflow: "Airflow", expo: "Expo", appstore: "App Store", googleplay: "Google Play", sketch: "Sketch", miro: "Miro", blender: "Blender", webflow: "Webflow", dribbble: "Dribbble", behance: "Behance", jira: "Jira", zapier: "Zapier", make: "Make", openrouter: "OpenRouter", colab: "Colab", replit: "Replit", pandas: "pandas", mlflow: "MLflow", grok: "Grok", midjourney: "Midjourney", runway: "Runway", kling: "Kling", sora: "Sora", nanobanana: "Nano Banana", antigravity: "Antigravity", claudecode: "Claude Code", codex: "Codex", lovable: "Lovable", elevenlabs: "ElevenLabs", suno: "Suno", ideogram: "Ideogram", notebooklm: "NotebookLM", manus: "Manus", kiro: "Kiro", windsurf: "Windsurf", v0: "v0", qwen: "Qwen", krea: "Krea", comfyui: "ComfyUI", dify: "Dify", aistudio: "AI Studio", stability: "Stability AI", pika: "Pika", higgsfield: "Higgsfield", flow: "Google Flow", canva: "Canva", photoshop: "Photoshop", illustrator: "Illustrator", xd: "Adobe XD", aftereffects: "After Effects", premierepro: "Premiere Pro", vscode: "VS Code", slack: "Slack", java: "Java", kafka: "Kafka", helm: "Helm", argocd: "Argo CD", android: "Android", apple: "iOS", swift: "Swift", kotlin: "Kotlin", flutter: "Flutter", xcode: "Xcode", androidstudio: "Android Studio", reactnative: "React Native", firebase: "Firebase",
};

/* Mono marks take currentColor and switch to the real brand colour when they or their
   link/button is hovered (rule in globals.css). Near-black brands keep currentColor so
   they never vanish on dark backgrounds. */
const brand = (hex: string) => {
  const n = parseInt(hex, 16);
  const lum = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  return lum < 0.2 ? "currentColor" : `#${hex}`;
};
const v = (c: string) => ({ ["--brand" as string]: c });

export function Mark({ name, size = 28, mono = false }: { name: string; size?: number; mono?: boolean }) {
  if (name === "microsoft") {
    const sq = [["f25022", "M1 1h10v10H1z"], ["7fba00", "M12 1h10v10H12z"], ["00a4ef", "M1 12h10v10H1z"], ["ffb900", "M12 12h10v10H12z"]];
    return (
      <svg width={size} height={size} viewBox="0 0 23 23" aria-label="Microsoft" role="img" className={mono ? "mark-mono" : undefined}>
        {sq.map(([c, d]) => <path key={d} d={d} fill={mono ? "currentColor" : `#${c}`} style={mono ? v(`#${c}`) : undefined} />)}
      </svg>
    );
  }
  const s = SIMPLE[name];
  if (s) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" role="img" aria-label={s.title} className={mono ? "mark-mono" : undefined}>
        <path d={s.path} fill={mono ? "currentColor" : `#${s.hex}`} style={mono ? v(brand(s.hex)) : undefined} />
      </svg>
    );
  }
  const f = FILES[name];
  if (!f) {
    const label = LABELS[name] ?? name;
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" role="img" aria-label={label} className={mono ? "mark-mono" : undefined}>
        <circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <text x="12" y="15.6" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor" fontFamily="var(--font-display), sans-serif">{label.slice(0, 2)}</text>
      </svg>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={f.includes(".") ? `/logos/${f}` : `/logos/${f}.svg`} alt={LABELS[name] ?? name} width={size} height={size} className={mono ? "mark-mono-img" : undefined} />;
}

/* White chip with logo + optional label */
export function LogoChip({ name, label = true, size = 28 }: { name: string; label?: boolean; size?: number }) {
  return (
    <span className="inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-[#111] shadow-[0_1px_0_rgba(0,0,0,0.04)]">
      <Mark name={name} size={size} />
      {label ? <span className="whitespace-nowrap text-sm font-semibold">{LABELS[name] ?? name}</span> : null}
    </span>
  );
}
