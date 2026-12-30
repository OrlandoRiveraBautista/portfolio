import { useRef } from "react";
import type { IconHandle } from "@animateicons/react";

/** Plays an icon while a HeroUI (React Aria) control is hovered. */
export function useHoverIcon() {
  const ref = useRef<IconHandle>(null);
  const hoverProps = {
    onHoverStart: () => ref.current?.startAnimation(),
    onHoverEnd: () => ref.current?.stopAnimation(),
  };
  return { ref, hoverProps };
}
