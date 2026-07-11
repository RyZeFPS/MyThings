/**
 * Supabase access is introduced in Hito 2. Keeping the generated database contract behind this
 * package prevents UI components from importing a database client directly.
 */
export type DatabaseContractStatus = "not-generated" | "generated";

export const databaseContractStatus: DatabaseContractStatus = "not-generated";
