import Image from "next/image";
import ThemeToggle from "@/components/ThemeToggle";

const experience: {
  role: string;
  place: string;
  period: string;
  note?: string;
  body: string;
  links?: { label: string; href: string }[];
}[] = [
  {
    role: "Software Engineer",
    place: "Medco E&P Indonesia",
    period: "Jun 2024 - Present",
    note: "Contract through Kairos Utama Indonesia",
    body:
      "I build and maintain internal web applications in C# and .NET for HR, finance, maintenance, and HSE teams. That covers more than ten approval-workflow applications built end to end on ASP.NET MVC, WCF services, and SQL Server, and more than 15 legacy WebForms and VB.NET applications migrated to ASP.NET MVC. I rewrote the stored procedures behind a report export and cut its run time by 80 to 85%, and took a 10,000-row export from about 40,000 queries to 3. I built LLM document extraction for invoices and scanned documents with the OpenAI API, Azure AI, and OCR, where parallel processing brought a 100-file batch under two minutes, and an internal chat assistant with tool calling. I also built the project templates the team's new applications start from, ported them and the shared libraries from .NET Framework 4.8 to .NET 8 and .NET 10, and containerized applications with Docker for Kubernetes deployment through Azure DevOps pipelines with unit tests and SonarQube checks. Other work includes a scheduling optimizer for logistics operations (beam search, 2-opt, bin packing), two internal sessions on AI coding agents, and coaching two developers through legacy migrations.",
  },
  {
    role: "Full Stack Engineer (Freelance)",
    place: "Waste4Change",
    period: "May 2026 - Sep 2026",
    body:
      "I built the frontend and backend of a client-facing web dashboard with Nuxt 4, Vue 3, TypeScript, Tailwind CSS, and Laravel, and delivered it through QA and UAT to production.",
  },
  {
    role: "Research Assistant",
    place: "University of Central Florida (remote)",
    period: "Nov 2022 - May 2024",
    body:
      "I worked with Prof. Yan Solihin's group under the Garuda ACE program on fault protection for deep neural networks. I studied how memory bit flips degrade DNN accuracy and co-authored NAPER, a fault-protection method for real-time networks on resource-constrained devices; the paper reports 40% faster inference and 4.2% higher accuracy than TMR-based protection. I also co-authored a work-in-progress paper on integrity protection for encrypted DNN inference.",
    links: [
      { label: "NAPER paper", href: "https://ieeexplore.ieee.org/abstract/document/11116827/" },
      { label: "NAPER code", href: "https://github.com/ARPERS/NAPER" },
    ],
  },
  {
    role: "Laboratory Assistant",
    place: "IoT Laboratory, Telkom University",
    period: "May 2023 - Jan 2024",
    body:
      "I ran the lab's NodeMCU study group and wrote its tutorials, and managed lab finances as treasurer.",
  },
  {
    role: "Data Collection Analyst (Internship)",
    place: "Telkom University",
    period: "Jul 2023 - Aug 2023",
    body:
      "I wrote a Python and Selenium scraper to collect alumni career data, cleaned the data, built dashboards of employment trends, and presented the analysis to university leadership.",
  },
];

const publications = [
  {
    title: "NAPER: Fault Protection for Real-Time Resource-Constrained Deep Neural Networks",
    venue: "IEEE IOLTS",
    year: "2025",
    href: "https://ieeexplore.ieee.org/abstract/document/11116827/",
  },
  {
    title: "Beyond Benchmarks: Assessing Knowledge Graph Completion Methods on Non-Benchmark Employee Data",
    venue: "IEEE ICoDSA",
    year: "2024",
    href: "https://ieeexplore.ieee.org/abstract/document/10652136/",
  },
  {
    title: "Public Transportation Ontology-Based Question Answering System in Bandung City using Naïve Bayes via Telegram Bot",
    venue: "IEEE ICoDSA",
    year: "2024",
    href: "https://ieeexplore.ieee.org/abstract/document/10652020/",
  },
  {
    title: "Waiting Period Prediction of Telkom University Student Alumni Using K-Nearest Neighbor and Naïve Bayes",
    venue: "IEEE ICoDSA",
    year: "2024",
    href: "https://ieeexplore.ieee.org/abstract/document/10652228/",
  },
  {
    title: "Comparative Analysis of Transformer Models in Object Detection and Relationship Determination on COCO Dataset",
    venue: "Jurnal Media Informatika Budidarma",
    year: "2024",
    href: "https://ejurnal.stmik-budidarma.ac.id/index.php/mib/article/view/7158/3764",
  },
  {
    title: "A Deep Dive into Electra: Transfer Learning for Fine-Grained Text Classification on SST-2",
    venue: "IEEE ISRITI",
    year: "2023",
    href: "https://ieeexplore.ieee.org/abstract/document/10467579/",
  },
  {
    title: "Integrity Protection for Encrypted DNN Inference",
    venue: "STAIRS, work in progress",
    year: "2023",
    href: "https://ecai2023.eu/conf-data/ecai2023/files/STAIRS/stairs2023_09.pdf",
  },
];

