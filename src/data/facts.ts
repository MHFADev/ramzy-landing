export interface FactValue {
  prefix?: string;
  to: number;
}

export const factValues: readonly FactValue[] = [
  { prefix: '<', to: 1 },
  { to: 3 },
  { to: 6 },
  { to: 3 },
];
