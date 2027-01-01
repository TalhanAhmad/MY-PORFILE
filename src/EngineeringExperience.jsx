import { Fragment } from 'react'
import {
  LaravelScene, WordPressScene, AutomationScene, AssistantScene,
  PaymentScene, SaaSScene, DocumentScene, DeviceScene,
} from './ServiceScenes'
import './engineering.css'

function WebStack() {
  return (
    <svg viewBox="0 0 520 250" aria-hidden="true" className="engineering-art web-stack">
      <defs>
        <linearGradient id="web-glass" x2=".7" y2="1">
          <stop stopColor="#374c29" />
          <stop offset="1" stopColor="#121c17" />
        </linearGradient>
      </defs>
      <g stroke="#86aa5b" strokeWidth="1.5" fill="url(#web-glass)">
        <rect x="16" y="58" width="164" height="124" rx="12" />
        <rect x="248" y="80" width="84" height="80" rx="16" />
        {[140, 114, 88].map(y => (
          <g key={y} transform={`translate(400 ${y})`}>
            <path d="M0 0v24a49 14 0 0 0 98 0V0" />
            <ellipse cx="49" rx="49" ry="14" />
            <circle cx="81" cy="24" r="3" fill="currentColor" />
          </g>
        ))}
      </g>
      <path d="M16 82h164M54 82v100" stroke="#86aa5b" />
      <path d="M29 70h1m9 0h1m9 0h1" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <path d="M28 99h14M28 109h14M28 119h8M71 102h75M71 114h56" stroke="#afc69b" strokeWidth="4" strokeLinecap="round" />
      <rect x="70" y="132" width="91" height="30" rx="7" fill="currentColor" />
      <text x="116" y="153" className="web-save">Save</text>
      <path className="web-cursor" d="M147 150l4 24 6-7 9 10 5-5-10-9 8-4Z" fill="#0a110e" stroke="white" strokeWidth="2" />
      <path className="web-api" d="M280 109l-11 11 11 11m20-22 11 11-11 11m-6-28-8 34" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M180 120h68m84 0h68" stroke="#87a862" strokeDasharray="3 5" />
      <g className="web-packet">
        <circle cx="181" cy="120" r="5" fill="currentColor" />
        <circle cx="181" cy="120" r="9" stroke="currentColor" opacity=".4" />
      </g>
      <g className="web-saved">
        <circle cx="449" cy="87" r="22" fill="currentColor" />
        <path d="M438 87l8 8 14-16" stroke="#152112" strokeWidth="4" />
      </g>
      <text x="98" y="217">Frontend</text>
      <text x="290" y="217">Backend</text>
      <text x="449" y="217">Database</text>
    </svg>
  )
}

const layers = [3, 5, 7, 5, 3].map((size, column) =>
  Array.from({ length: size }, (_, row) => ({
    x: 56 + column * 102,
    y: 134 + (row - (size - 1) / 2) * 36,
  })),
)

