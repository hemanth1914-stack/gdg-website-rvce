"use client";

import React from "react";
import { ANIMATION_CONFIG, type RevealVariant } from "@/lib/animation";
import { Reveal } from "./Reveal";

export interface StaggerGroupProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  baseDelay?: number;
  step?: number;
  once?: boolean;
  className?: string;
  as?: React.ElementType;
}

export function StaggerGroup({
  children,
  variant = "zoom-in",
  baseDelay = 0,
  step = ANIMATION_CONFIG.staggerDelay,
  once = false,
  className = "",
  as: Container = "div",
}: StaggerGroupProps) {
  const childArray = React.Children.toArray(children);

  return (
    <Container className={className}>
      {childArray.map((child, index) => {
        // Stagger per visual group (mod 3) so lower rows don't accumulate huge delays
        const itemDelay = baseDelay + (index % 3) * step;
        return (
          <Reveal
            key={
              React.isValidElement(child) && child.key != null
                ? child.key
                : index
            }
            variant={variant}
            delay={itemDelay}
            once={once}
            className="h-full"
          >
            {child}
          </Reveal>
        );
      })}
    </Container>
  );
}
