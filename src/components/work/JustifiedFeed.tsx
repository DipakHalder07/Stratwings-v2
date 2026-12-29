import * as React from "react";

const PORTRAIT_MAX_RATIO = 1.1;

/**
 * Groups media into rows that mix wide films with vertical reels and never leave a lone small item.
 * Order is preserved within each shape.
 */
export function packJustifiedRows<T>(items: T[], ratioOf: (item: T) => number): T[][] {
  const wide = items.filter((item) => ratioOf(item) >= PORTRAIT_MAX_RATIO);
  const tall = items.filter((item) => ratioOf(item) < PORTRAIT_MAX_RATIO);
  const rows: T[][] = [];
  const takeWide = (count: number) => wide.splice(0, count);
  const takeTall = (count: number) => tall.splice(0, count);

  // One film with a few reels reads best as a full-width opener
  if (wide.length === 1 && (tall.length === 3 || tall.length === 4)) {
    return [takeWide(1), takeTall(4)];
  }

  let mixedRows = 0;
  while (wide.length > 0 && tall.length >= 2) {
    const breather = rows.length % 2 === 1;
    if (breather && wide.length >= 2 && wide.length * 2 >= tall.length) {
      rows.push(takeWide(2));
    } else if (breather && tall.length >= 4 && tall.length > wide.length * 2) {
      rows.push(takeTall(4));
    } else {
      rows.push(
        mixedRows % 2 === 0
          ? [...takeWide(1), ...takeTall(2)]
          : [...takeTall(2), ...takeWide(1)]
      );
      mixedRows += 1;
    }
  }

  if (tall.length === 1 && wide.length > 0) {
    rows.push([...takeWide(wide.length % 2 === 0 ? 2 : 1), ...takeTall(1)]);
  }
  while (wide.length > 0) rows.push(takeWide(wide.length === 3 ? 3 : 2));

  while (tall.length > 0) {
    if (tall.length <= 2 && rows.length > 0) {
      // Too few for their own row: tuck them into the closing rows instead
      for (let i = rows.length - 1; tall.length > 0; i = i > 0 ? i - 1 : rows.length - 1) {
        rows[i]!.push(...takeTall(1));
      }
    } else {
      rows.push(takeTall(tall.length === 5 ? 5 : tall.length === 6 ? 3 : 4));
    }
  }

  return rows;
}

/** Row height below lg, where 54vw fits two vertical cards per line and gives wide ones a full line. */
const SMALL_ROW_HEIGHT = "54vw";

/**
 * An odd vertical card would sit alone on its own line below lg, so such rows use a height at which
 * it shares a line with a wide card (or, with no wide card, at which three verticals fit).
 */
function smallRowHeight(ratios: number[]): string {
  const wide = ratios.filter((ratio) => ratio >= PORTRAIT_MAX_RATIO);
  const tall = ratios.filter((ratio) => ratio < PORTRAIT_MAX_RATIO);
  if (tall.length % 2 === 0) return SMALL_ROW_HEIGHT;
  if (wide.length === 0) return tall.length === 1 ? SMALL_ROW_HEIGHT : "42vw";
  return `${(82 / (Math.max(...wide) + Math.max(...tall))).toFixed(1)}vw`;
}

interface JustifiedFeedProps<T> {
  items: T[];
  ratioOf: (item: T) => number;
  /** Matching items get their own rows after everything else. */
  isClosing?: (item: T) => boolean;
  /** Render one `<li>`; `index` counts across all rows. */
  renderItem: (item: T, index: number) => React.ReactNode;
}

/**
 * Justified media rows: every card keeps its media's own aspect ratio, so nothing is cropped, while
 * each row still fills the full width at one shared height.
 */
export function JustifiedFeed<T>({
  items,
  ratioOf,
  isClosing,
  renderItem,
}: JustifiedFeedProps<T>) {
  const rows = React.useMemo(() => {
    const packed = isClosing
      ? [
          ...packJustifiedRows(items.filter((item) => !isClosing(item)), ratioOf),
          ...packJustifiedRows(items.filter(isClosing), ratioOf),
        ]
      : packJustifiedRows(items, ratioOf);
    return packed.map((row, rowIdx) => ({
      row,
      smallHeight: smallRowHeight(row.map(ratioOf)),
      start: packed.slice(0, rowIdx).reduce((sum, prev) => sum + prev.length, 0),
    }));
  }, [items, ratioOf, isClosing]);

  return (
    <div className="flex flex-col gap-3 lg:gap-[clamp(0.75rem,1.2vw,1.25rem)]">
      {rows.map(({ row, start, smallHeight }) => (
        <ul
          key={start}
          data-gsap-stagger-item
          style={{ "--feed-row-small": smallHeight } as React.CSSProperties}
          className="flex flex-wrap items-start justify-center gap-3 [--feed-row:var(--feed-row-small)] lg:flex-nowrap lg:gap-[clamp(0.75rem,1.2vw,1.25rem)] lg:[--feed-row:20rem]"
        >
          {row.map((item, idx) => renderItem(item, start + idx))}
        </ul>
      ))}
    </div>
  );
}
