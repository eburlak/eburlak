import styled from 'styled-components';

import { listWithHyphens } from '@/styles/mixins';

export const Projects = styled.ul`
  margin-top: 12px;
  ${listWithHyphens}
`;

export const Link = styled.a`
  text-decoration: underline;
  text-underline-offset: 3px;
`;
