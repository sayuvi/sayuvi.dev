import { ScrollTrigger } from "./register";

export function pauseOffscreen(element: Element, animation: gsap.core.Animation): void {
  const trigger = ScrollTrigger.create({
    trigger: element,
    onToggle: (self) => animation.paused(!self.isActive),
  });
  animation.paused(!trigger.isActive);
}
