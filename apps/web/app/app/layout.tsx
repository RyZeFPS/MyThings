import { PersonalHeader } from "@/components/personal-header";
import { getCurrentAccountContext } from "@/lib/supabase/account";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { redirect } from "next/navigation";

export default async function PersonalLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const account = await getCurrentAccountContext();
  if (isSupabaseConfigured() && account === null) redirect("/login");

  return (
    <div className="min-h-screen">
      <PersonalHeader account={account} />
      {children}
      <footer className="mx-auto max-w-[1320px] border-t border-line px-4 py-8 text-xs leading-5 text-muted sm:px-6 lg:px-10">
        MyThings es un nombre provisional. Este prototipo utiliza únicamente datos locales
        de demostración.
      </footer>
    </div>
  );
}
