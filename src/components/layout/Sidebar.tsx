import { NavLink } from "react-router-dom";
import clsx from "clsx";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/about", label: "Sobre" },
  { to: "/projects", label: "Projetos" },
  { to: "/process", label: "Processo" },
  { to: "/contact", label: "Contato" },
];

export const Sidebar = () => {
  return (
    <aside className="w-64 border-r border-slate-200 dark:border-slate-800 p-6 hidden md:block">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold font-display cursor-default">Brenno Henrique Do Nascimento</h1>
        <p className="text-sm text-slate-500  dark:text-slate-400 font-sans cursor-default">
          Front-End Developer
        </p>
      </div>

      <nav className="space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              clsx(
                "block px-3 py-2 rounded-md text-sm font-medium",
                isActive
                  ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              )
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};
