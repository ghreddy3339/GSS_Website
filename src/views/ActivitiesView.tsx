'use client';

import React from 'react';
import { Activities } from '@/components/Activities';
import { SplitDiscoveryIntro } from '@/components/PageIntroductions';
import { useSite } from '@/context/SiteContext';

export const ActivitiesView: React.FC = () => {
  const { enquireAboutActivity } = useSite();

  return (
    <>
      <SplitDiscoveryIntro
        kicker="Interactive Activity Discovery"
        words={['Explore.', 'Experience.', 'Excel.']}
        introduction="Every activity at Gurukula Samskriti Shibir is an invitation to discover a new skill, strengthen discipline, and uncover quiet confidence across physical, intellectual, artistic, and contemplative realms."
        disciplineCount={17}
        realmCount={6}
      />

      <Activities showHeading={false} onEnquireAboutActivity={enquireAboutActivity} />
    </>
  );
};
