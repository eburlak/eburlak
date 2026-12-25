declare type TAnyObject = Record<string, unknown>;
declare type TAnyFunction = (...args: unknown[]) => unknown;
declare type TSvgComponent = React.ComponentType<React.ComponentProps<'svg'>>;

declare module 'notificit';

declare module 'burlak/Text/scramble' {
  export const scramble: (
    element: Element,
    options?: {
      text?: string;
      glyphs?: string;
      characterDelay?: number;
      frameDelay?: number;
    },
  ) => () => void;
}

declare module 'burlak/Chart' {
  type TComboData = {
    labels: string[];
    datasets: {
      name: string;
      type: 'bar' | 'line' | 'dot';
      values: number[];
      color?: string;
      smooth?: boolean;
    }[];
  };

  export type TComboHover = {
    index: number;
    label: string;
    items: {
      index: number;
      name: string;
      value: number;
      color: string;
      x: number;
      y: number;
    }[];
  };

  export class Combo {
    constructor(options: {
      element: HTMLCanvasElement;
      data: TComboData;
      settings?: TAnyObject;
      onHover?: (hover: TComboHover | null) => void;
    });
    setData(data: TComboData): void;
    setSettings(settings: TAnyObject): void;
    destroy(): void;
  }
}

interface Window {
  notifications?: {
    addMessage: (data: {
      message: string;
      type?: string;
      delay?: number;
    }) => void;
    destroy: () => void;
    loadingOn: () => void;
    loadingOff: () => void;
  };
}
