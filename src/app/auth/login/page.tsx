import { SignIn } from "@clerk/nextjs";

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-160px)]">
      <SignIn routing="path" path="/auth/login" />
    </div>
  );
}
