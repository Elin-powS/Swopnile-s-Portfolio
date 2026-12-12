export const metadata = {
  title: "Admin · Portfolio",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return <div className="min-h-screen bg-gray-100 font-sans text-gray-900 leading-normal">{children}</div>;
}
