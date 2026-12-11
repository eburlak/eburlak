import styled from 'styled-components';

import { listWithHyphens } from '@/styles/mixins';

export const Wrapper = styled.ul`
  ${listWithHyphens}
`;

export const Link = styled.a`
  text-decoration: underline;
  text-underline-offset: 3px;
`;