const education = [
  {
    title: "BSc in Informatics, Telkom University",
    detail: "GPA 3.94 / 4.00",
    year: "2020 - 2024",
  },
  {
    title: "Top 4 Best Paper Award",
    detail: "International Conference on Data Science and Its Applications (ICoDSA)",
    year: "2024",
  },
  {
    title: "Garuda Academic Research and Excellence (ACE) Award",
    detail: "Ministry of Education, Culture, Research, and Technology, Republic of Indonesia",
    year: "2022",
  },
];

const contact = [
  { label: "aryafikriansyah@gmail.com", href: "mailto:aryafikriansyah@gmail.com" },
  { label: "linkedin.com/in/arya-fikriansyah", href: "https://www.linkedin.com/in/arya-fikriansyah" },
  { label: "github.com/aryafikriii", href: "https://github.com/aryafikriii" },
];

const link = "underline decoration-muted underline-offset-4 transition-colors hover:decoration-ink";
const navLink = "inline-flex min-h-11 items-center underline-offset-4 hover:underline";

function Section({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-label`}
      className="reveal grid gap-6 border-t border-rule py-12 md:grid-cols-[11rem_1fr] md:gap-8 md:py-16"
    >
      <h2
        id={`${id}-label`}
        className="text-xs font-medium uppercase tracking-[0.18em] text-muted"
      >
        {label}
      </h2>
      <div>{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="mx-auto max-w-4xl px-5 sm:px-8">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-bg focus:px-3 focus:py-2"
      >
        Skip to content
      </a>

      <header className="flex flex-wrap items-center justify-between gap-x-8 py-4 text-sm">
        <span className="font-medium uppercase tracking-[0.18em]">Arya Fikriansyah</span>
        <nav aria-label="Sections" className="flex flex-wrap items-center gap-x-6">
          <a href="#experience" className={navLink}>
            Experience
          </a>
          <a href="#publications" className={navLink}>
            Publications
          </a>
          <a href="#contact" className={navLink}>
            Contact
          </a>
          <ThemeToggle />
        </nav>
      </header>

      <main id="main">
        <section className="grid gap-10 pb-14 pt-8 md:grid-cols-[1fr_14rem] md:items-end md:gap-12 md:pb-20 md:pt-16">
          <div>
            <h1 className="rise text-[clamp(1.75rem,5.2vw,3rem)] font-medium uppercase leading-[1.15] tracking-[0.12em]">
              Muhammad Arya Fikriansyah
            </h1>
            <div aria-hidden="true" className="draw mt-7 h-px w-24 bg-ink [--i:2]" />
            <p className="rise mt-7 text-sm tracking-[0.14em] text-muted [--i:3]">
              Software Engineer · .NET · AI Engineer
            </p>
            <p className="rise mt-6 max-w-xl hyphens-auto text-justify text-lg leading-relaxed [--i:4]">
              I build internal business applications at Medco E&amp;P Indonesia, mostly in C# and
              .NET, and add LLM features to them where they remove manual work. Before that I did
              research on fault protection for deep neural networks.
            </p>
          </div>
          <Image
            src="/profile.jpg"
            alt="Portrait of Muhammad Arya Fikriansyah"
            width={640}
            height={800}
            priority
            className="rise w-40 grayscale [--i:5] md:w-full"
          />
        </section>

        <Section id="experience" label="Experience">
          <ul className="space-y-9">
            {experience.map((item) => (
              <li key={item.role + item.place}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="font-medium">
                    {item.role}, {item.place}
                  </h3>
                  <p className="text-sm text-muted">{item.period}</p>
                </div>
                {item.note && <p className="mt-1 text-sm text-muted">{item.note}</p>}
                <p className="mt-3 hyphens-auto text-justify leading-relaxed text-muted">{item.body}</p>
                {item.links && (
                  <p className="mt-1 flex gap-6 text-sm">
                    {item.links.map((l) => (
                      <a key={l.href} href={l.href} className={`${navLink} ${link}`}>
                        {l.label}
                      </a>
                    ))}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="publications" label="Publications">
          <ul className="space-y-3">
            {publications.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={`${link} inline-block py-2.5 leading-relaxed`}>
                  {item.title}
                </a>
                <p className="-mt-1 text-sm text-muted">
                  {item.venue}, {item.year}
                </p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="education" label="Education and awards">
          <ul className="space-y-6">
            {education.map((item) => (
              <li key={item.title}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="font-medium">{item.title}</h3>
                  <p className="text-sm text-muted">{item.year}</p>
                </div>
                <p className="mt-1 text-sm text-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" label="Contact">
          <ul>
            {contact.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={`${navLink} ${link} break-all`}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </main>
    </div>
  );
}
