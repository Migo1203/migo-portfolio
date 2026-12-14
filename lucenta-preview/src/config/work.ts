/** Project categories for the public archive. */
export const disciplines = {
  ecommerce: { label: "电商视觉" },
  product: { label: "产品视觉" },
} as const;

export type Discipline = keyof typeof disciplines;
export const disciplineKeys = Object.keys(disciplines) as [Discipline, ...Discipline[]];
