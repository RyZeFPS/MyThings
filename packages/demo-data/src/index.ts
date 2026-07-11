export { demoActivities } from "./activities";
export { demoBusinessItems } from "./business-items";
export { demoItems } from "./personal-items";
export { demoSpaces } from "./spaces";

import { demoActivities } from "./activities";
import { demoBusinessItems } from "./business-items";
import { demoItems } from "./personal-items";
import { demoSpaces } from "./spaces";

export const demoDataset = {
  spaces: demoSpaces,
  items: demoItems,
  activities: demoActivities,
  businessItems: demoBusinessItems,
} as const;
