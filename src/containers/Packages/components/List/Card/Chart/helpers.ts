import type { TDailyDownloads } from '@/store/slices/packages';
import type { TTheme } from '@/styles/theme';

import { getFormattedDay } from '../helpers';

const plotPadding = 6;

const noOffset = { top: 0, right: 0, bottom: 0, left: 0 };

export const getChartData = (
  dailyDownloads: TDailyDownloads[],
  colors: TTheme['colors'],
) => ({
  labels: dailyDownloads.map(({ day }) => getFormattedDay(day)),
  datasets: [
    {
      name: 'daily',
      type: 'line' as const,
      smooth: true,
      color: colors.online,
      values: dailyDownloads.map(({ downloads }) => downloads),
    },
  ],
});

export const getChartSettings = (colors: TTheme['colors']) => ({
  animated: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  replay: { enabled: true },
  view: { styles: { background: colors.background } },
  offset: noOffset,
  grid: {
    enabled: false,
    offset: {
      top: plotPadding,
      right: plotPadding,
      bottom: plotPadding,
      left: plotPadding,
    },
    styles: { borderWidth: 0 },
  },
  labels: { enabled: false, styles: { color: colors.foreground } },
  values: { enabled: false },
  tooltip: { enabled: false },
  data: {
    initialValue: 0,
    column: { enabled: false },
    line: { dots: { width: 0, hover: { enabled: true, width: 4 } } },
  },
});
