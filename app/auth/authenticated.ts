import { cookies } from "next/headers";
import { AUTHENTICATION_COOKIE } from "./auth-cookie";

export default function authenticated() {
  const cookieStore = cookies();
  return !!cookieStore.get(AUTHENTICATION_COOKIE)?.value;
}
