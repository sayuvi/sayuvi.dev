import { gsap } from "./register";

export const select = <T extends Element>(selector: string, root: ParentNode) =>
  gsap.utils.toArray<T>(selector, root);

export function numberFrom(value: string | undefined, fallback: number): number {
  const parsed = Number(value);
  return value !== undefined && Number.isFinite(parsed) ? parsed : fallback;
}
