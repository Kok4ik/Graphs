
import './globals.css';
import Navigation from './components/Navigation';

export const metadata = {
  title: 'GraphVista - Визуализация графов',
  description: 'Инструмент для создания и анализа графов',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      
      <body>
        <Navigation />
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}