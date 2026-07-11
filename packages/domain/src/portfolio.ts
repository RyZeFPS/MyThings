import { ITEM_CATEGORIES } from "./types";

import type { Item, PortfolioSummary } from "./types";

const DEFAULT_CURRENCY = "EUR";

const isCurrentlyOwned = (item: Item): boolean =>
  item.status !== "archived" && item.status !== "transferred";

const isDateInRange = (startsAt: string, expiresAt: string, now: Date): boolean => {
  const startTime = Date.parse(startsAt);
  const expiryTime = Date.parse(expiresAt);
  const nowTime = now.getTime();

  return (
    Number.isFinite(startTime) &&
    Number.isFinite(expiryTime) &&
    startTime <= nowTime &&
    expiryTime >= nowTime
  );
};

export const calculatePortfolioSummary = (
  items: readonly Item[],
  spaceId: string,
  now: Date = new Date(),
): PortfolioSummary => {
  const ownedItems = items.filter(
    (item) => item.spaceId === spaceId && isCurrentlyOwned(item),
  );
  const currency = ownedItems[0]?.currency ?? DEFAULT_CURRENCY;

  if (ownedItems.some((item) => item.currency !== currency)) {
    throw new RangeError("A portfolio summary cannot combine multiple currencies.");
  }

  const categories = ITEM_CATEGORIES.map((category) => {
    const categoryItems = ownedItems.filter((item) => item.category === category);

    return {
      category,
      itemCount: categoryItems.length,
      totalValueMinor: categoryItems.reduce(
        (total, item) => total + item.currentValueMinor,
        0,
      ),
    };
  });

  return {
    spaceId,
    currency,
    itemCount: ownedItems.length,
    totalValueMinor: ownedItems.reduce(
      (total, item) => total + item.currentValueMinor,
      0,
    ),
    activeWarrantyCount: ownedItems.filter(
      (item) =>
        item.warranty !== undefined &&
        isDateInRange(item.warranty.startsAt, item.warranty.expiresAt, now),
    ).length,
    activeLoanCount: ownedItems.filter((item) => item.loan?.status === "active").length,
    dormantValueMinor: ownedItems
      .filter((item) => item.isDormant)
      .reduce((total, item) => total + item.currentValueMinor, 0),
    categories,
  };
};
