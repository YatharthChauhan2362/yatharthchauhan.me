/*
  /tools: how Yatharth would prepare for each Kubernetes and DevOps goal, with the exact
  KodeKloud page for every step. Links go through Awin (publisher 3138796, KodeKloud
  merchant 35441, 79 day cookie, deep linking allowed).
  clickref=website keeps sales from this site apart from the same link on LinkedIn,
  YouTube, X or the blog. clickref2 names the goal and step, so Awin reports show which
  one sells. All URLs checked on kodekloud.com on 2026-11-12.
*/
const AWIN_PUBLISHER = "3138796";
const KODEKLOUD = "35441";

/* Awin tracking link for a merchant page; `where` lands in clickref2. */
export const awin = (merchant: string, url: string, where: string) =>
  `https://www.awin1.com/cread.php?awinmid=${merchant}&awinaffid=${AWIN_PUBLISHER}&clickref=website&clickref2=${encodeURIComponent(where)}&ued=${encodeURIComponent(url)}`;

export const kk = (path: string, where: string) => awin(KODEKLOUD, `https://kodekloud.com${path}`, where);

/* KodeKloud's current sale, from the banner on kodekloud.com (checked 2026-11-12).
   The page hides it after `ends`. Replace or set to null when it changes. */
export const kodekloudSale: { name: string; offer: string; ends: string; href: string } | null = {
  name: "Early Black Friday sale",
  offer: "up to 50% off",
  ends: "2026-11-19T04:00:00Z",
  href: kk("/pricing", "sale-pricing"),
};

export type PrepStep = { title: string; body: string; cta: string; href: string; free?: boolean };
export type PrepGoal = { id: string; label: string; q: string; mark: string; intro: string; steps: PrepStep[] }; // q: the question for FAQ schema

export const prepGoals: PrepGoal[] = [
  {
    id: "start",
    q: "Where should I start with Kubernetes?",
    label: "New to Kubernetes",
    mark: "kubernetes",
    intro: "Don't start with a certification. Get comfortable with Linux and containers first, then Kubernetes makes sense.",
    steps: [
      { title: "Linux basics", body: "Files, permissions, processes. You'll use all of it on every exam.", cta: "Linux basics course", href: kk("/courses/the-linux-basics-course", "start-linux") },
      { title: "Kubernetes from zero", body: "Pods, deployments and services, with labs after every lesson.", cta: "Kubernetes for beginners", href: kk("/courses/kubernetes-for-the-absolute-beginners-hands-on-tutorial", "start-k8s") },
      { title: "Break a real cluster", body: "A free playground in the browser. Nothing to install.", cta: "Open a free playground", href: kk("/playgrounds/playground-kubernetes-multi-cluster", "start-playground"), free: true },
    ],
  },
  {
    id: "cka",
    q: "How should I prepare for the CKA exam?",
    label: "CKA",
    mark: "kubernetes",
    intro: "The CKA is hands-on: you fix live clusters in a terminal against the clock. Practice speed matters as much as theory.",
    steps: [
      { title: "The CKA course", body: "Goes through the exam topics one by one, each followed by a lab.", cta: "CKA course", href: kk("/courses/cka-certification-course-certified-kubernetes-administrator", "cka-course") },
      { title: "Daily reps", body: "Spin up a cluster and repeat the tasks until kubectl is muscle memory.", cta: "Free Kubernetes playground", href: kk("/playgrounds/playground-kubernetes-multi-cluster", "cka-playground"), free: true },
      { title: "The full path", body: "Everything KodeKloud has for CKA, in order.", cta: "CKA learning path", href: kk("/learning-path/cka", "cka-path") },
    ],
  },
  {
    id: "ckad",
    q: "How should I prepare for the CKAD exam?",
    label: "CKAD",
    mark: "kubernetes",
    intro: "CKAD is for people who ship apps on Kubernetes. Same terminal format as CKA, with more on pods, config and probes.",
    steps: [
      { title: "The CKAD course", body: "Built around the exam topics, with labs for each.", cta: "CKAD course", href: kk("/courses/certified-kubernetes-application-developer-ckad", "ckad-course") },
      { title: "Practice on a cluster", body: "Write YAML fast, then do it again without looking.", cta: "Free Kubernetes playground", href: kk("/playgrounds/playground-kubernetes-multi-cluster", "ckad-playground"), free: true },
      { title: "The full path", body: "Every CKAD course and lab in one place.", cta: "CKAD learning path", href: kk("/learning-path/ckad", "ckad-path") },
    ],
  },
  {
    id: "cks",
    q: "How should I prepare for the CKS exam?",
    label: "CKS",
    mark: "kubernetes",
    intro: "You need an active CKA before you can book CKS. Do CKA first, then come back here.",
    steps: [
      { title: "The CKS course", body: "Cluster hardening, supply chain and runtime security, with labs.", cta: "CKS course", href: kk("/courses/certified-kubernetes-security-specialist-cks", "cks-course") },
      { title: "The full path", body: "The CKS courses and labs in order.", cta: "CKS learning path", href: kk("/learning-path/cks", "cks-path") },
    ],
  },
  {
    id: "kcsa",
    q: "How should I prepare for the KCSA exam?",
    label: "KCSA",
    mark: "kubernetes",
    intro: "KCSA is multiple choice, so it's a good first security exam before the hands-on CKS.",
    steps: [
      { title: "The KCSA course", body: "Kubernetes and cloud native security basics.", cta: "KCSA course", href: kk("/courses/kubernetes-and-cloud-native-security-associate-kcsa", "kcsa-course") },
      { title: "All five exams", body: "Pass CKA, CKAD, CKS, KCNA and KCSA to become a Kubestronaut.", cta: "Kubestronaut path", href: kk("/learning-path/kubestronaut", "kcsa-kubestronaut") },
    ],
  },
  {
    id: "devops",
    q: "How should I start learning DevOps?",
    label: "DevOps",
    mark: "docker",
    intro: "Learn DevOps by doing small real tasks every day. Start free and see if the habit sticks.",
    steps: [
      { title: "100 Days of DevOps", body: "One hands-on task a day. Free.", cta: "Start the challenge", href: kk("/100-days-of-devops", "devops-100days"), free: true },
      { title: "Docker first", body: "Containers come before Kubernetes, CI/CD and everything else.", cta: "Docker for beginners", href: kk("/courses/docker-training-course-for-the-absolute-beginner", "devops-docker") },
      { title: "The full path", body: "Git, Docker, Terraform, Ansible and more, in order.", cta: "DevOps learning path", href: kk("/learning-path/devops", "devops-path") },
    ],
  },
];
