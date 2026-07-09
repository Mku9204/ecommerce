import "@testing-library/jest-dom/vitest";
import { createElement, type ComponentProps, type ReactNode } from "react";
import { vi } from "vitest";

vi.mock("next/image", () => ({
  default: (props: ComponentProps<"img"> & { fill?: boolean; priority?: boolean }) => {
    const { fill, priority, ...imageProps } = props;
    void fill;
    void priority;

    return createElement("img", imageProps);
  },
}));

vi.mock("next/link", () => ({
  default: ({
    children,
    href,
    ...props
  }: ComponentProps<"a"> & { href: string; children: ReactNode }) =>
    createElement("a", { href, ...props }, children),
}));
