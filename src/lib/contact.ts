/*
  Contact form topics. The API accepts only these (anything else becomes "Something else"),
  and each page shows the subset that fits it.
  Any link to "#contact" or "#contact-<key>" opens the lead pop-up (src/components/LeadModal.tsx)
  with that topic picked, e.g. "#contact-speak". The links are shareable:
  yatharthchauhan.me/training#contact-sponsor opens the form ready to send.
*/
export const TOPICS = [
  "A project",
  "Invite me to speak",
  "Training for my team",
  "Corporate event",
  "Sponsorship",
  "Consulting",
  "Interview prep",
  "Certification prep",
  "Personal brand",
  "YouTube sponsorship",
  "Something else",
] as const;
export type Topic = (typeof TOPICS)[number];

/* short keys for "#contact-<key>" links */
export const TOPIC_KEYS: Record<string, Topic> = {
  project: "A project",
  speak: "Invite me to speak",
  training: "Training for my team",
  event: "Corporate event",
  sponsor: "Sponsorship",
  consulting: "Consulting",
  interview: "Interview prep",
  prep: "Certification prep",
  brand: "Personal brand",
  youtube: "YouTube sponsorship",
  other: "Something else",
};

export const DEFAULT_TOPICS: Topic[] = ["A project", "Training for my team", "Personal brand", "YouTube sponsorship", "Something else"];
export const TRAINING_TOPICS: Topic[] = ["Invite me to speak", "Training for my team", "Corporate event", "Sponsorship", "Interview prep", "Something else"];

/* the chips the pop-up shows on each page (Shell world); the first one is picked by default */
export const WORLD_TOPICS: Record<string, Topic[]> = {
  home: ["A project", "Training for my team", "Invite me to speak", "Consulting", "Personal brand", "Something else"],
  business: ["A project", "Consulting", "Something else"],
  developer: ["A project", "Consulting", "Training for my team", "Something else"],
  design: ["A project", "Consulting", "Something else"],
  speaking: TRAINING_TOPICS,
  youtube: ["YouTube sponsorship", "Invite me to speak", "Something else"],
  brand: ["Personal brand", "Something else"],
  free: ["Something else", "Certification prep", "Training for my team"],
  tools: ["Certification prep", "Interview prep", "Training for my team", "Something else"],
  gallery: ["Invite me to speak", "Corporate event", "Sponsorship", "Something else"],
  art: ["Something else"],
  work: ["A project", "Consulting", "Something else"],
};

/* pop-up copy per topic */
export const TOPIC_COPY: Record<Topic, { title: string; line: string; placeholder: string }> = {
  "A project": { title: "Tell me about your project", line: "What you're building, where it stands and when you need it.", placeholder: "The idea, the stage and the deadline" },
  "Invite me to speak": { title: "Invite me to speak", line: "College, meetup, conference or company event.", placeholder: "Date, place, audience size and the topic" },
  "Training for my team": { title: "Plan a training", line: "Workshops and training on AWS, Azure, DevOps and AI.", placeholder: "Team size, current stack and what they should learn" },
  "Corporate event": { title: "Bring me to your event", line: "Keynote, panel, workshop or a hands-on session.", placeholder: "Event, date, audience and the format you have in mind" },
  Sponsorship: { title: "Sponsor a session", line: "Talks, workshops and community events on cloud and AI.", placeholder: "Your brand, what you'd like to sponsor and when" },
  Consulting: { title: "Get a second opinion", line: "Cloud, AI and DevOps decisions, architecture and cost.", placeholder: "What you're deciding and what's in the way" },
  "Interview prep": { title: "Prepare for an interview", line: "Cloud, DevOps and AI roles.", placeholder: "The role, the company and your interview date" },
  "Certification prep": { title: "Plan your certification", line: "Tell me the exam and how much time you have. I'll tell you what to skip.", placeholder: "The exam, your experience and your exam date" },
  "Personal brand": { title: "Grow your personal brand", line: "LinkedIn, YouTube, Instagram and X.", placeholder: "Your profiles and where you want to be in six months" },
  "YouTube sponsorship": { title: "Get the media kit", line: "Tell me about your product. I'll send rates, formats and recent channel numbers within two working days.", placeholder: "Your product, the format and your timeline" },
  "Something else": { title: "Send me a message", line: "It goes straight to my inbox.", placeholder: "What do you have in mind?" },
};
