import DashboardLayout from "../../components/layouts/DashboardLayout";
import { AuthProvider } from "../../context/AuthContext";

export default function Layout({ children }) {
  return (
    <AuthProvider>
      <DashboardLayout>{children}</DashboardLayout>
    </AuthProvider>
  );
}
