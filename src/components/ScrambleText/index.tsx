'use client';

import { scramble } from 'burlak/Text/scramble';
import React from 'react';

import { useInView } from '@/hooks';

import * as S from './style';

const bottomEdgeIgnored = '0px 0px -100px 0px';

type TProps = {
  text: string;
};

const ScrambleText = ({ text }: TProps) => {
  const { ref, visible } = useInView<HTMLSpanElement>({
    rootMargin: bottomEdgeIgnored,
  });
  const animatedRef = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    if (!visible || !animatedRef.current) {
      return;
    }

    return scramble(animatedRef.current, { text });
  }, [text, visible]);

  return (
    <span ref={ref}>
      <S.Text>{text}</S.Text>
      <span key={text} ref={animatedRef} aria-hidden="true">
        {text}
      </span>
    </span>
  );
};

export default ScrambleText;
