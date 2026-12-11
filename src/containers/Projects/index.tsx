'use client';

import { useTranslations } from 'next-intl';

import Section from '@/components/Section';

import * as S from './style';

const Projects = () => {
  const t = useTranslations('section');
  const tProjects = useTranslations('projects');

  return (
    <Section id="projects" title={t('projects')}>
      <S.Wrapper>
        {tProjects.raw('items').map((project: string, index: number) => (
          <li key={project}>
            <span>
              {tProjects.rich(`items.${index}`, {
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
      </S.Wrapper>
    </Section>
  );
};

export default Projects;
