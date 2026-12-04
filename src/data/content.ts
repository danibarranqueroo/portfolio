import type { Lang } from '../i18n/ui';

/**
 * Placeholder site content, one entry per locale.
 *
 * Anything in [BRACKETS] is a real fact still to be supplied. Nothing here is
 * invented about Dani's history — that is deliberate, so no fabricated claim
 * can survive into the published site by accident.
 *
 * This module is temporary scaffolding for reviewing the design. When real CV
 * data arrives it moves into a Zod-validated content collection under
 * src/content/cv/, which the CV page and the PDF both render from.
 */

export interface Impact {
  metric: string;
  /** Accepts inline `**bold**` and `[label](url)`; see lib/inline. */
  text: string;
}
export interface Role {
  company: string;
  meta: string;
  impacts: Impact[];
  tags: string[];
}
export interface Quote {
  text: string;
  name: string;
  role: string;
}
export interface Row {
  k: string;
  v: string;
}
/**
 * A project row, which may point at its source, or at its site when the
 * source is not public yet.
 *
 * Its own type rather than an optional field on Row: six other sections use
 * Row, and none of them has anything to link to.
 */
export interface ProjectItem extends Row {
  repo?: string;
}

interface PageCopy {
  eyebrow: string;
  title: string;
  lede: string;
}

export interface Links {
  github: string;
  linkedin: string;
  email: string;
}

/**
 * One CV entry: a job, a degree or a project.
 *
 * `meta` and `bullets` accept inline `**bold**` and `[label](url)`, rendered
 * by lib/inline. `title` and `sub` are plain text.
 */
export interface CvEntry {
  title: string;
  /** Next to the title on the same line: the role, the degree, the stack. */
  sub?: string;
  /** Italic line under the title: what the company is, where, promotions. */
  meta?: string;
  /** Right-aligned on the same line as the title. */
  dates?: string;
  bullets?: string[];
}

/**
 * The CV is written separately from the site copy, not derived from it.
 * A CV bullet and a paragraph of prose have different jobs. The cost is two
 * sets of copy to keep true; the benefit is that neither is a compromise.
 *
 * Sections render in a fixed order: summary, experience, projects, skills,
 * achievements, education. `summary`, skill values and achievements accept
 * the same inline markup as CvEntry bullets.
 */
export interface CvContent {
  role: string;
  location: string;
  summary: string;
  experience: CvEntry[];
  projects: CvEntry[];
  skills: Row[];
  achievements: string[];
  education: CvEntry[];
}

export interface SiteContent {
  landing: PageCopy & { statement: string; now: Row[]; cta: string; note: string };
  about: PageCopy & { body: string[]; education: Row[]; note: string };
  experience: PageCopy & { roles: Role[]; oss: Row[]; speaking: Row[]; note: string };
  projects: PageCopy & { items: ProjectItem[]; note: string };
  recommendations: PageCopy & { quotes: Quote[]; note: string };
  contact: PageCopy & { channels: Row[]; note: string };
  footer: { rights: string; source: string };
  links: Links;
  cv: CvContent;
}

/** Computed at build time so the footer never goes quietly stale. */
const YEAR = new Date().getFullYear();

