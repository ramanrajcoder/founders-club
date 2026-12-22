import Hero from '../sections/Hero.jsx';
import Philosophy from '../sections/Philosophy.jsx';
import Experiences from '../sections/Experiences.jsx';
import Community from '../sections/Community.jsx';
import MetalCard from '../sections/MetalCard.jsx';
import Membership from '../sections/Membership.jsx';
import Opportunities from '../sections/Opportunities.jsx';
import Highlights from '../sections/Highlights.jsx';
import FinalCta from '../sections/FinalCta.jsx';

export default function Home({ onLogin, onNotice }) {
  return (
    <>
      <Hero />
      <Philosophy />
      <Experiences />
      <Community onLogin={onLogin} />
      <MetalCard />
      <Membership />
      <Opportunities />
      <Highlights />
      <FinalCta onNotice={onNotice} />
    </>
  );
}
