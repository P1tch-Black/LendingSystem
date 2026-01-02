
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export default function Home() {
  // Check for authentication (e.g., presence of a session or user cookie)
  const cookieStore = cookies();
  const user = cookieStore.get("currentUser");
  if (user) {
    redirect("/dashboard");
  } else {
    redirect("/login");
  }
}