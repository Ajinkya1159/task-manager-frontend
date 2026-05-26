const navItems = [
  { key: "home", label: "Dashboard", action: "goHome" },
  { key: "board", label: "Board", action: "goBoard" },
  { key: "tasks", label: "Tasks", action: "goTasks" }
];

export default function Navbar({ activeRoute, navigation }) {
  return (
    <aside className="sidebar">
      <button className="brand-button" type="button" onClick={navigation.goHome}>
        <span className="brand-mark">TF</span>
        <span>
          <strong>TaskFlow</strong>
          <small>Work board</small>
        </span>
      </button>

      <nav className="nav-list" aria-label="Primary navigation">
        {navItems.map((item) => (
          <button
            key={item.key}
            type="button"
            className={activeRoute === item.key ? "nav-item active" : "nav-item"}
            onClick={navigation[item.action]}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <button className="primary-action" type="button" onClick={navigation.goCreate}>
        New task
      </button>
    </aside>
  );
}
