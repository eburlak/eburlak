'use client';

import { useTranslations } from 'next-intl';

import Telemetry from './components/Telemetry';

import * as S from './style';

const Footer = () => {
  const t = useTranslations();

  return (
    <S.Wrapper>
      <S.Gutter />
      <Telemetry />
      <S.Credits>
        <p>
          &copy; {new Date().getFullYear()} {t('profile.name')}
        </p>

        <S.PolicyLink href="/privacy">{t('privacy.link')}</S.PolicyLink>
      </S.Credits>
    </S.Wrapper>
  );
};

export default Footer;
