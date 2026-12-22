import { useState } from 'react';
import { Briefcase, CalendarDays, Mail, MessagesSquare, Users } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import { briefs, directory, gatherings, posts } from '../data/community.js';

const TABS = [
  { id: 'feed', label: 'Community Feed', icon: MessagesSquare, heading: 'Executive Briefings & Member Updates', badge: 'Example Feed' },
  { id: 'directory', label: 'Member Directory', icon: Users, heading: 'Verified Member Directory', badge: 'Conceptual Profiles' },
  { id: 'partnerships', label: 'Partnerships', icon: Briefcase, heading: 'Partnership & Collaboration Desk', badge: 'Member Briefs' },
  { id: 'messages', label: 'Direct Messaging', icon: Mail, heading: 'Private Direct Messaging', badge: 'Concept' },
  { id: 'events', label: 'Upcoming Events', icon: CalendarDays, heading: 'Curated Club Calendar', badge: 'Invitation Only' },
];

const PANELS = {
  feed: () =>
    posts.map((post) => (
      <article key={post.name} className="panel stack stack--sm">
        <div className="row row--between">
          <div className="small">
            <p>{post.name}</p>
            <p className="muted">{post.role}</p>
          </div>
          <span className="eyebrow tag">{post.tag}</span>
        </div>
        <p className="small muted">{post.body}</p>
      </article>
    )),
  directory: () => (
    <div className="grid grid--profiles">
      {directory.map((member) => (
        <div key={member.name} className="panel panel--tight stack stack--xs">
          <span className="mono gold upper">{member.circle}</span>
          <p className="headline-sm">{member.name}</p>
          <p className="small muted">{member.role}</p>
          <p className="small muted">{member.place}</p>
        </div>
      ))}
    </div>
  ),
  partnerships: () =>
    briefs.map((brief) => (
      <div key={brief.label} className="panel stack stack--xs">
        <span className="eyebrow">{brief.label}</span>
        <p>{brief.text}</p>
      </div>
    )),
  messages: () => (
    <div className="panel stack stack--sm">
      <p className="small gold">Marcus Sterling — Sterling Hospitality Group</p>
      <p className="muted">“Alexander, it was a pleasure speaking at the Mayfair dinner. Would welcome a brief call next Tuesday regarding the Milan advisory board.”</p>
    </div>
  ),
  events: () =>
    gatherings.map((event) => (
      <div key={event.title} className="panel stack stack--xs">
        <span className="mono gold upper">{event.place}</span>
        <p className="headline-sm">{event.title}</p>
        <p className="small muted">{event.note}</p>
      </div>
    )),
};

function ConnectionRequest() {
  const [status, setStatus] = useState(null);

  return (
    <div className="panel panel--sunken panel--tight stack stack--xs">
      <p className="small semibold">Henrik Lindholm</p>
      <p className="small muted">Director, NorthSea Holdings</p>
      {status ? (
        <div className="row">
          <span className="eyebrow" role="status">{status} (demo)</span>
          <button type="button" className="text-link" onClick={() => setStatus(null)}>Undo</button>
        </div>
      ) : (
        <div className="row">
          <button type="button" className="btn btn--primary btn--mini" onClick={() => setStatus('Accepted')}>Accept</button>
          <button type="button" className="btn btn--line btn--mini" onClick={() => setStatus('Declined')}>Decline</button>
        </div>
      )}
    </div>
  );
}

export default function Community({ onLogin }) {
  const [active, setActive] = useState('feed');
  const tab = TABS.find((item) => item.id === active);

  return (
    <section id="community" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="The Digital Community"
          title="Your Network. Beyond The Room."
          aside={<button type="button" className="btn btn--outline btn--large" onClick={onLogin}>Discover The Digital Community</button>}
        >
          The Founders Club experience doesn’t end when an event concludes. Our private digital community allows members to remain connected, discover opportunities and engage with fellow leaders from anywhere.
        </SectionHeading>

        <div className="portal">
          <div className="portal__chrome">
            <div className="row row--gap">
              <span className="headline-sm gold">FC</span>
              <span className="portal__divider" />
              <span className="eyebrow eyebrow--muted">Private Member Portal — Conceptual Preview</span>
            </div>
            <div className="row row--gap">
              <span className="mono gold">ID: FC-000128</span>
              <span className="avatar" aria-label="Alexander Morgan (demonstration member)">AM</span>
            </div>
          </div>

          <div className="portal__grid">
            <div className="portal__tabs" role="group" aria-label="Portal sections">
              {TABS.map(({ id, label, icon: Icon }) => (
                <button key={id} type="button" className="portal__tab" aria-pressed={id === active} onClick={() => setActive(id)}>
                  <Icon size={18} aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>

            <div className="portal__main stack" aria-live="polite">
              <div className="portal__head">
                <h3 className="title-md">{tab.heading}</h3>
                <span className="eyebrow">{tab.badge}</span>
              </div>
              {PANELS[active]()}
            </div>

            <aside className="portal__rail">
              <div className="stack stack--sm">
                <span className="eyebrow">Connection Requests</span>
                <ConnectionRequest />
              </div>
              <div className="stack stack--sm portal__upcoming">
                <span className="eyebrow">Upcoming Gatherings</span>
                <div className="small"><p className="semibold">The Founders' Dinner</p><p className="muted">London • Private Salon</p></div>
                <div className="small"><p className="semibold">Executive Lunch</p><p className="muted">New York • Midtown</p></div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
