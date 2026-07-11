export const PERSONAL_SPACE_ID = "space-personal-alex";
export const BUSINESS_SPACE_ID = "space-business-norte-studio";

export const ITEM_CATEGORIES = ["Tecnología", "Hogar", "Fotografía"] as const;

export type ItemCategory = (typeof ITEM_CATEGORIES)[number];

export type ItemStatus = "owned" | "loaned" | "maintenance" | "archived" | "transferred";

export type ItemCondition = "new" | "excellent" | "good" | "fair" | "needs_repair";

export type LoanStatus =
  | "draft"
  | "requested"
  | "accepted"
  | "active"
  | "return_requested"
  | "returned"
  | "cancelled"
  | "disputed";

export interface ItemWarranty {
  readonly provider: string;
  readonly startsAt: string;
  readonly expiresAt: string;
  readonly reference?: string;
}

export interface ItemLoan {
  readonly borrowerName: string;
  readonly status: LoanStatus;
  readonly startsAt: string;
  readonly dueAt?: string;
}

export interface Item {
  readonly id: string;
  readonly spaceId: string;
  readonly name: string;
  readonly brand?: string;
  readonly model?: string;
  readonly category: ItemCategory;
  readonly status: ItemStatus;
  readonly condition: ItemCondition;
  readonly currentValueMinor: number;
  readonly purchasePriceMinor?: number;
  readonly currency: string;
  readonly purchasedAt?: string;
  readonly lastUsedAt?: string;
  readonly isDormant: boolean;
  readonly warranty?: ItemWarranty;
  readonly loan?: ItemLoan;
  readonly location?: string;
  readonly notes?: string;
  readonly tags: readonly string[];
  readonly createdAt: string;
  readonly updatedAt: string;
}

export type SpaceType = "personal" | "household" | "business" | "team";

export type SpaceRole = "owner" | "admin" | "manager" | "member" | "viewer" | "auditor";

export interface Space {
  readonly id: string;
  readonly name: string;
  readonly type: SpaceType;
  readonly role: SpaceRole;
  readonly ownerName: string;
  readonly memberCount: number;
  readonly createdAt: string;
}

export type ActivityType =
  | "item_created"
  | "loan_started"
  | "loan_due"
  | "loan_returned"
  | "warranty_expiring"
  | "maintenance_completed"
  | "transfer_completed";

export type ActivityTone = "neutral" | "positive" | "attention";

export interface Activity {
  readonly id: string;
  readonly spaceId: string;
  readonly type: ActivityType;
  readonly title: string;
  readonly description: string;
  readonly occurredAt: string;
  readonly itemId?: string;
  readonly itemName: string;
  readonly personName?: string;
  readonly tone: ActivityTone;
}

export interface CategorySummary {
  readonly category: ItemCategory;
  readonly itemCount: number;
  readonly totalValueMinor: number;
}

export interface PortfolioSummary {
  readonly spaceId: string;
  readonly currency: string;
  readonly itemCount: number;
  readonly totalValueMinor: number;
  readonly activeWarrantyCount: number;
  readonly activeLoanCount: number;
  readonly dormantValueMinor: number;
  readonly categories: readonly CategorySummary[];
}

export interface ItemFilters {
  readonly query?: string;
  readonly category?: ItemCategory | "all";
  readonly status?: ItemStatus | "all";
}
