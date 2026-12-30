export default function AuthLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-white via-rose-100 to-blue-50">
      <main className="flex flex-1 items-center justify-center p-4">
        {children}
      </main>

      <footer className="flex justify-between p-4 text-xs text-slate-600">
        <span>© {new Date().getFullYear()} CartLoom</span>
        <div className="space-x-3 underline">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms</a>
          <a href="#">Help?</a>
        </div>
      </footer>
    </div>
  );
}
