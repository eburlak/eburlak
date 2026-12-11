'use client';

import { useTranslations } from 'next-intl';

import Section from '@/components/Section';
import { getExperienceYears } from '@/data/experience';

import * as S from './style';

const About = () => {
  const t = useTranslations('section');
  const tProfile = useTranslations('profile');

  const years = getExperienceYears();

  return (
    <Section id="about" title={t('about')}>
      {tProfile.raw('about').map((paragraph: string, index: number) => (
        <p key={paragraph}>{tProfile(`about.${index}`, { years })}</p>
      ))}
      <S.Projects>
        {tProfile.raw('projects').map((project: string, index: number) => (
          <li key={project}>
            <span>
              {tProfile.rich(`projects.${index}`, {
                nextStarter: (children) => (
                  <S.Link
                    href="https://github.com/eburlak/nextjs"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {children}
                  </S.Link>
                ),
              })}
            </span>
          </li>
        ))}
      </S.Projects>
    </Section>
  );
};

export default About;
