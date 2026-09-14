import { Link, Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <header className="flex items-center justify-between px-12 py-5">
        <div className="text-xl font-bold">
          My TODO App
        </div>

        <nav className="flex gap-6">
          <Link to="/home">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/todo">Todo</Link>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="border-t border-gray-300 p-5 text-center">
        <p>Footer</p>
      </footer>
    </>
  );
}

export default Layout;