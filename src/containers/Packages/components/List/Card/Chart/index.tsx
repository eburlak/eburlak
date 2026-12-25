'use client';

import type { Combo, TComboHover } from 'burlak/Chart';
import { useTranslations } from 'next-intl';
import React from 'react';
import { useTheme } from 'styled-components';

import ScrambleText from '@/components/ScrambleText';
import Skeleton from '@/components/Skeleton';
import type { TDailyDownloads } from '@/store/slices/packages';

import { getFormattedDownloads } from '../helpers';
import { getChartData, getChartSettings } from './helpers';

import * as S from './style';

type TProps = {
  dailyDownloads: TDailyDownloads[] | null;
};

const Chart = ({ dailyDownloads }: TProps) => {
  const t = useTranslations('packages');
  const { colors } = useTheme();
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const chartRef = React.useRef<Combo | null>(null);
  const [hovered, setHovered] = React.useState<TComboHover | null>(null);

  React.useEffect(() => {
    if (!dailyDownloads) {
      return;
    }

    let cancelled = false;

    const draw = async () => {
      const { Combo } = await import('burlak/Chart');

      if (cancelled || !canvasRef.current) {
        return;
      }

      const data = getChartData(dailyDownloads, colors);
      const settings = getChartSettings(colors);

      if (chartRef.current) {
        chartRef.current.setSettings(settings);
        chartRef.current.setData(data);
      } else {
        chartRef.current = new Combo({
          element: canvasRef.current,
          data,
          settings,
          onHover: setHovered,
        });
      }
    };

    draw();

    return () => {
      cancelled = true;
    };
  }, [dailyDownloads, colors]);

  React.useEffect(
    () => () => {
      chartRef.current?.destroy();
      chartRef.current = null;
    },
    [],
  );

  return (
    <S.Wrapper>
      <S.Plot>
        {!dailyDownloads && <Skeleton height="40px" />}

        <S.Canvas
          ref={canvasRef}
          role="img"
          aria-label={t('chart')}
          hidden={!dailyDownloads}
        />
      </S.Plot>

      <S.Caption aria-hidden="true">
        {hovered ? (
          <S.Hovered>
            <ScrambleText
              text={`${hovered.label} · ${getFormattedDownloads(hovered.items[0].value)}`}
            />
          </S.Hovered>
        ) : (
          t('daily')
        )}
      </S.Caption>
    </S.Wrapper>
  );
};

export default Chart;
