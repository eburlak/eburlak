import styled from 'styled-components';

import { monoLabel } from '@/styles/mixins';

export const Wrapper = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 12px;
  margin-top: 12px;
`;

export const Plot = styled.div`
  width: 120px;
  height: 40px;
`;

export const Canvas = styled.canvas`
  display: block;
  width: 100%;
  height: 100%;

  &[hidden] {
    display: none;
  }
`;

export const Caption = styled.div`
  ${monoLabel}
`;

export const Hovered = styled.span`
  color: ${({ theme }) => theme.colors.foreground};
  font-variant-numeric: tabular-nums;
`;
