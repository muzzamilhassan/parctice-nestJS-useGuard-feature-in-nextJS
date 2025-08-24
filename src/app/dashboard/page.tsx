import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const authHeader = headers().get("authorization");
  const cookieToken = cookies().get("token")?.value;

  // Simple guard check (you can reuse TokenGuard here if you want)
  if (authHeader !== "Bearer my-secret-token" && cookieToken !== "my-secret-token") {
    redirect("/login"); // redirect if not authorized
  }

  return <h1>Protected Dashboard Page ✅</h1>;
}
