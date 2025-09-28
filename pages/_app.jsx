// Импорт компонента навигации и стилей
import { Nav } from '../components/Nav';
// import '../components/user-card.css';
import '../components/users-table.css';

// Основной компонент приложения (App component)
export default function App({ Component, pageProps }) {
  return <>
    {/* Шапка сайта с навигацией */}
    <header> <Nav /> </header> <hr />

    {/* Основной контент страницы - рендерится текущий компонент страницы */}
    <Component {...pageProps} />  <hr />

    <footer>
      (с)2025
    </footer>
  </>
}