// Sample 7-night itineraries. Every route keeps its legacy URL where the old site had one;
// new routes live at /routes/<id>/ and /tr/rotalar/<id>/.
export type Bi = [string, string]; // [English, Turkish]
// One day: place keys joined with '+', title EN, title TR, text EN, text TR.
export type Day = [string, string, string, string, string];
export interface Route {
  id: string;
  en?: string; // legacy English path, if any
  tr?: string; // legacy Turkish path, if any
  region: 'turkey' | 'greece' | 'croatia';
  port: string; // departure port group on the hub
  from: Bi;
  to: Bi;
  oneway: boolean;
  name: Bi;
  best: Bi;
  lede: Bi;
  days: Day[];
}
export const R = (r: Route) => r;
