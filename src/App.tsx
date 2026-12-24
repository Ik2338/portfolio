import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Check, Database, Download, GraduationCap, Github, Layers, Linkedin, Mail, Terminal, Workflow } from "lucide-react";
import { education, profile, projects, skills } from "./data";

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`transition duration-500 motion-reduce:transition-none ${on ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"} ${className}`}>
      {children}
    </div>
  );
}

function Chip({ children }: { children: ReactNode }) {
  return <span className="rounded-full bg-lilac px-3 py-1 text-sm font-medium text-brand2">{children}</span>;
}

function Section({ id, title, lead, white, children }: { id: string; title: string; lead?: string; white?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={`py-20 ${white ? "bg-white" : ""}`}>
      <div className="mx-auto max-w-5xl px-5">
        <Reveal>
          <h2 className="font-display text-3xl font-semibold md:text-4xl">{title}</h2>
          {lead && <p className="mb-10 mt-2 max-w-xl text-muted">{lead}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

function Header() {
  const links: [string, string][] = [["about", "À propos"], ["skills", "Compétences"], ["projects", "Projets"], ["education", "Formation"]];
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
        <a href="#top" className="font-display text-xl font-semibold">{profile.name}</a>
        <nav aria-label="Navigation principale" className="flex items-center gap-6 text-sm">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="hidden text-muted transition-colors hover:text-brand md:inline">{label}</a>
          ))}
          <a href="#contact" className="rounded-full bg-brand px-4 py-2 font-medium text-white transition-colors hover:bg-brand2">Contact</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <div id="top" className="relative overflow-hidden bg-gradient-to-br from-blush via-paper to-lilac">
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-5 py-20 md:grid-cols-[1.1fr_.9fr] md:py-28">
        <div>
          <h1 className="font-display text-5xl font-semibold leading-tight md:text-7xl">{profile.name}</h1>
          <p className="mt-4 text-lg font-medium text-brand2">{profile.role}</p>
          <p className="mt-5 max-w-md text-muted">
            Étudiante ingénieure en génie logiciel, je conçois et développe des applications web et mobiles. Je recherche un stage de fin d’études (PFE) pour contribuer à des projets concrets.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 font-medium text-white transition hover:-translate-y-0.5 hover:bg-brand2">
              <Layers size={18} /> Voir mes projets
            </a>
            <a href={profile.cv} download className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-white px-6 py-3 font-medium text-brand2 transition hover:-translate-y-0.5 hover:border-brand">
              <Download size={18} /> Télécharger mon CV
            </a>
          </div>
        </div>
        <div aria-hidden="true" className="rounded-2xl border border-line bg-white p-6 font-mono text-sm leading-7 shadow-[0_24px_60px_-20px_rgba(91,91,214,.35)]">
          <div className="mb-3 flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-rose/70" /><i className="h-2.5 w-2.5 rounded-full bg-lilac" /><i className="h-2.5 w-2.5 rounded-full bg-lilac" /></div>
          <p><span className="text-brand">const</span> ikram = {"{"}</p>
          <p className="pl-4">role: <span className="text-rose">"Ingénieure logiciel"</span>,</p>
          <p className="pl-4">école: <span className="text-rose">"ILISI · FSTM"</span>,</p>
          <p className="pl-4">stack: [<span className="text-rose">"Spring Boot"</span>, <span className="text-rose">"NestJS"</span>,</p>
          <p className="pl-8"><span className="text-rose">"Next.js"</span>, <span className="text-rose">"React Native"</span>],</p>
          <p className="pl-4">recherche: <span className="text-rose">"Stage PFE"</span></p>
          <p>{"};"}<span className="ml-1 inline-block h-4 w-2 animate-pulse bg-brand align-middle" /></p>
        </div>
      </div>
    </div>
  );
}

