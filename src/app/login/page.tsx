"use client";

export default function LoginPage() {
  const login = () => {
    document.cookie = "token=my-secret-token; path=/"; // set cookie
    window.location.href = "/dashboard";
  };

  return (
    <div>
      <h1>Login</h1>
      <button onClick={login}>Login with Token</button>
    </div>
  );
}
