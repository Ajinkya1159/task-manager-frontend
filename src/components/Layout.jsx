import Navbar from "./Navbar.jsx";

export default function Layout({ activeRoute, navigation, children }) {
  return (
    <div className="app-shell">
      <Navbar activeRoute={activeRoute} navigation={navigation} />
      <main className="main-area">{children}</main>
    </div>
  );
}