export const content: Record<Lang, SiteContent> = {
  en: {
    landing: {
      eyebrow: 'Cloud Security Engineer',
      title: 'Daniel\nBarranquero',
      lede: 'I build the providers and checks that let anyone audit the cloud they actually run on.',
      statement: 'Software engineering that secures the whole stack. SDK to UI, cloud to AI.',
      cta: 'Read the CV',
      now: [
        { k: 'Role', v: 'Building Lykoi, after more than two years at Prowler' },
        {
          k: 'Focus',
          v: 'Detection engineering, automated remediation and new providers end to end',
        },
        {
          k: 'Open source',
          v: 'Prowler, 528 merged contributions (267 PRs authored, 261 co-authored)',
        },
        { k: 'Based in', v: 'Granada, Spain' },
      ],
      note: '',
    },
    about: {
      eyebrow: 'About',
      title: 'Who I am',
      lede: 'I came to the cloud almost by accident, and stayed because every new provider is a whole system to take apart.',
      body: [
        'Hey there, I’m Dani. Software engineer, two years at Prowler and now building Lykoi. I am a graduate of the Universidad de Granada in Computer Engineering and Business Administration. Away from the screen: sport, coffee, watching football, video games, and the geekier end of film and television, from Marvel to Game of Thrones.',
        'Security interested me long before the cloud did. I took a Google Cloud course mostly out of curiosity, and it pulled me in. The offer from Prowler arrived just as I was finishing my degree, and that was when I found out this work genuinely excites me.',
        'I started by going deep on AWS, then opened out. I wrote new checks for AWS, Azure and GCP. I built the OpenStack and Okta providers end to end and co-built Vercel and MongoDB Atlas, so that anyone running on them can scan and secure them. For Microsoft 365 I built the Exchange Online, Defender for Office 365 and SharePoint services, and I reviewed and finished community providers like Huawei Cloud, Linode and E2E Cloud. 528 merged contributions to Prowler in all.',
        'The degree gave me the foundations I still use every day: Docker, cloud computing, web development, networking, and enough of the underlying systems to reason about what a service is really doing. The business half gave me something else entirely. It taught me to understand what a client actually needs, to weigh a feature against a SWOT analysis, to read a project as a business decision and not only a technical one, and to synthesise an argument and explain it. It means I am not only the person who writes the code, and I can be useful in rooms where that matters.',
        'I have also lived and studied in Annecy, in France, and Shrewsbury, in England. Being dropped somewhere you do not speak the language fluently teaches you to work things out and to get on with people quickly, which turns out to be most of what remote work asks of you. At Prowler I worked in English every day with an international team.',
        'What I want next is to go deeper into large-scale backend systems and cloud architecture.',
      ],
      education: [
        {
          k: '2019–2025',
          v: 'Dual degree in Computer Engineering and Business Administration, Universidad de Granada',
        },
        { k: '2023', v: 'Google Cloud Digital Leader learning path, four badges' },
      ],
      note: '',
    },
    experience: {
      eyebrow: 'Experience',
      title: 'What I’ve\nshipped',
      lede: 'For more than two years I worked on detection and remediation at Prowler, an open-source cloud security platform: the checks that find misconfigurations, the fixers that close them, and the providers that let people run them against whatever cloud they are actually on. Now I am building Lykoi.',
      roles: [
        {
          company: 'Lykoi',
          meta: 'Creator & Lead Developer · Sep 2026 – present · Open source (AGPL-3.0) · lykoi.app',
          impacts: [
            {
              metric: '4',
              text: 'Connectors, for Wazuh, Prowler, Trivy and Nuclei, with every finding normalised to OCSF.',
            },
            {
              metric: 'Rank',
              text: 'Findings correlated across hosts, identities and cloud resources, and grouped into ranked incidents with explained risk scores.',
            },
            {
              metric: 'API',
              text: 'One API behind the agent, the CLI, the portal and a read-only MCP server, so AI agents can work with the same incidents.',
            },
            {
              metric: 'OSS',
              text: 'Self-hosted, written in TypeScript, AGPL-3.0, built AI-first with coding agents. In development and not installable yet.',
            },
          ],
          tags: ['TypeScript', 'OCSF', 'MCP', 'Wazuh', 'Prowler', 'Trivy', 'Nuclei'],
        },
        {
          company: 'Prowler',
          meta: 'Cloud Security Engineer · Jun 2024 – Sep 2026 · Remote · Promoted from junior after seven months',
          impacts: [
            {
              metric: 'Lead',
              text: 'Led the Detection & Remediation team of four engineers: planned and split roadmap work, ran weekly dogfooding sessions using the product as a customer would, reviewed every change and unblocked the team.',
            },
            {
              metric: '140+',
              text: 'Security checks for AWS, Microsoft 365, Okta and OpenStack, mapped to CIS Benchmarks, DISA STIG and other compliance frameworks: encryption and key management, data exposure, IAM least privilege, logging, IMDSv2, GuardDuty and Amazon Bedrock guardrails.',
            },
            {
              metric: '36',
              text: '[Fixers](https://github.com/prowler-cloud/prowler/pulls?q=is%3Apr+is%3Amerged+author%3Adanibarranqueroo+fixer) that close critical AWS exposures with one command: public S3 buckets, public snapshots, internet-exposed ports, public Lambda, SQS, ECR and OpenSearch, and KMS keys scheduled for deletion.',
            },
            {
              metric: '2',
              text: 'Providers built end to end, [OpenStack](https://github.com/prowler-cloud/prowler/pull/9811) and [Okta](https://github.com/prowler-cloud/prowler/pull/11079), from the SDK through the checks, the Django REST API, the Next.js UI and the documentation. Co-built [Vercel](https://github.com/prowler-cloud/prowler/pull/10189) and MongoDB Atlas.',
            },
            {
              metric: 'Okta',
              text: 'Met customers such as Okta to solve production issues: shipped configurable API [throttling and retries](https://github.com/prowler-cloud/prowler/pull/11702) for their rate limits, and found and reported two bugs in Okta’s official Python SDK.',
            },
            {
              metric: 'M365',
              text: 'Made Microsoft 365 assessable beyond Graph, where key settings are only exposed through PowerShell: contributed to the Python–PowerShell bridge and built the [Exchange Online](https://github.com/prowler-cloud/prowler/pull/7408), Defender for Office 365 and SharePoint services, plus Entra ID checks.',
            },
            {
              metric: 'Graph',
              text: 'Led the Attack Paths redesign from dogfooding: a PoC presented to the CEO and principal engineer, then the [grouped graph UI](https://github.com/prowler-cloud/prowler/pull/12381), [pathfinding.cloud](https://github.com/prowler-cloud/prowler/pull/12237) privilege-escalation coverage in Neo4j/Cypher and the query developer guide.',
            },
            {
              metric: 'Secrets',
              text: 'Replaced the secrets-detection engine with [Kingfisher](https://github.com/prowler-cloud/prowler/pull/11694) across SDK and API, patched container [CVEs](https://github.com/prowler-cloud/prowler/pull/11592) found by Trivy and reviewed Renovate dependency updates before release.',
            },
            {
              metric: 'Prod',
              text: 'Joined product and roadmap meetings, redesigned check metadata so findings read clearly, defined happy paths for the Lighthouse AI agent, built the Jira integration, ran billing QA, and debugged production with Sentry and Grafana during releases and incidents.',
            },
            {
              metric: '528',
              text: 'Merged contributions, 267 PRs authored and 261 co-authored with teammates and the community. Reviewed and finished community providers (Huawei Cloud, Linode, E2E Cloud), triaged GitHub issues and Slack, and supported Prowler Cloud customers.',
            },
          ],
          tags: [
            'Python',
            'Django',
            'Celery',
            'PostgreSQL',
            'Neo4j',
            'Next.js',
            'AWS',
            'Microsoft 365',
            'pytest',
          ],
        },
      ],
      oss: [
        {
          k: 'Prowler',
          v: 'The open-source cloud security platform. Sixth of 398 contributors, with 528 merged contributions (267 PRs authored, 261 co-authored) across 15 providers, from the core SDK through the checks, the API, the web UI and the documentation.',
        },
        {
          k: 'pathfinding.cloud',
          v: 'Brought pathfinding.cloud’s AWS privilege-escalation research into Prowler as Attack Paths coverage, and linked every query back to its Prowler Hub page so a finding leads to an explanation.',
        },
        {
          k: 'okta-sdk-python',
          v: 'Two bugs found and reported upstream in Okta’s own Python SDK while building Prowler’s Okta provider: a validation error on lowercase policy constraint types, and a regex missing a quantifier that broke log stream listing. One is fixed.',
        },
      ],
      speaking: [
        {
          k: 'Hackén, Jaén',
          v: 'Speaker, two consecutive years, with talks and a CTF for attendees.',
        },
        {
          k: 'fwd:cloudsec',
          v: 'Attended, Berlin.',
        },
        {
          k: 'AWS re:Invent',
          v: 'Attended, Las Vegas.',
        },
        {
          k: 'RootedCON',
          v: 'Attended, Madrid.',
        },
      ],
      note: 'Every number here comes from the public repository and can be checked. Some of the work is not public, including features that came from enterprise customer requests and the internal support side, so these figures are a floor rather than a total.',
    },
    projects: {
      eyebrow: 'Projects',
      title: 'Things I\nbuilt',
      lede: 'Mostly things that started as a problem I had myself, and turned out not to be only mine.',
      items: [
        {
          k: 'Lykoi',
          v: 'An open-source (AGPL-3.0), self-hosted security platform in TypeScript, which I am building now. Its connectors pull in findings from Wazuh, Prowler, Trivy and Nuclei, normalise them to OCSF and correlate them into ranked incidents, with an MCP server so AI agents can work with them too. In development, and not installable yet.',
          repo: 'https://lykoi.app',
        },
        {
          k: 'Nubify',
          v: 'My final degree project: a Python CLI that lets someone start on AWS without the two fears that stop people, the fear of breaking something and the fear of the bill. It estimates real cost through the AWS Pricing API before anything is created. I wrote it because I had exactly that fear in my first months at Prowler.',
          repo: 'https://github.com/danibarranqueroo/Nubify',
        },
        {
          k: 'Detection proposals',
          v: '28 new-check proposals opened against Prowler, covering secrets left in Lambda layers, ECR images, Glue connections, CodePipeline definitions and SageMaker notebooks, plus Kubernetes hardening. Deciding what is worth detecting, not only implementing it.',
        },
        {
          k: 'This site',
          v: 'Built in the open: pinned dependencies with a seven-day release quarantine, a strict CSP, signed commits, and a security page that runs Prowler against its own repository and publishes what fails. More projects are coming; this page will grow.',
          repo: 'https://github.com/danibarranqueroo/portfolio',
        },
      ],
      note: '',
    },
    recommendations: {
      eyebrow: 'Recommendations',
      title: 'In other\npeople’s words',
      lede: 'Four people I worked with day to day at Prowler: the founder, the head of product and engineering, and two senior engineers.',
      quotes: [
        {
          text: 'He does more than make the code work. He reviews edge cases, considers the information users will see, and ensures that scan results do not expose sensitive data.',
          name: 'Toni de la Fuente',
          role: 'Founder and CEO, Prowler',
        },
        {
          text: 'He perfectly combines high technical rigor with excellent management skills. During his time on the team, he was undoubtedly our organizational pillar.',
          name: 'Pedro Miguel Díaz Peña',
          role: 'Head of Product & Engineering, Prowler',
        },
        {
          text: 'He caught issues in check metadata that could easily have gone unnoticed, which says a lot about how thorough he is in his work.',
          name: 'Adrián Peña',
          role: 'Senior Software Engineer',
        },
        {
          text: 'Good engineers are not the ones who try to solve everything alone. Dani knew when to dig into a problem himself and when to bring in someone with more context.',
          name: 'José Manuel Camacho Sosa',
          role: 'Senior Software Engineer',
        },
        {
          text: 'Daniel possessed the ability to understand how vulnerabilities could be chained together within a real infrastructure.',
          name: 'Pedro Miguel Díaz Peña',
          role: 'Head of Product & Engineering, Prowler',
        },
        {
          text: 'Even when discussing UX and UI, which were not his primary responsibilities, he would often have thoughtful observations and suggestions that brought a different perspective and added real value to the product.',
          name: 'Adrián Peña',
          role: 'Senior Software Engineer',
        },
        {
          text: 'For someone still relatively early in his career, Dani has already worked across an unusually broad range of responsibilities: cloud security, software engineering, backend development, open-source maintenance, community support, and release operations.',
          name: 'José Manuel Camacho Sosa',
          role: 'Senior Software Engineer',
        },
        {
          text: 'He has earned our trust through the quality and consistency of his work. I would gladly work with him again.',
          name: 'Toni de la Fuente',
          role: 'Founder and CEO, Prowler',
        },
      ],
      note: 'These are excerpts. All four letters exist in full, signed and dated. Ask me and I will send you any of them.',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Get in\ntouch',
      lede: 'Happy to hear about cloud security work, open source, or anything you think I would find interesting.',
      channels: [
        { k: 'Email', v: 'josedanielbarranqueroortigosa@gmail.com' },
        { k: 'GitHub', v: 'github.com/danibarranqueroo' },
        { k: 'LinkedIn', v: 'linkedin.com/in/danibarranquero' },
      ],
      note: '',
    },
    footer: { rights: `© ${YEAR} Daniel Barranquero`, source: 'Source' },
    links: {
      github: 'https://github.com/danibarranqueroo',
      linkedin: 'https://www.linkedin.com/in/danibarranquero',
      email: 'mailto:josedanielbarranqueroortigosa@gmail.com',
    },
    cv: {
      role: 'Cloud Security Engineer',
      location: 'Granada, Spain',
      summary:
        'Cloud security engineer with over two years at Prowler, the open-source cloud security platform (14.8k GitHub stars). I turn research on misconfigurations, data exposure and excessive permissions into tested detections and automated remediation across AWS, Azure, GCP, Microsoft 365, Okta and OpenStack, and I own features end to end: research, product design, Python SDK, Django API and Next.js UI. Led the Detection & Remediation team (4 engineers). Now building Lykoi, an open-source security platform.',
      experience: [
        {
          title: 'Lykoi',
          sub: 'Creator & Lead Developer',
          dates: 'Sep 2026 – Present',
          meta: 'Open source (AGPL-3.0) · TypeScript · [lykoi.app](https://lykoi.app)',
          bullets: [
            'Self-hosted security platform: pluggable connectors for Wazuh, Prowler, Trivy and Nuclei normalise findings to OCSF, correlate hosts, identities and cloud resources, and group them into ranked incidents with explained risk scores. One API behind the agent, CLI, portal and a read-only MCP server; built AI-first with coding agents.',
          ],
        },
        {
          title: 'Prowler',
          sub: 'Cloud Security Engineer',
          dates: 'Jun 2024 – Sep 2026',
          meta: 'Open-source cloud security platform (CSPM) · Remote, Spain · promoted from junior after seven months',
          bullets: [
            '**Team leadership.** Led the Detection & Remediation team (4 engineers): planned and split roadmap work, ran weekly dogfooding sessions using the product as a customer would, reviewed every change and unblocked the team.',
            '**Detection engineering.** Shipped 140+ security checks for AWS, Microsoft 365, Okta and OpenStack, mapped to CIS Benchmarks, DISA STIG and other compliance frameworks: encryption and key management (KMS, Redshift, RDS, Neptune, DynamoDB), data exposure, IAM least privilege, logging, IMDSv2, GuardDuty and Amazon Bedrock guardrails.',
            '**Automated remediation.** Built 36 [fixers](https://github.com/prowler-cloud/prowler/pulls?q=is%3Apr+is%3Amerged+author%3Adanibarranqueroo+fixer) that close critical AWS exposures with one command: public S3 buckets and ACLs, public RDS, EBS, Neptune and DocumentDB snapshots, internet-exposed ports, public Lambda, SQS, ECR, OpenSearch and AMIs, and KMS keys scheduled for deletion.',
            '**New providers, end to end.** Built the [OpenStack](https://github.com/prowler-cloud/prowler/pull/9811) provider (34 checks, multi-region; the open cloud behind many public and private clouds) and the [Okta](https://github.com/prowler-cloud/prowler/pull/11079) provider (DISA STIG checks) from SDK to Django REST API, Next.js UI and docs. Co-built the [Vercel](https://github.com/prowler-cloud/prowler/pull/10189) and MongoDB Atlas providers.',
            '**Customer-driven fixes.** Met customers such as Okta to solve production issues: shipped configurable API [throttling and retries](https://github.com/prowler-cloud/prowler/pull/11702) for their rate limits, and found and reported two bugs in Okta’s official Python SDK.',
            '**Microsoft 365 beyond Graph.** Helped make M365 assessable when key settings are only exposed through PowerShell and few tools covered it: contributed to the Python–PowerShell bridge and built the [Exchange Online](https://github.com/prowler-cloud/prowler/pull/7408), Defender for Office 365 and SharePoint services, plus Entra ID checks (admin MFA, cloud-only admins, app consent, guest access).',
            '**Attack Paths.** Led its redesign from weekly dogfooding sessions: PoC presented to the CEO and principal engineer, then shipped the [grouped graph UI](https://github.com/prowler-cloud/prowler/pull/12381), [pathfinding.cloud](https://github.com/prowler-cloud/prowler/pull/12237) privilege-escalation coverage in Neo4j/Cypher and the query developer guide.',
            '**Secrets and supply chain.** Replaced the secrets-detection engine with [Kingfisher](https://github.com/prowler-cloud/prowler/pull/11694) across SDK and API; patched container [CVEs](https://github.com/prowler-cloud/prowler/pull/11592) found by Trivy and reviewed Renovate dependency updates before release.',
            '**Product and platform.** Joined product and roadmap meetings; redesigned check metadata across AWS, Azure and M365 so findings read clearly in the product; defined happy paths for the Lighthouse AI agent; built the Jira integration, fixed API and Docker deployment issues (JWT keys under a non-root user), ran billing QA, and debugged production with Sentry and Grafana during releases and incidents.',
            '**Open source and customers.** Co-authored 261 merged PRs from teammates and the community on top of 267 of my own; reviewed and finished community providers (Huawei Cloud, Linode, E2E Cloud) and reviewed OCI, Alibaba Cloud, GitHub and Cloudflare; triaged GitHub issues and Slack; supported Prowler Cloud customers with access, scan scheduling, reports and invoices.',
          ],
        },
      ],
      projects: [
        {
          title: 'Nubify',
          sub: 'Python, AWS Pricing API',
          bullets: [
            'Final degree project: a CLI that estimates the real AWS cost of resources before they are created.',
          ],
        },
        {
          title: 'Personal site',
          sub: 'Astro, TypeScript, Cloudflare',
          bullets: [
            'Pinned dependencies behind a seven-day quarantine, strict CSP, signed commits and Prowler scanning its own repository.',
          ],
        },
      ],
      skills: [
        {
          k: 'Security',
          v: 'CSPM, detection engineering, automated remediation, IAM and privilege escalation, attack paths, secrets detection, vulnerability management, CIS Benchmarks, DISA STIG, NIST, ISO 27001',
        },
        {
          k: 'Cloud',
          v: 'AWS, Azure and Entra ID, Google Cloud, Microsoft 365, OpenStack, Okta, Vercel, MongoDB Atlas, Oracle Cloud',
        },
        { k: 'Languages', v: 'Python, TypeScript, PowerShell, SQL, Java, C/C++, Bash' },
        {
          k: 'Backend',
          v: 'Django REST Framework, Celery, PostgreSQL, Neo4j/Cypher, REST APIs, Next.js/React',
        },
        {
          k: 'Infrastructure',
          v: 'Docker, Kubernetes, Terraform, Linux, GitHub Actions, Trivy, Renovate, Sentry, Grafana',
        },
        {
          k: 'AI',
          v: 'AI-first development with Claude Code and Codex, shared agent skills, Prowler Studio, MCP',
        },
        { k: 'Spoken languages', v: 'Spanish (native), English (fluent, C1)' },
      ],
      achievements: [
        'Sixth of 398 contributors to Prowler: 528 merged contributions (267 PRs authored, 261 co-authored).',
        'Wrote Prowler’s [new-provider developer guide](https://github.com/prowler-cloud/prowler/pull/8430) and the Attack Paths query guide.',
        'Speaker at Hackén (Jaén) two consecutive years, with talks and a CTF for attendees. Attended AWS re:Invent, fwd:cloudsec and RootedCON.',
      ],
      education: [
        {
          title: 'Universidad de Granada',
          sub: 'Dual Degree in Computer Engineering and Business Administration',
          dates: '2019 – 2025',
        },
        {
          title: 'Google Cloud',
          sub: 'Digital Leader learning path',
          dates: '2023',
        },
      ],
    },
  },

  es: {
    landing: {
      eyebrow: 'Cloud Security Engineer',
      title: 'Daniel\nBarranquero',
      lede: 'Construyo los providers y los checks que permiten auditar y securizar cualquier cloud.',
      statement:
        'Ingeniero de software especializado en seguridad, desarrollando full-stack, IA y cloud.',
      cta: 'Ver el CV',
      now: [
        { k: 'Puesto', v: 'Construyendo Lykoi, tras más de dos años en Prowler' },
        {
          k: 'Enfoque',
          v: 'Detection engineering, remediación automática y providers nuevos end to end',
        },
        {
          k: 'Open source',
          v: 'Prowler, 528 contribuciones mergeadas (267 PRs propias y 261 como coautor)',
        },
        { k: 'Ubicación', v: 'Granada, España' },
      ],
      note: '',
    },
    about: {
      eyebrow: 'Sobre mí',
      title: 'Quién soy',
      lede: 'Llegué al cloud casi de casualidad y me quedé porque cada provider nuevo es un sistema entero que desmontar.',
      body: [
        'Hola, soy Dani. Ingeniero de software, dos años en Prowler y ahora construyendo Lykoi. Graduado en el Doble Grado de Ingeniería Informática y ADE por la Universidad de Granada. Fuera de la pantalla: deporte, café, fútbol, videojuegos y la parte más friki del cine y las series, de Marvel a Juego de Tronos.',
        'La seguridad me interesaba mucho antes que el cloud. Hice un curso de Google Cloud casi por curiosidad y me fue enganchando. Justo al terminar la carrera me llegó la oportunidad de entrar en Prowler, y ahí me di cuenta de que esto me gusta de verdad.',
        'Empecé a fondo con AWS y poco a poco me fui abriendo. Escribí checks nuevos para AWS, Azure y GCP. Construí los providers de OpenStack y Okta end to end y co-desarrollé los de Vercel y MongoDB Atlas, para que cualquiera que trabaje sobre ellos pueda escanearlos y securizarlos. En Microsoft 365 construí los servicios de Exchange Online, Defender for Office 365 y SharePoint, y revisé y terminé providers de la comunidad como Huawei Cloud, Linode y E2E Cloud. 528 contribuciones mergeadas en Prowler en total.',
        'La carrera me dio las bases que sigo usando a diario: Docker, cloud computing, desarrollo web, redes y lo suficiente de sistemas para entender qué hace de verdad un servicio por debajo. La parte de ADE me dio otra cosa distinta: entender qué necesita de verdad un cliente, valorar una feature con un DAFO, leer un proyecto como una decisión de negocio y no solo técnica, y saber resumir un argumento y defenderlo. Hace que no sea solo el que programa.',
        'También he vivido y estudiado en Annecy (Francia) y en Shrewsbury (Inglaterra). Que te suelten en un sitio donde no dominas el idioma te enseña a buscarte la vida y a entenderte rápido con la gente, que al final es buena parte de lo que pide trabajar en remoto. En Prowler trabajaba en inglés a diario con un equipo internacional.',
        'Lo siguiente que quiero es meterme a fondo en sistemas backend a gran escala y en arquitectura cloud.',
      ],
      education: [
        {
          k: '2019–2025',
          v: 'Doble Grado en Ingeniería Informática y ADE, Universidad de Granada',
        },
        { k: '2023', v: 'Google Cloud Digital Leader, cuatro badges' },
      ],
      note: '',
    },
    experience: {
      eyebrow: 'Experiencia',
      title: 'Lo que he\nconstruido',
      lede: 'Durante más de dos años trabajé en detección y remediación en Prowler, una plataforma open source de seguridad cloud: los checks que detectan malas configuraciones, los fixers que las corrigen y los providers que permiten ejecutarlos en cualquier cloud. Ahora estoy construyendo Lykoi.',
      roles: [
        {
          company: 'Lykoi',
          meta: 'Creador y desarrollador principal · sep. 2026 – actualidad · Open source (AGPL-3.0) · lykoi.app',
          impacts: [
            {
              metric: '4',
              text: 'Conectores, para Wazuh, Prowler, Trivy y Nuclei, con cada hallazgo normalizado a OCSF.',
            },
            {
              metric: 'Rank',
              text: 'Hallazgos correlacionados entre hosts, identidades y recursos cloud, y agrupados en incidentes priorizados con una puntuación de riesgo explicada.',
            },
            {
              metric: 'API',
              text: 'Una sola API detrás del agente, la CLI, el portal y un servidor MCP de solo lectura, para que los agentes de IA trabajen con los mismos incidentes.',
            },
            {
              metric: 'OSS',
              text: 'Self-hosted, escrito en TypeScript, AGPL-3.0 y desarrollado AI-first con agentes de código. En desarrollo y aún no instalable.',
            },
          ],
          tags: ['TypeScript', 'OCSF', 'MCP', 'Wazuh', 'Prowler', 'Trivy', 'Nuclei'],
        },
        {
          company: 'Prowler',
          meta: 'Cloud Security Engineer · jun. 2024 – sep. 2026 · En remoto · Ascendido desde junior a los siete meses',
          impacts: [
            {
              metric: 'Lead',
              text: 'Lideré el equipo de Detection & Remediation, de cuatro ingenieros: planificaba y repartía el trabajo del roadmap, organizaba sesiones semanales de dogfooding usando el producto como lo haría un cliente, revisaba cada cambio y desbloqueaba al equipo.',
            },
            {
              metric: '140+',
              text: 'Checks de seguridad para AWS, Microsoft 365, Okta y OpenStack, mapeados a CIS Benchmarks, DISA STIG y otros frameworks de compliance: cifrado y gestión de claves, exposición de datos, mínimo privilegio en IAM, logging, IMDSv2, GuardDuty y guardrails de Amazon Bedrock.',
            },
            {
              metric: '36',
              text: '[Fixers](https://github.com/prowler-cloud/prowler/pulls?q=is%3Apr+is%3Amerged+author%3Adanibarranqueroo+fixer) que cierran con un solo comando exposiciones críticas en AWS: buckets de S3 públicos, snapshots públicos, puertos expuestos a internet, Lambda, SQS, ECR y OpenSearch públicos, y claves de KMS programadas para borrado.',
            },
            {
              metric: '2',
              text: 'Providers construidos end to end, [OpenStack](https://github.com/prowler-cloud/prowler/pull/9811) y [Okta](https://github.com/prowler-cloud/prowler/pull/11079): del SDK a los checks, la API REST en Django, la UI en Next.js y la documentación. Co-desarrollé además los de [Vercel](https://github.com/prowler-cloud/prowler/pull/10189) y MongoDB Atlas.',
            },
            {
              metric: 'Okta',
              text: 'Me reuní con clientes como Okta para resolver problemas en producción: añadí [throttling y reintentos](https://github.com/prowler-cloud/prowler/pull/11702) configurables para respetar sus rate limits, y encontré y reporté dos bugs en el SDK oficial de Python de Okta.',
            },
            {
              metric: 'M365',
              text: 'Microsoft 365 más allá de Graph, donde ajustes clave solo se exponen por PowerShell: contribuí al puente Python–PowerShell y construí los servicios de [Exchange Online](https://github.com/prowler-cloud/prowler/pull/7408), Defender for Office 365 y SharePoint, además de checks de Entra ID.',
            },
            {
              metric: 'Graph',
              text: 'Lideré el rediseño de Attack Paths a partir del dogfooding: una PoC presentada al CEO y al principal engineer, y después la [UI de grafo agrupado](https://github.com/prowler-cloud/prowler/pull/12381), la cobertura de escalada de privilegios de [pathfinding.cloud](https://github.com/prowler-cloud/prowler/pull/12237) en Neo4j/Cypher y la guía para desarrollar queries.',
            },
            {
              metric: 'Secrets',
              text: 'Sustituí el motor de detección de secretos por [Kingfisher](https://github.com/prowler-cloud/prowler/pull/11694) en el SDK y la API, parcheé [CVE](https://github.com/prowler-cloud/prowler/pull/11592) de contenedores detectadas por Trivy y revisaba las actualizaciones de Renovate antes de cada release.',
            },
            {
              metric: 'Prod',
              text: 'Participaba en las reuniones de producto y roadmap, rediseñé la metadata de los checks para que los hallazgos se entiendan bien, definí los happy paths del agente de IA Lighthouse, construí la integración con Jira, hice QA de facturación y depuré producción con Sentry y Grafana en releases e incidencias.',
            },
            {
              metric: '528',
              text: 'Contribuciones mergeadas: 267 PRs propias y 261 como coautor con compañeros y la comunidad. Revisé y terminé providers de la comunidad (Huawei Cloud, Linode, E2E Cloud), atendía issues en GitHub y Slack y daba soporte a clientes de Prowler Cloud.',
            },
          ],
          tags: [
            'Python',
            'Django',
            'Celery',
            'PostgreSQL',
            'Neo4j',
            'Next.js',
            'AWS',
            'Microsoft 365',
            'pytest',
          ],
        },
      ],
      oss: [
        {
          k: 'Prowler',
          v: 'La plataforma open source de seguridad cloud. Sexto de 398 contribuidores, con 528 contribuciones mergeadas (267 PRs propias y 261 como coautor) en 15 providers: del SDK a los checks, la API, la web y la documentación.',
        },
        {
          k: 'pathfinding.cloud',
          v: 'Llevé la investigación de escalada de privilegios en AWS de pathfinding.cloud a Prowler como cobertura de Attack Paths, y enlacé cada query con su página en Prowler Hub para que un hallazgo lleve a su explicación.',
        },
        {
          k: 'okta-sdk-python',
          v: 'Dos bugs encontrados y reportados en el SDK oficial de Python de Okta mientras montaba su provider en Prowler: un error de validación con tipos de constraint en minúscula y una regex sin cuantificador que rompía el listado de log streams. Uno ya está arreglado.',
        },
      ],
      speaking: [
        {
          k: 'Hackén, Jaén',
          v: 'Ponente dos años consecutivos, con charlas y un CTF para los asistentes.',
        },
        { k: 'fwd:cloudsec', v: 'Asistente, Berlín.' },
        { k: 'AWS re:Invent', v: 'Asistente, Las Vegas.' },
        { k: 'RootedCON', v: 'Asistente, Madrid.' },
      ],
      note: 'Todos los números salen del repositorio público y se pueden comprobar. Parte del trabajo no es pública, como features que salieron de peticiones de clientes enterprise o el soporte interno, así que estas cifras son un mínimo y no un total.',
    },
    projects: {
      eyebrow: 'Proyectos',
      title: 'Cosas que\nhe hecho',
      lede: 'Casi todo empezó siendo un problema mío, y resultó no ser solo mío.',
      items: [
        {
          k: 'Lykoi',
          v: 'Una plataforma de seguridad open source (AGPL-3.0) y self-hosted en TypeScript, que estoy construyendo ahora. Sus conectores recogen los hallazgos de Wazuh, Prowler, Trivy y Nuclei, los normalizan a OCSF y los correlan en incidentes priorizados, con un servidor MCP para que los agentes de IA también puedan trabajar con ellos. En desarrollo, y aún no instalable.',
          repo: 'https://lykoi.app',
        },
        {
          k: 'Nubify',
          v: 'Mi TFG: una CLI en Python para empezar en AWS sin los dos miedos que frenan a todo el mundo, romper algo y la factura. Estima el coste real con la AWS Pricing API antes de crear nada. Lo hice porque yo tenía justo ese miedo en mis primeros meses en Prowler.',
          repo: 'https://github.com/danibarranqueroo/Nubify',
        },
        {
          k: 'Propuestas de detección',
          v: '28 propuestas de checks nuevos abiertas en Prowler: secretos olvidados en capas de Lambda, imágenes de ECR, conexiones de Glue, definiciones de CodePipeline y notebooks de SageMaker, además de hardening de Kubernetes. Decidir qué merece la pena detectar, no solo implementarlo.',
        },
        {
          k: 'Esta web',
          v: 'Hecha en abierto: dependencias fijadas con cuarentena de siete días, CSP estricta, commits firmados y una página de seguridad que ejecuta Prowler contra su propio repo y publica lo que falla. Irán cayendo más proyectos y esta página irá creciendo.',
          repo: 'https://github.com/danibarranqueroo/portfolio',
        },
      ],
      note: '',
    },
    recommendations: {
      eyebrow: 'Recomendaciones',
      title: 'En palabras\nde otros',
      lede: 'Cuatro personas con las que he trabajado a diario en Prowler: el fundador, el Head of Product & Engineering y dos senior engineers.',
      quotes: [
        {
          text: 'No se limita a hacer que el código funcione. Revisa los casos límite, piensa en la información que verá el usuario y evita que el propio resultado del análisis pueda exponer datos sensibles.',
          name: 'Toni de la Fuente',
          role: 'Fundador y CEO, Prowler',
        },
        {
          text: 'Combina a la perfección un alto rigor técnico con excelentes habilidades de gestión. Durante su etapa en el equipo, fue sin duda nuestro pilar organizativo.',
          name: 'Pedro Miguel Díaz Peña',
          role: 'Head of Product & Engineering, Prowler',
        },
        {
          text: 'Detectó problemas en la metadata de los checks que se habrían pasado por alto sin más, y eso dice mucho de lo minucioso que es.',
          name: 'Adrián Peña',
          role: 'Senior Software Engineer',
        },
        {
          text: 'Los buenos ingenieros no son los que intentan resolverlo todo solos. Dani sabía cuándo meterse a fondo en un problema y cuándo traer a alguien con más contexto.',
          name: 'José Manuel Camacho Sosa',
          role: 'Senior Software Engineer',
        },
        {
          text: 'No se limitaba a evaluar configuraciones o vulnerabilidades de forma aislada, sino que poseía la capacidad de entender cómo estas podían encadenarse dentro de una infraestructura real.',
          name: 'Pedro Miguel Díaz Peña',
          role: 'Head of Product & Engineering, Prowler',
        },
        {
          text: 'Incluso cuando hablábamos de UX y de UI, que no eran su responsabilidad, solía tener observaciones bien pensadas que aportaban otra perspectiva y valor real al producto.',
          name: 'Adrián Peña',
          role: 'Senior Software Engineer',
        },
        {
          text: 'Para alguien todavía al principio de su carrera, Dani ya ha trabajado en un abanico de responsabilidades poco habitual: cloud security, ingeniería de software, backend, mantenimiento de open source, soporte a la comunidad y operaciones de release.',
          name: 'José Manuel Camacho Sosa',
          role: 'Senior Software Engineer',
        },
        {
          text: 'Se ha ganado nuestra confianza por la calidad y la constancia de sus entregas. Volvería a contar con él sin dudarlo.',
          name: 'Toni de la Fuente',
          role: 'Fundador y CEO, Prowler',
        },
      ],
      note: 'Son fragmentos. Las cuatro cartas existen enteras, firmadas y fechadas. Pídemelas y te las mando.',
    },
    contact: {
      eyebrow: 'Contacto',
      title: 'Hablemos',
      lede: 'Escríbeme sobre cloud security, open source o cualquier cosa que creas que me puede interesar.',
      channels: [
        { k: 'Email', v: 'josedanielbarranqueroortigosa@gmail.com' },
        { k: 'GitHub', v: 'github.com/danibarranqueroo' },
        { k: 'LinkedIn', v: 'linkedin.com/in/danibarranquero' },
      ],
      note: '',
    },
    footer: { rights: `© ${YEAR} Daniel Barranquero`, source: 'Código' },
    links: {
      github: 'https://github.com/danibarranqueroo',
      linkedin: 'https://www.linkedin.com/in/danibarranquero',
      email: 'mailto:josedanielbarranqueroortigosa@gmail.com',
    },
    cv: {
      role: 'Cloud Security Engineer',
      location: 'Granada, España',
      summary:
        'Ingeniero de seguridad cloud con más de dos años en Prowler, la plataforma open source de seguridad cloud (14.800 estrellas en GitHub). Convierto la investigación sobre malas configuraciones, exposición de datos y permisos excesivos en detecciones probadas y remediación automática en AWS, Azure, GCP, Microsoft 365, Okta y OpenStack, y llevo las features de principio a fin: investigación, diseño de producto, SDK en Python, API en Django y UI en Next.js. Lideré el equipo de Detection & Remediation (4 ingenieros). Ahora construyo Lykoi, una plataforma de seguridad open source.',
      experience: [
        {
          title: 'Lykoi',
          sub: 'Creador y desarrollador principal',
          dates: 'sep. 2026 – actualidad',
          meta: 'Open source (AGPL-3.0) · TypeScript · [lykoi.app](https://lykoi.app)',
          bullets: [
            'Plataforma de seguridad self-hosted: conectores enchufables para Wazuh, Prowler, Trivy y Nuclei normalizan los hallazgos a OCSF, correlacionan hosts, identidades y recursos cloud, y los agrupan en incidentes priorizados con una puntuación de riesgo explicada. Una sola API detrás del agente, la CLI, el portal y un servidor MCP de solo lectura; desarrollada AI-first con agentes de código.',
          ],
        },
        {
          title: 'Prowler',
          sub: 'Cloud Security Engineer',
          dates: 'jun. 2024 – sep. 2026',
          meta: 'Plataforma open source de seguridad cloud (CSPM) · En remoto, España · ascendido desde junior a los siete meses',
          bullets: [
            '**Liderazgo de equipo.** Lideré el equipo de Detection & Remediation (4 ingenieros): planificaba y repartía el roadmap, organizaba dogfooding semanal usando el producto como un cliente, revisaba cada cambio y desbloqueaba al equipo.',
            '**Detection engineering.** Más de 140 checks de seguridad para AWS, Microsoft 365, Okta y OpenStack, mapeados a CIS Benchmarks, DISA STIG y otros frameworks de compliance: cifrado y gestión de claves (KMS, Redshift, RDS, Neptune, DynamoDB), exposición de datos, mínimo privilegio en IAM, logging, IMDSv2, GuardDuty y guardrails de Amazon Bedrock.',
            '**Remediación automática.** 36 [fixers](https://github.com/prowler-cloud/prowler/pulls?q=is%3Apr+is%3Amerged+author%3Adanibarranqueroo+fixer) que cierran con un comando exposiciones críticas en AWS: buckets y ACL de S3 públicos, snapshots públicos de RDS, EBS, Neptune y DocumentDB, puertos abiertos a internet, Lambda, SQS, ECR, OpenSearch y AMI públicos, y claves KMS pendientes de borrado.',
            '**Providers nuevos, end to end.** Construí el provider de [OpenStack](https://github.com/prowler-cloud/prowler/pull/9811) (34 checks, multirregión; la cloud abierta detrás de muchas clouds públicas y privadas) y el de [Okta](https://github.com/prowler-cloud/prowler/pull/11079) (checks de DISA STIG), del SDK a la API REST en Django, la UI en Next.js y la documentación. Co-desarrollé [Vercel](https://github.com/prowler-cloud/prowler/pull/10189) y MongoDB Atlas.',
            '**Fixes para clientes.** Me reuní con clientes como Okta para resolver problemas en producción: añadí [throttling y reintentos](https://github.com/prowler-cloud/prowler/pull/11702) configurables para sus rate limits, y encontré y reporté dos bugs en el SDK oficial de Python de Okta.',
            '**Microsoft 365 más allá de Graph.** Ayudé a que M365 se pudiera auditar cuando ajustes clave solo se exponen por PowerShell y pocas herramientas lo cubrían: contribuí al puente Python–PowerShell y construí los servicios de [Exchange Online](https://github.com/prowler-cloud/prowler/pull/7408), Defender for Office 365 y SharePoint, y checks de Entra ID (MFA y cuentas solo cloud para administradores, consentimiento de aplicaciones, acceso de invitados).',
            '**Attack Paths.** Lideré su rediseño a partir de las sesiones semanales de dogfooding: presenté una PoC al CEO y al principal engineer y después saqué la [UI de grafo agrupado](https://github.com/prowler-cloud/prowler/pull/12381), la cobertura de escalada de privilegios de [pathfinding.cloud](https://github.com/prowler-cloud/prowler/pull/12237) en Neo4j/Cypher y la guía para desarrollar queries.',
            '**Secretos y supply chain.** Sustituí el motor de detección de secretos por [Kingfisher](https://github.com/prowler-cloud/prowler/pull/11694) en el SDK y la API; parcheé [CVE](https://github.com/prowler-cloud/prowler/pull/11592) de contenedores detectadas por Trivy y revisaba las actualizaciones de dependencias de Renovate antes de cada release.',
            '**Producto y plataforma.** Participé en producto y roadmap; rediseñé la metadata de los checks de AWS, Azure y M365 para que los hallazgos se lean con claridad; definí los happy paths del agente de IA Lighthouse; construí la integración con Jira, arreglé problemas de la API y del despliegue con Docker (claves JWT sin root), hice QA de facturación y depuré producción con Sentry y Grafana en releases e incidencias.',
            '**Open source y clientes.** Coautor de 261 PRs mergeadas de compañeros y de la comunidad, además de 267 propias; revisé y terminé providers de la comunidad (Huawei Cloud, Linode, E2E Cloud) y revisé los de OCI, Alibaba Cloud, GitHub y Cloudflare; atendía issues de GitHub y Slack; soporte a clientes de Prowler Cloud (accesos, programación de escaneos, informes y facturas).',
          ],
        },
      ],
      projects: [
        {
          title: 'Nubify',
          sub: 'Python, AWS Pricing API',
          bullets: [
            'TFG: una CLI que estima el coste real en AWS de los recursos antes de crearlos.',
          ],
        },
        {
          title: 'Web personal',
          sub: 'Astro, TypeScript, Cloudflare',
          bullets: [
            'Dependencias fijadas con cuarentena de siete días, CSP estricta, commits firmados y Prowler escaneando su propio repositorio.',
          ],
        },
      ],
      skills: [
        {
          k: 'Seguridad',
          v: 'CSPM, detection engineering, remediación automática, IAM y escalada de privilegios, attack paths, detección de secretos, gestión de vulnerabilidades, CIS Benchmarks, DISA STIG, NIST, ISO 27001',
        },
        {
          k: 'Cloud',
          v: 'AWS, Azure y Entra ID, Google Cloud, Microsoft 365, OpenStack, Okta, Vercel, MongoDB Atlas, Oracle Cloud',
        },
        { k: 'Lenguajes', v: 'Python, TypeScript, PowerShell, SQL, Java, C/C++, Bash' },
        {
          k: 'Backend',
          v: 'Django REST Framework, Celery, PostgreSQL, Neo4j/Cypher, APIs REST, Next.js/React',
        },
        {
          k: 'Infraestructura',
          v: 'Docker, Kubernetes, Terraform, Linux, GitHub Actions, Trivy, Renovate, Sentry, Grafana',
        },
        {
          k: 'IA',
          v: 'Desarrollo AI-first con Claude Code y Codex, skills de agentes compartidas, Prowler Studio, MCP',
        },
        { k: 'Idiomas', v: 'Español (nativo), inglés (fluido, C1)' },
      ],
      achievements: [
        'Sexto de 398 contribuidores de Prowler: 528 contribuciones mergeadas (267 PRs propias y 261 como coautor).',
        'Escribí la [guía para desarrollar providers nuevos](https://github.com/prowler-cloud/prowler/pull/8430) de Prowler y la guía de queries de Attack Paths.',
        'Ponente en Hackén (Jaén) dos años seguidos, con charlas y un CTF para asistentes. Asistí a AWS re:Invent, fwd:cloudsec y RootedCON.',
      ],
      education: [
        {
          title: 'Universidad de Granada',
          sub: 'Doble Grado en Ingeniería Informática y ADE',
          dates: '2019 – 2025',
        },
        {
          title: 'Google Cloud',
          sub: 'Itinerario Digital Leader',
          dates: '2023',
        },
      ],
    },
  },
};