function NeuralNetwork() {
  return (
    <svg viewBox="0 0 520 268" aria-hidden="true" className="engineering-art neural-net">
      {layers.slice(1).map((layer, i) => (
        <g key={i} style={{ '--step': i }}>
          {layers[i].map(({ x, y }) => layer.map(target => {
            const curve = `M${x} ${y} C${x + 52} ${y} ${target.x - 52} ${target.y} ${target.x} ${target.y}`
            return (
              <Fragment key={curve}>
                <path d={curve} stroke="#9ecc73" opacity=".25" />
                {Math.abs(y - target.y) === 36 && (
                  <path className="neural-signal" d={curve} pathLength="1" stroke="currentColor" strokeWidth="2" />
                )}
              </Fragment>
            )
          }))}
        </g>
      ))}
      {layers.map((layer, i) => (
        <g key={i} style={{ '--step': i }}>
          {layer.map(({ x, y }) => (
            <g key={y}>
              <circle cx={x} cy={y} r="9" fill="#18221a" stroke="#8aaf63" />
              <circle className="neural-node" cx={x} cy={y} r="4" fill="currentColor" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  )
}

const disciplines = [
  {
    title: 'Full-stack web development',
    text: 'I build responsive web apps, from the screens customers use to the APIs and databases behind them.',
    diagram: WebStack,
    groups: [
      ['Frontend', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
      ['Backend', 'Node.js', 'NestJS', 'Django', 'REST APIs', 'Prisma'],
      ['Databases', 'PostgreSQL', 'MongoDB', 'MySQL', 'Redis'],
    ],
  },
  {
    title: 'AI & machine learning',
    text: 'I train models on business data, deploy them as APIs and measure how well they predict real outcomes.',
    diagram: NeuralNetwork,
    groups: [
      ['Data', 'Python', 'Data preparation', 'Feature engineering'],
      ['Models', 'Model training', 'Inference', 'Model evaluation'],
      ['Deployment', 'MLOps', 'AWS', 'Docker', 'Model monitoring'],
    ],
  },
  {
    title: 'PHP & Laravel',
    text: 'I build admin dashboards and APIs, and move slow tasks into background jobs.',
    scene: LaravelScene,
    keywords: ['PHP', 'Laravel', 'MySQL', 'RESTful APIs', 'Job queues'],
  },
  {
    title: 'WordPress development',
    text: 'I create websites and online stores your team can update without editing code.',
    scene: WordPressScene,
    keywords: ['Custom themes', 'Plugin development', 'WooCommerce', 'PHP'],
  },
  {
    title: 'Workflow automation',
    text: 'I connect forms to your CRM, route leads to the right person and automate follow-up emails.',
    scene: AutomationScene,
    keywords: ['CRM integration', 'Lead capture', 'Webhooks', 'Email automation'],
  },
  {
    title: 'AI integrations',
    text: 'I add support chatbots that search your knowledge base and cite the sources behind their answers.',
    scene: AssistantScene,
    keywords: ['LLM APIs', 'RAG', 'Semantic search', 'AI agents', 'Chatbots'],
  },
  {
    title: 'Payment integrations',
    text: 'I connect payment gateways to your checkout and keep orders in sync with payments and refunds.',
    scene: PaymentScene,
    keywords: ['Stripe', 'SumUp', 'Subscriptions', 'Webhooks', 'Recurring billing'],
  },
  {
    title: 'SaaS products',
    text: 'I take a SaaS MVP to launch with separate workspaces, team permissions and subscription plans.',
    scene: SaaSScene,
    keywords: ['Multi-tenancy', 'Authentication', 'Role-based access', 'Cloud deployment'],
  },
  {
    title: 'AI products',
    text: 'I build tools that turn PDFs into structured records and flag uncertain results for human review.',
    scene: DocumentScene,
    keywords: ['Generative AI', 'Document processing', 'Data extraction', 'Validation'],
  },
  {
    title: 'Mobile & desktop apps',
    text: 'I build connected apps so updates from a phone reach the team’s desktop dashboard.',
    scene: DeviceScene,
    keywords: ['Cross-platform apps', 'API integration', 'Data sync', 'Admin portals'],
  },
]

function Keywords({ terms }) {
  return <ul className="engineering-terms">{terms.map(term => <li key={term}>{term}</li>)}</ul>
}

export default function EngineeringExperience() {
  return (
    <section className="content-wrap engineering" id="experience" aria-labelledby="experience-title">
      <header data-reveal>
        <span className="section-kicker">Experience / AI software engineer</span>
        <h3 id="experience-title">What I <em>build.</em></h3>
      </header>
      <div className="engineering-grid">
        {disciplines.map(({ title, text, diagram: Diagram, scene: Scene, groups, keywords }, i) => (
          <article key={title} className={Diagram ? 'engineering-feature' : 'engineering-skill'} data-reveal data-animate>
            {Diagram ? <Diagram /> : (
              <svg className="skill-scene" viewBox="0 0 128 112" aria-hidden="true"><Scene /></svg>
            )}
            <div>
              <h4>{title}</h4>
              <p>{text}</p>
            </div>
            {groups ? (
              <dl className="engineering-groups">
                {groups.map(([label, ...terms]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd><Keywords terms={terms} /></dd>
                  </div>
                ))}
              </dl>
            ) : <Keywords terms={keywords} />}
            {Diagram && <span aria-hidden="true">0{i + 1}</span>}
          </article>
        ))}
      </div>
    </section>
  )
}
