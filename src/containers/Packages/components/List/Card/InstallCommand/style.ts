import styled from 'styled-components';

import Icon from '@/components/Icon';
import { duration, easing } from '@/styles/animations';
import { visuallyHidden } from '@/styles/mixins';

export const Wrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 2px 2px 2px 8px;
  border-radius: 6px;
  background-color: ${({ theme }) => theme.colors.muted};
  font-size: 12px;
`;

export const CopyButton = styled.button<{ $copied: boolean }>`
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 4px;
  cursor: pointer;
  color: ${({ theme, $copied }) =>
    $copied ? theme.colors.online : theme.colors.mutedForeground};
  transition:
    color ${duration.fast}ms ease,
    background-color ${duration.fast}ms ease,
    scale ${duration.fast}ms ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.edge};
    color: ${({ theme, $copied }) =>
      $copied ? theme.colors.online : theme.colors.foreground};
  }

  &:active {
    scale: 0.88;
  }
`;

const SwappedIcon = styled(Icon)<{ $visible: boolean }>`
  grid-area: 1 / 1;
  width: 12px;
  height: 12px;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  scale: ${({ $visible }) => ($visible ? 1 : 0.3)};
  transition:
    opacity ${duration.fast}ms ease,
    scale ${duration.base}ms ${easing.spring},
    rotate ${duration.base}ms ${easing.spring};
`;

export const Copy = styled(SwappedIcon)`
  rotate: ${({ $visible }) => ($visible ? '0deg' : '-45deg')};
`;

export const Check = styled(SwappedIcon)`
  rotate: ${({ $visible }) => ($visible ? '0deg' : '45deg')};

  path {
    stroke-dasharray: 1;
    stroke-dashoffset: ${({ $visible }) => ($visible ? 0 : 1)};
    transition: stroke-dashoffset ${duration.slow}ms ${easing.entrance};
  }
`;

export const Status = styled.span`
  ${visuallyHidden}
`;
