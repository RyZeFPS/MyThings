import { Redirect } from "expo-router";

import { useAuthSession } from "../src/state/auth-session";

export default function IndexRoute() {
  const { configured, session } = useAuthSession();
  return <Redirect href={configured && session === null ? "/auth" : "/home"} />;
}
