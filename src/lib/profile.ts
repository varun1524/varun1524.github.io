export const profile = {
  name: 'Varun Shah',
  title: 'Principal Software Engineer',
  location: 'Seattle, WA',
  linkedIn: 'https://www.linkedin.com/in/varun-shah/',
  github: 'https://github.com/varun1524',
  intro: 'I build distributed systems for AI agents and robotics at Oracle Cloud Infrastructure. Previously, I worked on private networking for AWS API Gateway.',
};

const roles = {
  oracle: {
    id: 'oracle',
    company: 'Oracle Cloud Infrastructure',
    title: profile.title,
    dates: 'Jun 2022 – Present',
    location: profile.location,
    overview: 'I lead work on mapping, navigation and robot registration for robotics. My earlier work at OCI focused on the infrastructure behind generative AI agents.',
    highlights: [
      'Led 15+ engineers across three teams to deliver the Responses API for stateful agent conversations across model providers.',
      'Led the data plane launch for OCI Generative AI Agents. It supported 6,500 active agents across regions and peaked at 119,000 requests per hour in a single region.',
      'Cut peak Kubernetes worker demand 80% and active pods 70% through phased deployments, Knative scale-to-zero and multi-container services.',
      'Led an investigation that reduced p90 latency on high-traffic agent APIs from about 27 seconds to 19 seconds.',
      'Led the launch of a gateway for MCP and OpenAPI tools and designed a separate infrastructure layer for built-in tools so they could scale independently of model serving.',
      'Designed a distributed ingestion system using Ray and enabled hybrid search for retrieval-augmented generation.',
    ],
  },
  aws: {
    id: 'aws',
    company: 'Amazon Web Services',
    title: 'Software Development Engineer',
    dates: 'Aug 2019 – Jun 2022',
    location: profile.location,
    overview: 'I worked on private connectivity, access controls and the reliability of API Gateway.',
    highlights: [
      'Designed lifecycle management for VPC links. Asynchronous processing and retries helped support private integrations with around 100 subnets.',
      'Implemented AWS PrivateLink endpoint policies for both versions of the API Gateway control plane.',
      'Built a serverless workflow for GDPR requests that automated failure recovery and eliminated always-on infrastructure.',
      'Cut service build time from two hours to one by redesigning the build workflows.',
    ],
  },
  capgemini: {
    id: 'capgemini',
    company: 'Capgemini',
    title: 'Senior Software Engineer',
    dates: 'Oct 2015 – Jul 2017',
    location: 'India',
    overview: 'I built automated tests for heart pumps and their controllers.',
    highlights: [
      'Automated testing of heart pumps and controllers, including optical character recognition to extract text from images.',
    ],
  },
};

export const jobs = Object.values(roles);

const masters = { degree: 'M.S. in Software Engineering', school: 'San Jose State University', date: 'May 2019' };
const bachelors = { degree: 'B.E. in Computer Engineering', school: 'Gujarat Technological University', date: 'May 2015' };
export const education = [masters, bachelors];

// Ordered by start date. Internships overlap with the degrees and each other.
export const timeline = [
  {
    shortName: 'GTU',
    logo: 'gtu.png', dates: `2011 – ${bachelors.date}`,
    organization: bachelors.school, role: bachelors.degree,
    story: 'I organized a coding competition at our technical festival and volunteered as a teacher with YUVA Unstoppable.',
  },
  {
    internship: true,
    logo: null, dates: 'Jun 2014 – Jun 2015',
    organization: 'Smruti Consulting & Services', role: 'Software Developer Intern',
    story: 'I designed an Android app where children could practice counting, match shapes and connect the dots.',
  },
  {
    shortName: 'Capgemini', shortRole: roles.capgemini.title,
    logo: 'capgemini.svg', dates: roles.capgemini.dates, job: roles.capgemini.id,
    organization: roles.capgemini.company, role: `Software Engineer → ${roles.capgemini.title} (Jan 2017)`,
    story: 'I wrote software that read heart pump controller displays and checked them against expected results.',
  },
  {
    shortName: 'SJSU',
    logo: 'sjsu.png', dates: `2017 – ${masters.date}`,
    organization: masters.school, role: masters.degree,
    story: 'I studied distributed systems and built a file-sharing service using Kafka, Node.js and Spring Boot.',
  },
  {
    internship: true,
    logo: 'dreamworks.png', dates: 'Jun 2018 – Aug 2018',
    organization: 'DreamWorks Animation', role: 'Software Engineering Intern',
    story: 'I built a tool that turned animation frames into H.264 videos for studio teams, cutting storage needs by more than half.',
  },
  {
    internship: true,
    logo: 'blinkpad.svg', dates: 'Sep 2018 – May 2019',
    organization: 'blinkpad', role: 'Full-Stack Development Intern',
    story: 'On a team of four, I built search for a healthcare networking platform using MongoDB and Elasticsearch.',
  },
  {
    internship: true,
    logo: 'sjsu.png', dates: 'Oct 2018 – Feb 2019',
    organization: masters.school, role: 'Image Tech Intern',
  },
  {
    shortName: 'AWS', shortRole: 'SDE II',
    logo: 'aws.svg', dates: roles.aws.dates, job: roles.aws.id,
    organization: roles.aws.company, role: `${roles.aws.title} → SDE II (Dec 2020)`,
    story: 'I moved to Seattle and worked on AWS API Gateway, helping customers connect their APIs to services inside private networks.',
  },
  {
    shortName: 'Oracle',
    logo: 'oracle.png', dates: roles.oracle.dates, job: roles.oracle.id,
    organization: roles.oracle.company, role: roles.oracle.title,
    story: 'I led teams building the infrastructure behind OCI’s AI agents. Today I work on how robots register, map their surroundings and navigate.',
  },
] as const;

export const skills = [
  ['Languages', 'Java, Python, Go, JavaScript'],
  ['AI systems', 'Agent orchestration, MCP, semantic search, retrieval-augmented generation'],
  ['Infrastructure', 'AWS, OCI, Kubernetes, Docker, Helm'],
  ['Data', 'Oracle Database, Redis, DynamoDB, MySQL, Elasticsearch'],
];

export const projects = [
  {
    heading: 'Scaling AI agents',
    summary: 'I led the launch of the infrastructure that ran 6,500 active agents across regions. One region handled up to 119,000 requests in an hour.',
    link: 'https://docs.oracle.com/en-us/iaas/Content/generative-ai-agents/home.htm',
    label: 'OCI Generative AI Agents',
  },
  {
    heading: 'One API for multiple models',
    summary: 'I coordinated 15+ engineers across three teams to deliver an API that lets agents carry context across calls and work with different models.',
    link: 'https://docs.oracle.com/en-us/iaas/Content/generative-ai/responses-api.htm',
    label: 'OCI Responses API',
  },
  {
    heading: 'Private API connections',
    summary: 'I designed how API Gateway manages private connections to resources inside a VPC, including retry handling and support for around 100 subnets.',
    link: 'https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-vpc-links-v2.html',
    label: 'API Gateway VPC links',
  },
];
