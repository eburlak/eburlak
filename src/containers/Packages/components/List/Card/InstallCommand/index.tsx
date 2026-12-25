'use client';

import { useTranslations } from 'next-intl';
import React from 'react';

import CheckIcon from '@/assets/icons/check.svg';
import CopyIcon from '@/assets/icons/copy.svg';

import * as S from './style';

const copiedDurationMs = 1500;

type TProps = {
  packageName: string;
};

const InstallCommand = ({ packageName }: TProps) => {
  const t = useTranslations('packages');
  const [copiedAt, setCopiedAt] = React.useState<number | null>(null);
  const command = `npm i ${packageName}`;
  const isCopied = copiedAt !== null;

  React.useEffect(() => {
    if (copiedAt === null) {
      return;
    }

    const timeoutId = setTimeout(() => setCopiedAt(null), copiedDurationMs);

    return () => clearTimeout(timeoutId);
  }, [copiedAt]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedAt(Date.now());
    } catch {
      setCopiedAt(null);
    }
  };

  return (
    <S.Wrapper>
      <code>{command}</code>
      <S.CopyButton
        type="button"
        onClick={copy}
        $copied={isCopied}
        aria-label={t('copy', { command })}
      >
        <S.Copy as={CopyIcon} $visible={!isCopied} aria-hidden="true" />
        <S.Check as={CheckIcon} $visible={isCopied} aria-hidden="true" />
      </S.CopyButton>
      <S.Status role="status">{isCopied && t('copied')}</S.Status>
    </S.Wrapper>
  );
};

export default InstallCommand;
