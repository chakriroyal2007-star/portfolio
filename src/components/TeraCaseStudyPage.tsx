import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ExternalLink,
  Database,
  ShieldCheck,
  Mic,
  MapPin,
  Clock,
  Users,
  Cpu,
  AlertTriangle,
  CheckCircle2,
  GitBranch,
  Layers,
  Activity,
} from 'lucide-react';
import { GithubIcon } from './Icons';

interface TeraCaseStudyPageProps {
  onBackToPortfolio: () => void;
}

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Report an incident',
    status: 'Implemented',
    detail:
      'A citizen submits via the public form using text or voice. In the voice-assisted flow, transcription and extraction draft location, affected people, injuries, hazards, and vehicles. The reporter reviews and corrects the draft before submitting.',
  },
  {
    step: '02',
    title: 'Verify the case',
    status: 'Implemented',
    detail:
      'The control operator opens the unique Case ID, verifies location and reported patient count, reviews any voice transcript or recording, and checks duplicate suggestions.',
  },
  {
    step: '03',
    title: 'Assign an ambulance',
    status: 'Implemented · Reassignment planned',
    detail:
      'The operator assigns an available responder (mission enters "assigned"). The responder must explicitly acknowledge the assignment ("acknowledged") before progressing through en_route and on_scene—distinguishing operator dispatch from crew acceptance.',
  },
  {
    step: '04',
    title: 'Coordinate a hospital referral',
    status: 'Implemented · Split referrals planned',
    detail:
      'The operator reviews hospital capacity and sends a referral. The hospital coordinator accepts or rejects it in the timeline; acceptance reserves capacity and unlocks transport.',
  },
  {
    step: '05',
    title: 'Record the handoff',
    status: 'Implemented',
    detail:
      'Responder logs transporting and handover; hospital confirms receipt; responder completes the mission; operator closes the case while retaining the full append-only audit timeline.',
  },
];

const ROLES = [
  {
    role: 'Citizen / Reporter',
    summary: 'Submits an incident without registration, confirms AI-drafted details, and tracks status via a private Case ID & tracking code.',
  },
  {
    role: 'Control Operator',
    summary: 'Claims intake, verifies reports, reviews voice transcripts/evidence, assigns ambulances, requests hospital referrals, and closes cases.',
  },
  {
    role: 'Ambulance Responder',
    summary: 'Acknowledges assignments, updates validated mission states (en_route → on_scene → transporting → handover → completed), and shares GPS.',
  },
  {
    role: 'Hospital Coordinator',
    summary: 'Manages department bed capacity (ICU, emergency, general), accepts or rejects incoming referrals, and confirms patient handover.',
  },
  {
    role: 'Administrator',
    summary: 'Manages organizations, invitations, role access, resource registration, permission overrides, and immutable audit history.',
  },
  {
    role: 'Analyst',
    summary: 'Reviews acknowledgement latency, fleet & bed utilization, category/geographic trends, and historical incident reconstructions.',
  },
];

const TIMELINE_STATES = [
  'reported',
  'verified',
  'assigned',
  'acknowledged',
  'en_route',
  'on_scene',
  'referred',
  'accepted',
  'transporting',
  'handover',
  'completed',
  'closed',
];

