"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useMemo,
  useState,
  type ReactElement,
  type ReactNode,
  type RefAttributes,
  type RefObject,
} from "react";
import useScrollSpy from "react-use-scrollspy";
import Sidebar, { NAVBAR_OFFSET, type SidebarItem } from "@/components/Sidebar";

// react-use-scrollspy activates a section only when its top strictly
// crosses the offset line. A click scrolls a section to sit exactly at
// NAVBAR_OFFSET, so add a small buffer to make sure it registers as active
// immediately instead of waiting for a follow-up scroll event.
const SCROLLSPY_OFFSET = NAVBAR_OFFSET + 8;

export default function SidebarSections({
  items,
  contentClassName,
  children,
}: {
  items: SidebarItem[];
  contentClassName?: string;
  children: ReactNode;
}) {
  const refs = useMemo(
    () =>
      items.map(
        () => ({ current: null }) as unknown as RefObject<HTMLElement>,
      ),
    [items],
  );

  const activeIndex = useScrollSpy({
    sectionElementRefs: refs,
    offsetPx: -SCROLLSPY_OFFSET,
  });

  // When the last section is shorter than the scroll distance needed to
  // push its top past the offset line, the spy above never selects it.
  // Force it active once the page is scrolled to (near) the bottom.
  const [isAtBottom, setIsAtBottom] = useState(false);

  useEffect(() => {
    const checkBottom = () => {
      setIsAtBottom(
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 4,
      );
    };
    checkBottom();
    window.addEventListener("scroll", checkBottom, { passive: true });
    window.addEventListener("resize", checkBottom);
    return () => {
      window.removeEventListener("scroll", checkBottom);
      window.removeEventListener("resize", checkBottom);
    };
  }, []);

  const activeId = isAtBottom
    ? (items[items.length - 1]?.id ?? "")
    : (items[activeIndex ?? 0]?.id ?? "");

  const indexById = useMemo(
    () => new Map(items.map((item, index) => [item.id, index])),
    [items],
  );

  const enhancedChildren = Children.map(children, (child) => {
    if (!isValidElement<{ id?: string }>(child)) return child;
    const index = child.props.id ? indexById.get(child.props.id) : undefined;
    if (index === undefined) return child;
    return cloneElement(child as ReactElement, {
      ref: refs[index],
    } as RefAttributes<HTMLElement>);
  });

  return (
    <>
      <Sidebar items={items} activeId={activeId} />
      <div className={contentClassName}>{enhancedChildren}</div>
    </>
  );
}
