declare module "@studio-freight/lenis" {
  export interface LenisOptions {
    duration?: number;
    easing?: (t: number) => number;
    smoothWheel?: boolean;
    smoothTouch?: boolean;
    [key: string]: any;
  }

  export default class Lenis {
    constructor(opts?: LenisOptions);
    raf(time?: number): void;
    destroy(): void;
  }
}
