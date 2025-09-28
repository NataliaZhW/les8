// Импорт компонента Link из Next.js для клиентской навигации
import Link from 'next/link';

// Массив объектов с данными для навигационных ссылок
const links = [
  { href: '/', title: 'Home' },               // Главная страница
  // { href: '/jsph1', title: 'Users by click' }, // Страница загрузки по клику
  // { href: '/jsph2', title: 'Users on mount' }, // Страница загрузки при монтировании
  { href: '/jsph3', title: 'Users Table' }, // Страница таблицы
  // { href: '/he', title: 'example' }, // Страница 
];

// Компонент навигации
export function Nav() {
  return <nav>
    {/* Неупорядоченный список для меню навигации */}
    <ul>
      {/* Преобразование массива ссылок в элементы списка */}
      {links.map(({ href, title }) => <li key={href}>
        {/* Компонент Link для клиентской навигации без перезагрузки страницы */}
        <Link href={href}>{title} {/* Текст ссылки */}
        </Link>
      </li>)}
    </ul>
  </nav>
}