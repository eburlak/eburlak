import styled from 'styled-components';

import { dashedEdge } from '@/styles/mixins';
import { font } from '@/styles/theme';

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  text-align: left;

  th,
  td {
    padding: 8px 12px 8px 0;
    border-bottom: ${dashedEdge};
    vertical-align: top;
  }

  th {
    font-family: ${font.mono};
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.mutedForeground};
  }

  td {
    color: ${({ theme }) => theme.colors.mutedForeground};
  }

  code {
    font-size: 12px;
    color: ${({ theme }) => theme.colors.foreground};
    white-space: nowrap;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  & + p {
    margin-top: 12px;
  }
`;

export const Updated = styled.p`
  padding: 16px;
  font-family: ${font.mono};
  font-size: 12px;
  color: ${({ theme }) => theme.colors.mutedForeground};
`;
