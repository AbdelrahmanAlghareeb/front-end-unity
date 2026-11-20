/**
 * Pinned framework versions. Every page and version badge reads from here,
 * so bumping a framework is a one-line change. Keep in sync with package.json.
 */
export type FrameworkId = 'angular' | 'vue' | 'react' | 'svelte';

export interface Framework {
  id: FrameworkId;
  name: string;
  version: string;
  lang: string;
  docs: string;
}

export const frameworks: Framework[] = [
  { id: 'angular', name: 'Angular', version: '22.3', lang: 'ts', docs: 'https://angular.dev' },
  { id: 'vue', name: 'Vue', version: '3.5', lang: 'vue', docs: 'https://vuejs.org' },
  { id: 'react', name: 'React', version: '19.3', lang: 'tsx', docs: 'https://react.dev' },
  { id: 'svelte', name: 'Svelte', version: '5.58', lang: 'svelte', docs: 'https://svelte.dev' },
];

/** Status of an API at the pinned version. */
export type ApiStatus = 'stable' | 'experimental' | 'legacy';

/** One API entry for version badges, e.g. { since: '17.2', status: 'stable' }. */
export interface ApiVersion {
  framework: FrameworkId;
  api: string;
  since: string;
  status: ApiStatus;
}
