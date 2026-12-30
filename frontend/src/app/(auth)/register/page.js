import RegisterForm from "../../../components/forms/RegisterForm";

export const metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <RegisterForm />
    </main>
  );
}
