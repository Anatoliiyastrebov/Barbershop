import {
  createElement,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";
import { useReveal } from "../hooks/useReveal";

type Props = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  style?: CSSProperties;
};

export function Reveal({ children, className = "", as: Tag = "div", style }: Props) {
  const ref = useReveal<HTMLElement>();

  return createElement(
    Tag,
    { ref, className: `reveal ${className}`.trim(), style },
    children
  );
}
