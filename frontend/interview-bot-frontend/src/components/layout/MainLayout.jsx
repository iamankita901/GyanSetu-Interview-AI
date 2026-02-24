import Header from "./Header";
import Footer from "./Footer";
import Dashboard from "./Dashboard";

export default function MainLayout({ children, activeSection, onSectionChange }) {

  return (
    <div className="layout-root">

      <Header />

      <div className="layout-body">
        <Dashboard activeSection={activeSection} onSectionChange={onSectionChange} />

        <main className="layout-main">
          {children}
        </main>
      </div>

      <Footer />

    </div>
  );
}
