import { Outlet, NavLink } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="app">
      <nav className="nav">
        <NavLink to="/" end>Главная</NavLink>
        <NavLink to="/about">О проекте</NavLink>
        <NavLink to="/posts">Посты</NavLink>
        <NavLink to="/contacts">Контакты</NavLink>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
}