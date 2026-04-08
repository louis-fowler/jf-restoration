import Header from "../components/Header";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="main">{children}</main>
      <footer className="site-footer">
        <div className="container">
          © {new Date().getFullYear()} John Fowler Restoration · Auckland, New
          Zealand
        </div>
      </footer>
    </>
  );
}