function About() {
  const interests = [[Layers, "Développement Full-Stack"], [Workflow, "Conception logicielle"], [Database, "Bases de données"], [Terminal, "Ingénierie informatique"]] as const;
  return (
    <Section id="about" title="À propos">
      <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
        <Reveal className="max-w-lg space-y-4">
          <p>Je suis en 3<sup>e</sup> année du cycle d’ingénieur en Génie Logiciel et Intégration des Systèmes Informatiques (ILISI) à la Faculté des Sciences et Techniques de Mohammedia, après un DEUST en Mathématiques, Informatique et Physique obtenu avec mention Bien.</p>
          <p>J’aime transformer une idée en application qui fonctionne, de la conception jusqu’aux tests. Mon objectif : un stage de PFE en développement logiciel, pour mettre mes compétences au service d’un vrai produit.</p>
        </Reveal>
        <div className="grid gap-3">
          {interests.map(([Icon, label]) => (
            <Reveal key={label}>
              <div className="flex items-center gap-4 rounded-2xl border border-line bg-white px-5 py-4">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-blush text-rose"><Icon size={20} /></span>{label}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" white title="Compétences techniques" lead="Les technologies que j’utilise dans mes projets.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(({ title, icon: Icon, items }) => (
          <Reveal key={title} className="h-full">
            <div className="h-full rounded-2xl border border-line bg-paper p-6">
              <h3 className="mb-4 flex items-center gap-3 font-display text-lg font-semibold">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-blush text-rose"><Icon size={18} /></span>{title}
              </h3>
              <div className="flex flex-wrap gap-2">{items.map((s) => <Chip key={s}>{s}</Chip>)}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" title="Projets" lead="Des projets académiques, de l’idée au code testé.">
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <Reveal key={p.name} className="h-full">
            <article className="flex h-full flex-col gap-4 rounded-2xl border border-line bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-brand/50 hover:shadow-[0_18px_40px_-24px_rgba(91,91,214,.5)]">
              <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
              <p className="text-muted">{p.desc}</p>
              <ul className="space-y-1.5">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5"><Check size={18} className="mt-1 flex-none text-rose" />{f}</li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-2 pt-2">{p.tech.map((t) => <Chip key={t}>{t}</Chip>)}</div>
              {p.github && (
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium text-brand2 hover:underline"><Github size={18} /> Code sur GitHub</a>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" white title="Formation" lead="Mon parcours à la Faculté des Sciences et Techniques de Mohammedia.">
      <ol className="max-w-2xl border-l-2 border-line pl-8">
        {education.map((e) => (
          <li key={e.title} className="relative pb-9 last:pb-0">
            <span className="absolute -left-[2.6rem] top-1 grid h-5 w-5 place-items-center rounded-full border-4 border-white bg-rose" />
            <Reveal>
              <time className="text-sm font-medium text-brand2">{e.period}</time>
              <h3 className="mt-1 flex gap-2 font-display text-xl font-semibold"><GraduationCap className="mt-1 flex-none text-brand" size={20} />{e.title}</h3>
              <p className="mt-1 text-muted">{e.place}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Contact() {
  const [note, setNote] = useState("");
  const submit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const f = new FormData(ev.currentTarget);
    const subject = encodeURIComponent(`Opportunité de stage PFE – ${f.get("name")}`);
    const body = encodeURIComponent(`${f.get("message")}\n\n${f.get("name")} (${f.get("email")})`);
    setNote("Votre application de messagerie s’ouvre : envoyez le message pour le transmettre.");
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };
  const field = "w-full rounded-xl border border-line bg-white px-4 py-3 outline-none transition focus:border-brand";
  const link = "flex items-center gap-4 rounded-2xl border border-line bg-white px-5 py-4 transition hover:border-brand";
  return (
    <section id="contact" className="bg-gradient-to-br from-blush via-paper to-lilac py-20">
      <div className="mx-auto max-w-5xl px-5">
        <Reveal>
          <h2 className="font-display text-3xl font-semibold md:text-4xl">Contact</h2>
          <p className="mb-10 mt-2 max-w-xl text-muted">Vous recrutez pour un stage de PFE en développement logiciel ? Écrivez-moi, je réponds avec plaisir.</p>
        </Reveal>
        <div className="grid gap-10 md:grid-cols-2">
          <div className="grid content-start gap-3">
            <a className={link} href={`mailto:${profile.email}`}><Mail className="text-rose" size={20} />{profile.email}</a>
            <a className={link} href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin className="text-rose" size={20} />LinkedIn</a>
            <a className={link} href={profile.github} target="_blank" rel="noopener noreferrer"><Github className="text-rose" size={20} />GitHub</a>
          </div>
          <form onSubmit={submit} className="grid gap-4">
            <label className="grid gap-1.5 text-sm font-medium">Nom<input name="name" required autoComplete="name" className={field} /></label>
            <label className="grid gap-1.5 text-sm font-medium">Email<input name="email" type="email" required autoComplete="email" className={field} /></label>
            <label className="grid gap-1.5 text-sm font-medium">Message<textarea name="message" required rows={5} className={field} /></label>
            <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 font-medium text-white transition hover:bg-brand2"><Mail size={18} /> Envoyer le message</button>
            <p role="status" className="min-h-6 text-sm text-brand2">{note}</p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <footer className="border-t border-line bg-white py-6 text-center text-sm text-muted">© 2026 {profile.name} · Casablanca, Maroc</footer>
    </>
  );
}
