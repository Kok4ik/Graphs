// app/components/Navigation.js
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Главная', icon: '🏠' },
    { href: '/about', label: 'О проекте', icon: 'ℹ️' },
    { href: '/theory', label: 'Теория графов', icon: '📚' },
    { href: '/create-graph', label: 'Конструктор', icon: '🛠️' },
  ];

  return (
    <nav className="nav">
      <div className="nav-container">
        <Link href="/" className="logo">
          🌳 GraphVista
        </Link>
        
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link 
                href={item.href}
                className={`nav-link ${pathname === item.href ? 'active' : ''}`}
              >
                {item.icon} {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}