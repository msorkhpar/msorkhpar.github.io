// gitprofile.config.ts

const CONFIG = {
  github: {
    username: 'msorkhpar', // Your GitHub org/user name. (This is the only required config)
  },
  /**
   * If you are deploying to https://<USERNAME>.github.io/, for example your repository is at https://github.com/arifszn/arifszn.github.io, set base to '/'.
   * If you are deploying to https://<USERNAME>.github.io/<REPO_NAME>/,
   * for example your repository is at https://github.com/arifszn/portfolio, then set base to '/portfolio/'.
   */
  base: '/',
  projects: {
    github: {
      display: true, // Display GitHub projects?
      header: 'Github Projects',
      mode: 'manual', // Mode can be: 'automatic' or 'manual'
      automatic: {
        sortBy: 'updated', // Sort projects by 'stars' or 'updated'
        limit: 4, // How many projects to display.
        exclude: {
          forks: true, // Forked projects will not be displayed if set to true.
          projects: [], // These projects will not be displayed. example: ['arifszn/my-project1', 'arifszn/my-project2']
        },
      },
      manual: {
        // Properties for manually specifying projects
        projects: [
          'msorkhpar/wiki-entity-summarization',
          'msorkhpar/wiki-entity-summarization-toolkit',
          'msorkhpar/studyforge',
          'msorkhpar/energy-barrier-problem',
          'msorkhpar/Claude-Certification-Preparation-Developer-to-Architect',
          'msorkhpar/ISO-8583-jPOS-tutorial',
        ], // List of repository names to display. example: ['arifszn/my-project1', 'arifszn/my-project2']
      },
    },
    external: {
      header: 'Projects',
      // To hide the `External Projects` section, keep it empty.
      projects: [],
    },
  },
  seo: {
    title:
      "Mohammad 'Mo' Sorkhpar (msorkhpar), a Senior Software Engineer based in Dallas.",
    description:
      'Senior Software Engineer with 10+ years building distributed, high-availability backend systems in Java, Kotlin, and Python on AWS and Kubernetes, with a focus on payments and card authorization.',
    imageURL:
      'https://raw.githubusercontent.com/msorkhpar/msorkhpar/main/Who-I-am.png',
    schema: {
      '@context': 'http://schema.org',
      '@type': 'Person',
      name: 'Mo Sorkhpar',
      alternateName: [
        'Mohammad Sorkhpar',
        'Mohammad.K Sorkhpar',
        'msorkhpar',
        'Sorkhpar',
        'محمد سرخ‌پر',
        'محمد کاظم سرخ‌پر',
        'سرخ‌پر',
      ],
      email: 'msorkhpar@outlook.com',
      familyName: 'Sorkhpar',
      givenName: 'Mo',
      knowsLanguage: ['English', 'Persian'],
      jobTitle: 'Senior Software Engineer',
      worksFor: {
        '@type': 'Organization',
        name: 'Ascendion',
      },
      alumniOf: {
        '@type': 'EducationalOrganization',
        name: 'Indiana State University',
      },
      url: 'https://sorkhpar.dev',
      image:
        'https://raw.githubusercontent.com/msorkhpar/msorkhpar/main/Who-I-am.png',
      sameAs: [
        'http://www.linkedin.com/in/msorkhpar',
        'http://www.github.com/msorkhpar',
        'http://msorkhpar.github.io/',
        'https://scholar.google.com/citations?user=1M5LFmIAAAAJ',
        'https://orcid.org/0009-0006-2856-9225',
        'https://www.researchgate.net/profile/Mo-Sorkhpar',
      ],
      workLocation: {
        '@type': 'Place',
        address: {
          '@type': '75230',
          addressLocality: 'Dallas',
          addressRegion: 'TX',
        },
      },
    },
  },
  social: {
    linkedin: 'msorkhpar',
    x: '',
    mastodon: '',
    researchGate: '',
    googleScholar: { name: 'Mo Sorkhpar', user: '1M5LFmIAAAAJ' },
    facebook: '',
    instagram: '',
    reddit: '',
    threads: '',
    youtube: '', // example: 'pewdiepie'
    udemy: '',
    dribbble: '',
    behance: '',
    medium: '',
    dev: '',
    stackoverflow: '', // example: '1/jeff-atwood'
    discord: '',
    telegram: '',
    website: '',
    phone: '',
    email: 'msorkhpar@outlook.com',
  },
  resume: {
    fileUrl:
      'https://raw.githubusercontent.com/msorkhpar/msorkhpar/main/Mo-Sorkhpar-Resume.pdf', // Empty fileUrl will hide the `Download Resume` button.
  },
  skills: [
    'Java',
    'Kotlin',
    'Python',
    'SQL',
    'Bash',
    'System Design',
    'API Design',
    'Microservices',
    'Event-Driven Architecture',
    'Distributed Systems',
    'Design Patterns',
    'Spring Boot',
    'Spring Cloud',
    'Spring Security',
    'Spring Data',
    'Project Reactor',
    'JPA / Hibernate',
    'Quarkus',
    'gRPC',
    'jPOS (ISO-8583)',
    'Payment Processing',
    'PCI DSS',
    'PostgreSQL',
    'Oracle DB',
    'MySQL',
    'MongoDB',
    'DynamoDB',
    'Neo4j',
    'Redis',
    'Apache Kafka',
    'RabbitMQ',
    'AWS',
    'GCP',
    'Docker',
    'Kubernetes',
    'Helm',
    'Argo CD',
    'Terraform',
    'AWS CDK',
    'CloudFormation',
    'Jenkins',
    'GitHub Actions',
    'GitLab CI',
    'JUnit',
    'Mockito',
    'Cucumber (BDD)',
    'Selenium',
    'WireMock',
    'TestContainers',
    'LocalStack',
    'Splunk',
    'Grafana',
    'Prometheus',
    'OpenTelemetry',
    'AWS Bedrock',
    'Claude Code',
    'MCP',
    'PyTorch',
    'NetworkX',
    'Maven',
    'Gradle',
    'Git',
  ],
  banner: {
    imageURL:
      'https://raw.githubusercontent.com/msorkhpar/msorkhpar/main/Who-I-am-large.gif',
    name: 'Mo Sorkhpar Portfolio',
  },
  experiences: [
    {
      company: 'Ascendion',
      position: 'Senior Software Engineer',
      from: '09/2024',
      to: 'Present',
      logo: '/logos/0.png',
      companyLink: 'https://ascendion.com',
      achievements: [
        'Designed and integrated the Discover network into a real-time, high-availability card authorization system (PCI DSS scope), writing the design docs and building ISO-8583 message processing that passed network certification, end-to-end, and live-card testing.',
        'Cut the partner certification cycle from 2 months to 10 days by automatically converting specification documents into BDD features run as automated end-to-end tests with Selenium.',
        'Reduced CVEs by 70% across 50 repositories by leading their migration to hardened Chainguard images for an enterprise application security mandate, coordinating the owning teams and driving IAM changes through an ordered production rollout.',
        'Drove per-PR ephemeral test environments on ECS Fargate, defined as infrastructure-as-code with AWS CDK, with isolated mock services for 4 teams (50+ developers), ending shared-environment contention and the need to co-deploy chained services.',
        'Built an internal agentic generative AI tool (terminal and UI) on Claude Code and AWS Bedrock LLMs that generates test data and scenario-specific mocks for 50+ developers, cutting setup per scenario from 2 hours to under 5 minutes.',
        'Replaced shell-script startup for 15 applications with a configurable Java launcher (AWS SDK v2), and moved runtime secrets from HashiCorp Vault to AWS Secrets Manager, simplifying operations and secret management.',
        'Participated in the on-call rotation for the authorization platform, triaging and resolving production incidents with PagerDuty, Splunk, CloudWatch, logs, and profilers, and following up with code fixes.',
        'Reviewed pull requests and mentored team engineers, onboarding new joiners through knowledge-transfer sessions so they could take ownership of tasks sooner.',
        'Engineered Java 17 Spring Boot payment microservices and CI/CD pipelines (Jenkins, Maven, Gradle, Docker) with jPOS (ISO-8583) on AWS (ECS Fargate, EC2, Lambda, EventBridge, SQS, S3, RDS, Aurora, DynamoDB, ElastiCache, IAM, Route 53, CloudWatch), with infrastructure as code in CDK and CloudFormation and AI-assisted development with Claude Code, Copilot, and Gemini.',
      ],
    },
    {
      company: 'Indiana State University',
      position: 'Research Software Engineer',
      from: '06/2024',
      to: '09/2024',
      logo: '/logos/1.png',
      companyLink: 'https://cs.indstate.edu',
      achievements: [
        'Led development of a large-scale ETL data pipeline that extracted and transformed 150 GB of raw data with graph-sampling algorithms and NLP models, and modeled a knowledge graph with 58M nodes and 330M edges.',
        'Developed an unsupervised entity summarization model leveraging Relational Graph Convolutional Networks (RGCN), achieving a 5% increase in accuracy by utilizing indirect relationships. (WSDM 2025)',
        'Leveraged AWS EC2, S3, RDS, ECR, and SQS, and optimized data-processing workflows and machine learning models using Spring, Python, PyTorch, Google OR-Tools, and NetworkX, improving processing speed and solution accuracy.',
      ],
    },
    {
      company: 'Indiana State University',
      position: 'Graduate Assistant',
      from: '08/2022',
      to: '05/2024',
      logo: '/logos/1.png',
      companyLink: 'https://cs.indstate.edu',
      achievements: [
        'Published research on entity summarization over knowledge graphs and vertex ordering under precedence constraints.',
        'Taught a semester-long course on Linux/Unix Administration and Networking, designing hands-on labs with Docker and Bash scripting that enabled students to independently configure servers and build strong practical competency.',
      ],
    },
    {
      company: 'Intellias',
      position: 'Senior Software Engineer',
      from: '10/2021',
      to: '06/2022',
      logo: '/logos/2.png',
      companyLink: 'https://intellias.com',
      achievements: [
        'Developed a reactive microservices-based sales platform for a telecom’s ePOS system serving 3,000 retail branches, using Java, Kotlin, Spring Cloud, Project Reactor, MongoDB, Oracle DB, and Kubernetes, with PACT contract testing and WireMock.',
        'Led a team of 8 engineers in a Scrum environment, mentoring developers and reviewing code, and collaborated cross-functionally with 70+ developers to deliver the sales platform two weeks ahead of schedule.',
        'Investigated and resolved critical production incidents and defects as a defect-team member using Splunk, JUnit, and Mockito, reducing production incidents by 30% and improving system reliability.',
        'Achieved $10,000 in annual savings by replacing an expensive licensing model with an open-source reporting solution.',
      ],
    },
    {
      company: 'Routetitan',
      position: 'Senior Software Engineer',
      from: '04/2021',
      to: '10/2021',
      logo: '/logos/3.png',
      companyLink: 'https://routetitan.com',
      achievements: [
        'Spearheaded back-end development of a Route Optimizer application that solved up to 5,000 vehicle routing problems daily, cutting load times from 1,800 ms to 200 ms through performance optimization.',
        'Overhauled the deployment architecture with Terraform (infrastructure as code) and GitLab CI across AWS, GCP, and Hetzner Cloud, driving cloud cost optimization and streamlining multi-cloud integration.',
        'Persuaded the team to adopt a strategic pivot to a Product-as-a-Service (PaaS) model, optimizing resource allocation and aligning business processes with market demands.',
        'Implemented and integrated Java, Spring, Quarkus, JPA, PostgreSQL, MongoDB, Apache Kafka, the Stripe API, AWS, GCP, JUnit, Mockito, Grafana, GitLab, and Jira to strengthen system performance and reliability.',
        'Note: I continued working with this company till 06/2022 as a part-time software consultant.',
      ],
    },
    {
      company: 'Devolon',
      position: 'Senior Backend Developer',
      from: '02/2020',
      to: '02/2021',
      logo: '/logos/4.png',
      companyLink: 'https://www.devolon.fi/',
      achievements: [
        "Designed the system architecture and built a card-issuing fintech platform for children's financial management with microservices, enabling the company to launch multiple branded card programs and broaden its offerings to parents.",
        'Designed parental control features, including transaction monitoring, approval workflows, and programmable allowance systems.',
        'Designed and built REST APIs and ISO-8583 message handling in Java with Spring and jPOS for mobile clients and partner companies, enabling seamless integration with the Mastercard network and improving transaction-processing reliability.',
        'Streamlined development processes using Java, Spring, Quarkus, JPA, jPOS, PostgreSQL, AWS, Spock, Mockito, LocalStack, Grafana, Bitbucket, and Jira, reducing development and deployment time.',
      ],
    },
    {
      company: 'Farazpardazan',
      position: 'Senior Software Engineer',
      from: '12/2016',
      to: '01/2020',
      logo: '/logos/5.png',
      companyLink: 'https://www.farazpardazan.com',
      achievements: [
        'Delivered the Hamrahcard Payment Assistant application, scaling it to 12 million users and 2 million daily transactions.',
        'Improved SQL query performance on PostgreSQL through optimization, reducing execution time for complex queries by 90%.',
        'Led a Personal Financial Management application with 500K active users as Product Owner of a 6-person Scrum team, working with stakeholders on requirements, wireframes, and API contracts.',
        'Developed Java microservices using Spring, JPA, PostgreSQL, RabbitMQ, jPOS (ISO-8583), JUnit, and Mockito, and ran the CI/CD platform (GitLab CI/CD, SonarQube code-quality gates, Nexus, Artifactory), improving transaction reliability and system performance.',
      ],
    },
    {
      company: 'PartGames Studio',
      position: 'Software Developer',
      from: '01/2015',
      to: '11/2016',
      logo: '/logos/6.png',
      companyLink: 'https://www.partgames.com',
      achievements: [
        'Crafted a high-performance back-end service for an online physics game used by 230K players, using Java, Spring, MySQL, Redis, Vaadin, and WebSocket; the service enabled real-time interactions, managed payments, and provided a back-office system for user and parameter management.',
        'Developed and optimized key game components (matchmaking engine, leaderboard service, and inventory management) using Java, Spring MVC/WebSocket/Security/Data, Hibernate (JPA), MySQL, Redis, Vaadin, and WireMock, reducing latency and improving the player experience.',
        'Created and commercialized a scalable leaderboard management service handling up to 5,000 requests per minute for 7 multiplayer games, and offered it as an API to external services.',
      ],
    },
    {
      company: 'Rahkar Novin',
      position: 'Software Developer',
      from: '06/2014',
      to: '12/2014',
      logo: '/logos/7.png',
      companyLink: 'https://www.rahkarnovin.com',
      achievements: [
        'Built a customer loyalty platform linking 200+ local stores with organizations, using RFID membership tracking and a multi-tier rewards system to drive repeat visits and boost customer engagement.',
      ],
    },
  ],
  certifications: [],
  educations: [
    {
      institution: 'Indiana State University',
      degree: 'Master of Science in Computer Science',
      from: '2022',
      to: '2024',
    },
    {
      institution: 'University of Mazandaran',
      degree: 'Bachelor of Engineering in Information Technology',
      from: '',
      to: '',
    },
  ],
  publications: [
    {
      title:
        'Untapping the Power of Indirect Relationships in Entity Summarization',
      conferenceName: 'WSDM 2025',
      journalName: '',
      authors:
        'Atefeh Moradan, Mohammad Sorkhpar, Atsushi Miyauchi, Davide Mottin, Ira Assent',
      link: 'https://doi.org/10.1145/3701551.3703566',
      description:
        "Knowledge graphs form large networks of millions of entities (e.g., Michelle Obama, Barack Obama) and relationships (e.g., married). To obtain an overview of the entity, we need to inspect a potentially large number of relationships to other entities. For this reason, entity summarization aims to extract succinct but expressive descriptions of each entity. Yet, existing methods build their summaries only based on the immediate connections of an entity, disregarding how indirect relationships contain essential information for describing the entity (e.g., understanding Michelle Obama also via her husband's role as former president). We propose IRES, an unsupervised entity summarization method built on graph theoretical principles. We draw a notable connection between the informativeness of a summary and graph partitioning, and devise an effective approach to learn diverse aspects that characterize an entity. In a comprehensive experimental study, IRES shows superior summary quality. In particular, when full neighborhood information is available, IRES outperforms existing methods by 6 percentage points F1 while maintaining competitive computational efficiency.",
    },
    {
      title: 'Wiki Entity Summarization Benchmark',
      conferenceName: 'Preprint',
      journalName: '',
      authors:
        'Saeedeh Javadi*, Atefeh Moradan*, Mohammad Sorkhpar*, Klim Zaporojets, Davide Mottin & Ira Assent (* as equal contribution)',
      link: 'https://doi.org/10.48550/arXiv.2406.08435',
      description:
        'Entity summarization aims to compute concise summaries for entities in knowledge graphs. Existing datasets and benchmarks are often limited to a few hundred entities and discard graph structure in source knowledge graphs. This limitation is particularly pronounced when it comes to ground-truth summaries, where there exist only a few labeled summaries for evaluation and training. We propose WikES, a comprehensive benchmark comprising of entities, their summaries, and their connections. Additionally, WikES features a dataset generator to test entity summarization algorithms in different areas of the knowledge graph. Importantly, our approach combines graph algorithms and NLP models as well as different data sources such that WikES does not require human annotation, rendering the approach cost-effective and generalizable to multiple domains. Finally, WikES is scalable and capable of capturing the complexities of knowledge graphs in terms of topology and semantics. WikES features existing datasets for comparison. Empirical studies of entity summarization methods confirm the usefulness of our benchmark.',
    },
    {
      title: 'Vertex Ordering with Precedence Constraints',
      conferenceName: 'FCT 2023',
      journalName: '',
      authors:
        'Jeff Kinne, Akbar Rafiey, Arash Rafiey & Mohammad Sorkhpar (alphabetical order)',
      link: 'https://doi.org/10.1007/978-3-031-43587-4_22',
      description:
        'We study bipartite graph ordering problem, which arises in various domains such as production management, bioinformatics, and job scheduling with precedence constraints. In the bipartite vertex ordering problem, we are given a bipartite graph H=(B,S,E) where each vertex in B has a cost and each vertex in S has a profit. The goal is to find a minimum K together with an ordering < of the vertices of H, so that i<j whenever i∈B is adjacent to j∈S . Moreover, at each sub-order the difference between the costs and profits of the vertices in the sub-order does not exceed K.',
    },
  ],
  // Courses served from this site at /<repo>/. To hide the section, keep items empty.
  courses: {
    header: 'AI Generated Courses',
    intro:
      'Hands-on technical courses written with Claude through a pipeline I built: AI drafts the lessons, examples, practices and quizzes, and every piece of code is checked by actually running it. Read any course right here in your browser, with progress tracking, search and in-page quizzes, or clone it to work through graded coding practices locally and offline with Docker.',
    items: [
      {
        title: 'ISO-8583 for Visa and Mastercard Transactions',
        description:
          'Learn how a card payment actually travels from the terminal through the acquirer to Visa or Mastercard and back. The course starts with the protocol itself: message structure, bitmaps, data elements, MTIs, response codes, EMV and DE 55, reversals, store-and-forward, clearing and reconciliation. You then build both sides in Java with jPOS. On the client side you create messages, manage channels, correlate requests with timeouts, and keep connections highly available with MUXPool. On the server side you run Q2 and QBeans, drive processing through the TransactionManager and the Space, connect a database, and finish by building your own payment switch. Every step comes with graded Java practices and simulators to test against.',
        topics: ['ISO-8583', 'jPOS', 'Java', 'Visa & Mastercard', 'EMV'],
        link: '/ISO-8583-jPOS-tutorial/',
      },
      {
        title: 'Claude Certification Preparation: Developer to Architect',
        description:
          'One path through four levels, from Associate to Developer to Architect to Architect Professional. Each level builds on the one before, so nothing is learned twice. It starts with how language models work and how to prompt them well, then moves to hands-on development with the Messages API, streaming, caching, batches, tool use, retrieval, vision, computer use, MCP, the Agent SDK and Claude Code. The architect levels cover agentic loops, coordinators and subagents, hooks and session state, long-context design, multi-agent reliability, cost, observability, evaluation and governance, with eight worked scenarios and a capstone. Read every example in Python, TypeScript, Java or Kotlin by switching languages at the top of the page, and revise with flashcards, a question bank and scenario-style mock exams at the end of each level.',
        topics: ['Claude API', 'Agents', 'MCP', 'Claude Code', 'Architecture'],
        link: '/Claude-Certification-Preparation-Developer-to-Architect/',
        note: 'Independent study course, not affiliated with or endorsed by Anthropic.',
      },
      {
        title: 'Integer Programming with Python and Google OR-Tools',
        description:
          'From your first linear program to an optimization service running in production. You start with the optimization mindset and the math behind it: LP geometry, the simplex method, duality and sensitivity, then branch-and-bound, cuts, presolve and the MIP gap. Next comes Google OR-Tools in depth (MathOpt, CP-SAT scheduling and tuning, routing) side by side with Pyomo, PuLP and Gurobi. The formulation craft covers binary logic, big-M and indicators, piecewise-linear and strong formulations, multi-objective methods, explaining infeasibility, and numerics and determinism. The course ends in engineering: testing optimization code, decomposition and warm starts, an optimization API with cloud deployment, real capital-planning projects, a capstone and mock interviews.',
        topics: [
          'Python',
          'OR-Tools',
          'CP-SAT',
          'Mixed-integer programming',
          'Pyomo',
        ],
        link: '/integer-programming-google-or-tools/',
      },
      {
        title: 'Senior Java Engineer Interview Preparation',
        description:
          'A senior-level Java deep dive built for the questions interviewers actually ask. Beyond the fundamentals, it covers modern Java (records, sealed types, pattern matching for instanceof and switch, enhanced enums, text blocks) and functional Java with lambdas, functional interfaces, method references and the Streams API. The core is concurrency done right: the Java Memory Model and happens-before, common concurrency pitfalls, synchronization, locks and semaphores, executors, concurrent collections, fork/join and virtual threads. It finishes with SOLID, KISS and DRY, composition over inheritance, creational, structural and behavioral design patterns, plus JVM internals, memory management, reflection, annotations, security and persistence. Each module is paired with graded Java practices that run real tests against your code.',
        topics: [
          'Modern Java',
          'Concurrency',
          'Java Memory Model',
          'Design patterns',
        ],
        link: '/Claude-senior-java-engineer/',
      },
    ],
  },
  // Display articles from your medium or dev account. (Optional)
  blog: {
    source: '', // medium | dev
    username: '', // to hide blog section, keep it empty
    limit: 0, // How many articles to display. Max is 10.
  },
  clarity: {
    id: '', // Clarity analytics tracking id. e.g. '
  },
  googleAnalytics: {
    id: 'G-RJ2GES11E6', // GA3 tracking id/GA4 tag id UA-XXXXXXXXX-X | G-XXXXXXXXXX
  },
  // Track visitor interaction and behavior. https://www.hotjar.com
  hotjar: { id: '', snippetVersion: 6 },
  themeConfig: {
    defaultTheme: 'procyon',

    // Hides the switch in the navbar
    // Useful if you want to support a single color mode
    disableSwitch: true,

    // Should use the prefers-color-scheme media-query,
    // using user system preferences, instead of the hardcoded defaultTheme
    respectPrefersColorScheme: false,

    // Display the ring in Profile picture
    displayAvatarRing: true,

    // Available themes. To remove any theme, exclude from here.
    themes: [
      'light',
      'dark',
      'cupcake',
      'bumblebee',
      'emerald',
      'corporate',
      'synthwave',
      'retro',
      'cyberpunk',
      'valentine',
      'halloween',
      'garden',
      'forest',
      'aqua',
      'lofi',
      'pastel',
      'fantasy',
      'wireframe',
      'black',
      'luxury',
      'dracula',
      'cmyk',
      'autumn',
      'business',
      'acid',
      'lemonade',
      'night',
      'coffee',
      'winter',
      'dim',
      'nord',
      'sunset',
      'caramellatte',
      'abyss',
      'silk',
      'procyon',
    ],

    // The procyon colors live in src/assets/index.css (daisyUI v5 theme).
  },

  // Optional Footer. Supports plain text or HTML.
  footer: `Made with <a 
      class="text-primary" href="https://github.com/arifszn/gitprofile"
      target="_blank"
      rel="noreferrer"
    >GitProfile</a> and ❤️`,
  enablePWA: false,
};

export default CONFIG;