export const TeraCaseStudyPage: React.FC<TeraCaseStudyPageProps> = ({ onBackToPortfolio }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'TERA Case Study | Beesabattini Chakradhar Portfolio';
    return () => {
      document.title = 'Beesabattini Chakradhar Portfolio';
    };
  }, []);

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#050507',
        color: '#F8FAFC',
        fontFamily: 'var(--font-body, "Manrope", sans-serif)',
        lineHeight: 1.65,
      }}
    >
      {/* Top Sticky Bar */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          background: 'rgba(5, 5, 7, 0.9)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <div
          style={{
            maxWidth: '1120px',
            margin: '0 auto',
            padding: '0.9rem clamp(1rem, 4vw, 2rem)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <button
            onClick={onBackToPortfolio}
            style={{
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              color: '#FFFFFF',
              padding: '0.5rem 0.95rem',
              borderRadius: '6px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              cursor: 'pointer',
              fontSize: '0.86rem',
              fontWeight: 600,
            }}
          >
            <ArrowLeft size={16} />
            <span>Back to Portfolio</span>
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <a
              href="https://tera-project-dbms.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: '#E50914',
                color: '#FFFFFF',
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                textDecoration: 'none',
                fontSize: '0.85rem',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
              }}
            >
              <ExternalLink size={15} />
              <span>Prototype demo</span>
            </a>
            <a
              href="https://github.com/chakriroyal2007-star/TERA-2.O"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.16)',
                color: '#FFFFFF',
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                textDecoration: 'none',
                fontSize: '0.85rem',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
              }}
            >
              <GithubIcon size={15} />
              <span>Source code</span>
            </a>
          </div>
        </div>
      </header>

      <main
        style={{
          maxWidth: '1120px',
          margin: '0 auto',
          padding: 'clamp(2rem, 5vw, 3.5rem) clamp(1rem, 4vw, 2rem) 5rem',
        }}
      >
        {/* Hero Header */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          style={{ marginBottom: '3.5rem' }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1rem' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono, monospace)',
                fontSize: '0.75rem',
                fontWeight: 700,
                color: '#E50914',
                background: 'rgba(229, 9, 20, 0.12)',
                border: '1px solid rgba(229, 9, 20, 0.3)',
                padding: '0.28rem 0.7rem',
                borderRadius: '4px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              Team DBMS Project · Student Prototype
            </span>
            {['PostgreSQL', 'SQLAlchemy', 'Alembic', 'FastAPI', 'React'].map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: 'var(--font-mono, monospace)',
                  fontSize: '0.75rem',
                  color: '#CBD5E1',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  padding: '0.28rem 0.65rem',
                  borderRadius: '4px',
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <h1
            style={{
              fontSize: 'clamp(2.1rem, 5vw, 3.4rem)',
              fontWeight: 900,
              margin: '0 0 0.5rem 0',
              lineHeight: 1.1,
              fontFamily: 'var(--font-display, "Montserrat", sans-serif)',
            }}
          >
            TERA — Temporal Emergency Resource Allocation & Coordination Platform
          </h1>
          <p
            style={{
              fontSize: '1.15rem',
              color: '#E50914',
              fontWeight: 700,
              margin: '0 0 1.25rem 0',
              letterSpacing: '0.02em',
            }}
          >
            Every second matters.
          </p>
          <p style={{ fontSize: '1.05rem', color: '#CBD5E1', maxWidth: '820px', margin: 0 }}>
            A student prototype that brings incident reporting, ambulance assignment, and hospital handoff into one trackable Case ID and shared timeline across six role-specific portals.
          </p>
        </motion.section>

        {/* Primary Screenshot */}
        <figure style={{ margin: '0 0 3.5rem 0' }}>
          <div
            style={{
              borderRadius: '10px',
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              background: '#0F1117',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.7)',
            }}
          >
            <img
              src="/assets/tera/operator-dashboard.png"
              alt="TERA control operator dashboard showing fictional incident intake, assignment status, and coordinate map"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
          <figcaption
            style={{
              marginTop: '0.75rem',
              fontSize: '0.86rem',
              color: '#94A3B8',
              fontFamily: 'var(--font-mono, monospace)',
            }}
          >
            Figure 1 · Operator dashboard view with fictional test data: incident verification, ambulance assignment status, and hospital referral coordination.
          </figcaption>
        </figure>

        {/* 1. Overview */}
        <SectionBlock number="01" title="Overview" icon={<Layers size={18} color="#E50914" />}>
          <p style={pStyle}>
            TERA explores how a control operator can coordinate an emergency from the first report to the final handoff. Instead of scattering updates across phone calls and spreadsheets, the project brings the incident location, callback details, reported patient count, responder updates, and hospital referral into one case timeline where each participant sees a role-specific view.
          </p>
          <div
            style={{
              marginTop: '1rem',
              padding: '1rem 1.25rem',
              borderRadius: '8px',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              fontSize: '0.92rem',
              color: '#CBD5E1',
            }}
          >
            <strong style={{ color: '#FFFFFF' }}>Team & Attribution Note:</strong> TERA is presented as a{' '}
            <strong style={{ color: '#FFFFFF' }}>student team DBMS project</strong>. In the current{' '}
            <code>TERA-2.O</code> repository history, commits appear under the single account{' '}
            <code>chakriroyal2007-star</code> covering backend modeling/workflow, migrations, optimization experiments, and frontend portals. Individual teammate splits are not itemized in git history and can be clarified directly on request.
          </div>
        </SectionBlock>

        {/* 2. The problem we worked on */}
        <SectionBlock number="02" title="The problem we worked on" icon={<AlertTriangle size={18} color="#E50914" />}>
          <p style={pStyle}>
            During an emergency, the reporter, control operator, ambulance crew, and receiving hospital may each hold different pieces of information. The same location can be reported across multiple calls, an operator may not know whether a dispatched crew actually accepted the assignment, and a transport can start before a hospital confirms it can receive every patient.
          </p>
          <p style={{ ...pStyle, marginBottom: 0 }}>
            TERA anchors every event to a unique <strong>Case ID</strong> and an append-only shared timeline so operators can immediately see what was reported, who took responsibility, which actions were confirmed, and what still needs attention.
          </p>
        </SectionBlock>

        {/* 3. The end-to-end workflow */}
        <SectionBlock number="03" title="The end-to-end workflow" icon={<Activity size={18} color="#E50914" />}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1rem',
            }}
          >
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                style={{
                  background: '#0E1015',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '8px',
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: '0.8rem', color: '#E50914', fontWeight: 800 }}>
                    STEP {item.step}
                  </span>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontFamily: 'var(--font-mono, monospace)',
                      color: item.status.includes('planned') ? '#FBBF24' : '#34D399',
                      background: item.status.includes('planned') ? 'rgba(251, 191, 36, 0.1)' : 'rgba(52, 211, 153, 0.1)',
                      padding: '0.2rem 0.5rem',
                      borderRadius: '4px',
                    }}
                  >
                    {item.status}
                  </span>
                </div>
                <h3 style={{ margin: 0, fontSize: '1.02rem', fontWeight: 700, color: '#FFFFFF' }}>{item.title}</h3>
                <p style={{ margin: 0, fontSize: '0.9rem', color: '#94A3B8' }}>{item.detail}</p>
              </div>
            ))}
          </div>
        </SectionBlock>

        {/* 4. The people who use TERA */}
        <SectionBlock number="04" title="The people who use TERA" icon={<Users size={18} color="#E50914" />}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1rem',
              marginBottom: '1rem',
            }}
          >
            {ROLES.map((r) => (
              <div
                key={r.role}
                style={{
                  background: '#0E1015',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '8px',
                  padding: '1.1rem',
                }}
              >
                <h3 style={{ margin: '0 0 0.4rem 0', fontSize: '0.98rem', fontWeight: 700, color: '#FFFFFF' }}>{r.role}</h3>
                <p style={{ margin: 0, fontSize: '0.88rem', color: '#94A3B8' }}>{r.summary}</p>
              </div>
            ))}
          </div>
          <p style={{ ...pStyle, marginBottom: 0 }}>
            An <strong>AI voice assistant</strong> supports the citizen reporting flow by transcribing spoken descriptions and drafting structured fields—while keeping human review and explicit confirmation mandatory before submission.
          </p>
        </SectionBlock>

        {/* 5. Database and backend engineering */}
        <SectionBlock number="05" title="Database and backend engineering" icon={<Database size={18} color="#E50914" />}>
          <p style={pStyle}>
            The backend is built with <strong>FastAPI</strong>, <strong>PostgreSQL</strong>, <strong>SQLAlchemy ORM</strong>, and <strong>Alembic migrations</strong> (<code>0001</code>–<code>0023</code>). Verified schema inspection of <code>backend/app/models.py</code> shows <strong>48 tables</strong>, <strong>84 foreign keys</strong>, <strong>23 check constraints</strong>, <strong>6 unique constraints</strong>, and <strong>66 indexes</strong>.
          </p>

          {/* Compact ER Relationship Diagram */}
          <div
            style={{
              background: '#0B0D12',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '8px',
              padding: '1.25rem',
              marginBottom: '1.5rem',
              overflowX: 'auto',
            }}
          >
            <div style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: '0.76rem', color: '#94A3B8', marginBottom: '0.75rem' }}>
              CORE RELATIONAL FLOW (POSTGRESQL · SQLALCHEMY)
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                flexWrap: 'wrap',
                fontFamily: 'var(--font-mono, monospace)',
                fontSize: '0.82rem',
              }}
            >
              {[
                'organizations / users / roles',
                '→',
                'incidents (Case ID)',
                '→',
                'missions (ambulances)',
                '→',
                'referrals (departments)',
                '→',
                'reservations (capacities)',
                '→',
                'events & audit_logs (append-only)',
              ].map((node, i) => (
                <span
                  key={i}
                  style={
                    node === '→'
                      ? { color: '#E50914', fontWeight: 800 }
                      : {
                          background: 'rgba(255, 255, 255, 0.05)',
                          border: '1px solid rgba(255, 255, 255, 0.12)',
                          padding: '0.35rem 0.65rem',
                          borderRadius: '4px',
                          color: '#E2E8F0',
                        }
                  }
                >
                  {node}
                </span>
              ))}
            </div>
          </div>

          <ul style={{ margin: '0 0 1.5rem 0', paddingLeft: '1.25rem', color: '#CBD5E1', fontSize: '0.94rem' }}>
            <li style={{ marginBottom: '0.5rem' }}>
              <strong>Consistent locking order:</strong> State-changing endpoints lock rows via <code>SELECT ... FOR UPDATE</code> in strict order (<code>incident → mission → referral → capacity</code>) to prevent deadlocks and race conditions.
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <strong>Immutable audit trail:</strong> <code>events</code>, <code>audit_logs</code>, and <code>incident_status_history</code> preserve append-only transitions; database triggers reject <code>UPDATE</code>/<code>DELETE</code> on audit records.
            </li>
            <li>
              <strong>Verified test suite (per repo verification report):</strong> 106 backend Pytest tests (against PostgreSQL 16 &amp; Redis), 8 Vitest frontend tests, and 9 Playwright E2E tests covering concurrent dispatch (<code>409 Conflict</code>) and bed reservation contention.
            </li>
          </ul>

          {/* 5 Patients / 2 Beds Engineering Example */}
          <div
            style={{
              background: 'rgba(229, 9, 20, 0.07)',
              border: '1px solid rgba(229, 9, 20, 0.28)',
              borderRadius: '8px',
              padding: '1.35rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem' }}>
              <ShieldCheck size={18} color="#E50914" />
              <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#FFFFFF' }}>
                Engineering Case: “Five patients need transport. One hospital can accept only two.”
              </h3>
            </div>
            <p style={{ ...pStyle, fontSize: '0.93rem' }}>
              <strong>Concurrency, retries &amp; cancellation:</strong> When two operators or hospital coordinators attempt to reserve the last bed simultaneously, <code>decide()</code> acquires row locks on <code>Referral</code> and <code>Capacity</code> with <code>with_for_update()</code>. The first transaction increments <code>capacity.reserved</code> and commits; the second sees <code>avail &lt; 1</code> and receives <code>409 Conflict</code>. Retrying a reviewed referral is rejected because <code>r.status != "pending"</code>, and cancelling/rejecting leaves capacity untouched without phantom reservations.
            </p>
            <p style={{ ...pStyle, fontSize: '0.93rem', marginBottom: 0 }}>
              <strong>Known Limitation &amp; Proposed Fix:</strong> Inspection of <code>backend/app/workflow.py</code> confirms that accepting a referral currently increments <code>c.reserved += 1</code> and creates a single <code>Reservation</code> row—meaning a 5-patient referral reserves only 1 bed rather than 2, and cannot automatically split the remaining 3 patients to a second hospital. While migration <code>0023</code> dropped <code>uq_active_mission_per_incident</code> to allow multi-ambulance dispatch, multi-patient split referrals remain open. <strong>Proposed fix:</strong> store <code>requested_beds</code> &amp; <code>accepted_beds</code> on <code>Referral</code>, reserve <code>min(requested, avail)</code> atomically, and create child referrals for the remaining 3 patients.
            </p>
          </div>
        </SectionBlock>

        {/* 6. Voice, maps, and routing */}
        <SectionBlock number="06" title="Voice, maps, and routing" icon={<Mic size={18} color="#E50914" />}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1rem',
              marginBottom: '1.5rem',
            }}
          >
            <div style={cardBoxStyle}>
              <h3 style={cardTitleStyle}>Voice-assisted reporting</h3>
              <p style={cardTextStyle}>
                Uses Sarvam AI speech-to-text/text-to-speech and an OpenRouter-backed LLM (<code>gpt-4.1-mini</code>) to draft structured incident fields. Supports <strong>English (en-IN), Telugu (te-IN), Hindi (hi-IN), Tamil (ta-IN), and Kannada (kn-IN)</strong>. For example, <em>“Seven people were involved, two are safe, so five still need help”</em> illustrates why the reporter must review and confirm the extracted patient count (5, not 7) before submitting.
              </p>
            </div>
            <div style={cardBoxStyle}>
              <h3 style={cardTitleStyle}>
                <MapPin size={15} style={{ display: 'inline', marginRight: '0.35rem', color: '#E50914' }} />
                Maps, ETA &amp; routing
              </h3>
              <p style={cardTextStyle}>
                Operators view incident, ambulance, and hospital coordinates on Leaflet/OSM maps. The routing service supports OSRM, Google, and Mapbox providers with a Haversine fallback (38 km/h average urban speed + 1.5 min turnout). Ambulance GPS updates are explicit readings; demo simulation coordinates are labeled as simulated.
              </p>
            </div>
          </div>

          <figure style={{ margin: '0 0 1.5rem 0' }}>
            <div style={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
              <img
                src="/assets/tera/reporting-form.png"
                alt="TERA voice-assisted incident reporting and transcript review screen"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
            <figcaption style={captionStyle}>
              Figure 2 · Voice-assisted reporting draft review: extracted incident details are presented to the reporter for verification before submission.
            </figcaption>
          </figure>

          {/* Case timeline states */}
          <div style={{ marginBottom: '1.25rem' }}>
            <div style={{ fontFamily: 'var(--font-mono, monospace)', fontSize: '0.78rem', color: '#94A3B8', marginBottom: '0.6rem' }}>
              IMPLEMENTED CASE TIMELINE STATES
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {TIMELINE_STATES.map((st, idx) => (
                <span
                  key={st}
                  style={{
                    fontFamily: 'var(--font-mono, monospace)',
                    fontSize: '0.76rem',
                    padding: '0.28rem 0.6rem',
                    borderRadius: '4px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: idx === TIMELINE_STATES.length - 1 ? '#34D399' : '#E2E8F0',
                  }}
                >
                  {st}
                </span>
              ))}
            </div>
          </div>

          <figure style={{ margin: 0 }}>
            <div style={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
              <img
                src="/assets/tera/handoff-timeline.png"
                alt="TERA operator audit and case handoff timeline view"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
            <figcaption style={captionStyle}>
              Figure 3 · Operator audit and case timeline view tracking verification, dispatch, referral, and handoff history.
            </figcaption>
          </figure>
        </SectionBlock>

        {/* 7. TERA OPTIMA */}
        <SectionBlock number="07" title="TERA OPTIMA · Optimization research" icon={<Cpu size={18} color="#E50914" />}>
          <p style={pStyle}>
            Emergency allocation depends on more than straight-line distance: ambulance equipment level (ALS vs. BLS), patient capacity, simultaneous incidents, road travel time, and hospital bed availability all constrain feasible assignments.
          </p>
          <p style={{ ...pStyle, marginBottom: 0 }}>
            In <code>backend/app/optimization/</code>, the prototype implements <strong>incident priority scoring</strong>, <strong>capacity-aware cost ranking</strong> (weighted travel time + acuity/capacity fit), <strong>hospital ranking</strong>, and a <strong>Dijkstra road-routing demonstration</strong> alongside a documented <strong>Integer Linear Programming (ILP)</strong> formulation (minimizing total cost Z = Σ C<sub>ij</sub> · X<sub>ij</sub> subject to ambulance and patient-capacity constraints). No public research paper URL is published in the repository yet.
          </p>
        </SectionBlock>

        {/* 8. Project status and next steps */}
        <SectionBlock number="08" title="Project status and next steps" icon={<GitBranch size={18} color="#E50914" />}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1rem',
            }}
          >
            <div style={cardBoxStyle}>
              <h3 style={{ ...cardTitleStyle, display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <CheckCircle2 size={16} color="#34D399" />
                <span>Demonstrated today</span>
              </h3>
              <ul style={{ margin: 0, paddingLeft: '1.1rem', color: '#CBD5E1', fontSize: '0.9rem' }}>
                <li>6 role-specific portals with PostgreSQL persistence</li>
                <li>Citizen reporting + voice draft confirmation (5 Indian languages)</li>
                <li>Operator verification, dispatch, and hospital referral locking</li>
                <li>Append-only audit trail &amp; live prototype deployment</li>
              </ul>
            </div>

            <div style={cardBoxStyle}>
              <h3 style={{ ...cardTitleStyle, display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Clock size={16} color="#FBBF24" />
                <span>Planned next steps</span>
              </h3>
              <ul style={{ margin: 0, paddingLeft: '1.1rem', color: '#CBD5E1', fontSize: '0.9rem' }}>
                <li>Multi-hospital split referrals for multi-patient incidents</li>
                <li>Crew reassignment and mission cancellation flows</li>
                <li>Offline / poor-connectivity queue resilience testing</li>
                <li>Supervised campus drill using fictional test cases</li>
              </ul>
            </div>
          </div>
        </SectionBlock>
      </main>
    </div>
  );
};

const SectionBlock: React.FC<{
  number: string;
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}> = ({ number, title, icon, children }) => (
  <section style={{ marginBottom: '3.25rem' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
      <span
        style={{
          fontFamily: 'var(--font-mono, monospace)',
          fontSize: '0.78rem',
          color: '#E50914',
          fontWeight: 800,
        }}
      >
        {number}
      </span>
      {icon}
      <h2
        style={{
          margin: 0,
          fontSize: 'clamp(1.35rem, 3vw, 1.75rem)',
          fontWeight: 800,
          color: '#FFFFFF',
          fontFamily: 'var(--font-display, "Montserrat", sans-serif)',
        }}
      >
        {title}
      </h2>
    </div>
    {children}
  </section>
);

const pStyle: React.CSSProperties = {
  color: '#CBD5E1',
  fontSize: '0.98rem',
  margin: '0 0 1rem 0',
};

const cardBoxStyle: React.CSSProperties = {
  background: '#0E1015',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  borderRadius: '8px',
  padding: '1.25rem',
};

const cardTitleStyle: React.CSSProperties = {
  margin: '0 0 0.55rem 0',
  fontSize: '1rem',
  fontWeight: 700,
  color: '#FFFFFF',
};

const cardTextStyle: React.CSSProperties = {
  margin: 0,
  fontSize: '0.9rem',
  color: '#94A3B8',
};

const captionStyle: React.CSSProperties = {
  marginTop: '0.6rem',
  fontSize: '0.82rem',
  color: '#94A3B8',
  fontFamily: 'var(--font-mono, monospace)',
};
