import AdminLoader from "./components/AdminLoader";

export const metadata = {
  title: "Admin - John Fowler Restoration",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminLoader />;
}