/**
 * The Software Engineer CV. English only, and only ever rendered at
 * /cv/software-engineer/, which exists so the PDF script can print it.
 * The site copy and /cv/ use the Cloud Security CV (content.cv).
 */
export const cvSoftwareEngineer: CvContent = {
  role: 'Software Engineer',
  location: 'Granada, Spain',
  summary:
    'Software engineer with over two years at Prowler, the open-source cloud security platform (14.8k GitHub stars), building product end to end: Python SDK, Django REST API with Celery and PostgreSQL, Neo4j graph queries and a Next.js/React UI. Product-minded: I took part in roadmap decisions, ran weekly dogfooding and used PostHog to check what users did with what we shipped. Led a team of 4 engineers. Now building Lykoi, an open-source security platform in TypeScript.',
  experience: [
    {
      title: 'Lykoi',
      sub: 'Creator & Lead Developer',
      dates: 'Sep 2026 – Present',
      meta: 'Open source (AGPL-3.0) · TypeScript · [lykoi.app](https://lykoi.app)',
      bullets: [
        'Self-hosted security platform: pluggable connectors for Wazuh, Prowler, Trivy and Nuclei normalise findings to OCSF, correlate hosts, identities and cloud resources, and group them into ranked incidents with explained risk scores. One API behind the agent, CLI, portal and a read-only MCP server; built AI-first with coding agents.',
      ],
    },
    {
      title: 'Prowler',
      sub: 'Cloud Security Engineer',
      dates: 'Jun 2024 – Sep 2026',
      meta: 'Open-source cloud security platform · Python, TypeScript · Remote, Spain · promoted from junior after seven months',
      bullets: [
        '**Team leadership.** Led the Detection & Remediation team (4 engineers): planned and split roadmap work, ran weekly dogfooding sessions using the product as a customer would, reviewed every change and unblocked the team.',
        '**Full-stack features.** Built the [OpenStack](https://github.com/prowler-cloud/prowler/pull/9811) and [Okta](https://github.com/prowler-cloud/prowler/pull/11079) integrations end to end: Python SDK clients and checks, Django REST API, Next.js/TypeScript UI and docs. Co-built the [Vercel](https://github.com/prowler-cloud/prowler/pull/10189) and MongoDB Atlas integrations across the same stack.',
        '**Attack Paths.** Led its redesign from dogfooding: PoC presented to the CEO and principal engineer, then shipped the [grouped graph UI](https://github.com/prowler-cloud/prowler/pull/12381) in React/TypeScript, graph queries in Neo4j/Cypher ([pathfinding.cloud](https://github.com/prowler-cloud/prowler/pull/12237) coverage, a cartesian-product fix) and the query developer guide.',
        '**Product and AI.** Joined product and roadmap meetings; redesigned check metadata so findings read clearly in the product; defined happy paths for the Lighthouse AI agent (common user workflows turned into guided AI flows); used PostHog to see how features were used.',
        '**Backend and integrations.** Built the [Jira integration](https://github.com/prowler-cloud/prowler/pull/12540) (labels, finding links, tenant info, bulk status); shipped configurable [throttling and retries](https://github.com/prowler-cloud/prowler/pull/11702) after meeting Okta about rate limits; contributed to the Python–PowerShell bridge behind Microsoft 365; API fixes developed and tested with Bruno.',
        '**Production and releases.** Debugged customer issues with Sentry and Grafana, fixed Docker deployments running as a non-root user (JWT keys), prepared release changelogs, ran billing QA and supported incidents with the platform team.',
        '**Security engineering.** Shipped 140+ security checks for AWS, Microsoft 365, Okta and OpenStack and 36 automated [fixers](https://github.com/prowler-cloud/prowler/pulls?q=is%3Apr+is%3Amerged+author%3Adanibarranqueroo+fixer) for critical AWS exposures; replaced the secrets-detection engine with [Kingfisher](https://github.com/prowler-cloud/prowler/pull/11694); patched container CVEs and reviewed Renovate updates.',
        '**Open source and customers.** Co-authored 261 merged PRs from teammates and the community on top of 267 of my own; reviewed and finished community integrations (Huawei Cloud, Linode, E2E Cloud) and reviewed OCI, Alibaba Cloud, GitHub and Cloudflare; triaged GitHub issues and Slack; supported Prowler Cloud customers.',
      ],
    },
  ],
  projects: [
    {
      title: 'Nubify',
      sub: 'Python, AWS Pricing API',
      bullets: [
        'Final degree project: a CLI that estimates the real AWS cost of resources before they are created.',
      ],
    },
    {
      title: 'Personal site',
      sub: 'Astro, TypeScript, Cloudflare',
      bullets: [
        'Pinned dependencies behind a seven-day quarantine, strict CSP, signed commits and Prowler scanning its own repository.',
      ],
    },
  ],
  skills: [
    { k: 'Languages', v: 'Python, TypeScript, SQL, PowerShell, Java, C/C++, Bash' },
    {
      k: 'Backend',
      v: 'Django REST Framework, Celery, PostgreSQL, Neo4j/Cypher, REST APIs, pytest, Bruno',
    },
    { k: 'Frontend', v: 'Next.js, React, TypeScript, Astro' },
    {
      k: 'Infrastructure',
      v: 'Docker, Kubernetes, Terraform, Linux, GitHub Actions, Sentry, Grafana, PostHog',
    },
    {
      k: 'Cloud',
      v: 'AWS, Azure, Google Cloud, Microsoft 365, OpenStack, Okta, Vercel, MongoDB Atlas, Oracle Cloud',
    },
    {
      k: 'Security',
      v: 'Cloud posture management, detection engineering, automated remediation, IAM, secrets detection, CIS Benchmarks',
    },
    {
      k: 'AI',
      v: 'AI-first development with Claude Code and Codex, shared agent skills, Prowler Studio, MCP',
    },
    { k: 'Spoken languages', v: 'Spanish (native), English (fluent, C1)' },
  ],
  achievements: [
    'Sixth of 398 contributors to Prowler: 528 merged contributions (267 PRs authored, 261 co-authored).',
    'Wrote Prowler’s [new-provider developer guide](https://github.com/prowler-cloud/prowler/pull/8430) and the Attack Paths query guide.',
    'Speaker at Hackén (Jaén) two consecutive years, with talks and a CTF for attendees. Attended AWS re:Invent, fwd:cloudsec and RootedCON.',
  ],
  education: [
    {
      title: 'Universidad de Granada',
      sub: 'Dual Degree in Computer Engineering and Business Administration',
      dates: '2019 – 2025',
    },
    {
      title: 'Google Cloud',
      sub: 'Digital Leader learning path',
      dates: '2023',
    },
  ],
};
