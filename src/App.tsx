import { PrototypeEnding, landOnModel, useRoute as useHashRoute, useSmoothScroll } from './trinity/kit';
import { INVITES as LIST } from './invites';
import { MotionConfig } from 'motion/react';
import { getInvite } from './invites';
import { useRoute } from './shared';
import { Home } from './Home';
import { Invitation } from './Invitation';

function Pages() {
  const route = useRoute();
  const invite = route ? getInvite(route) : undefined;
  return (
    <MotionConfig reducedMotion="user">
      {invite ? <Invitation key={invite.slug} invite={invite} /> : <Home />}
    </MotionConfig>
  );
}

/** Every page ends with the other models of this prototype, then every other Trinity Tech prototype. */
landOnModel(LIST.map((m) => m.slug));

export default function App() {
  useSmoothScroll();
  const [slug] = useHashRoute();
  const cur = LIST.find((m) => m.slug === slug);
  return (
    <>
      <Pages />
      <PrototypeEnding proto="invitation" current={cur?.slug} models={cur ? LIST.map((m) => ({ slug: m.slug, name: m.names, kind: m.kind })) : []} />
    </>
  );
}
