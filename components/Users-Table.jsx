import { useEffect, useState } from 'react';
import { ShowError } from './ShowError';

// Компонент для отображения подробной информации о пользователе
function UserDetails({ user }) {
  if (!user) return null;

  return (
    <div className="user-details">
      <h2>Подробная информация о пользователе</h2>
      <div className="user-info">
        <p><strong>Имя:</strong> {user.name}</p>
        <p><strong>Логин:</strong> {user.username}</p>
        <p><strong>Email:</strong> <a href={`mailto:${user.email}`}>{user.email}</a></p>
        <p><strong>Телефон:</strong> <a href={`tel:${user.phone}`}>{user.phone}</a></p>
        <p><strong>Вебсайт:</strong> 
          <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer">
            {user.website}
          </a>
        </p>
        
        <h3>Адрес:</h3>
        <p><strong>Улица:</strong> {user.address.street}</p>
        <p><strong>Квартира:</strong> {user.address.suite}</p>
        <p><strong>Город:</strong> {user.address.city}</p>
        <p><strong>Индекс:</strong> {user.address.zipcode}</p>
        <p><strong>Геолокация:</strong> {user.address.geo.lat}, {user.address.geo.lng}</p>
        
        <h3>Компания:</h3>
        <p><strong>Название:</strong> {user.company.name}</p>
        <p><strong>Слоган:</strong> {user.company.catchPhrase}</p>
        <p><strong>Бизнес:</strong> {user.company.bs}</p>
      </div>
    </div>
  );
}

// Компонент для отображения постов пользователя
function UserPosts({ posts, loading, error }) {
  if (loading) return <div className="loading">Загрузка постов...</div>;
  if (error) return <ShowError error={error} />;
  if (!posts || posts.length === 0) return null;

  return (
    <div className="user-posts">
      <h2>Посты пользователя</h2>
      <div className="posts-list">
        {posts.map(post => (
          <div key={post.id} className="post-item">
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// Основной компонент страницы с таблицей пользователей
export default function UsersTablePage() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Новые состояния для выбранного пользователя и его постов
  const [selectedUser, setSelectedUser] = useState(null);
  const [userDetails, setUserDetails] = useState(null);
  const [userPosts, setUserPosts] = useState([]);
  const [userDetailsLoading, setUserDetailsLoading] = useState(false);
  const [userPostsLoading, setUserPostsLoading] = useState(false);
  const [userDetailsError, setUserDetailsError] = useState(null);
  const [userPostsError, setUserPostsError] = useState(null);

  // Эффект для загрузки списка пользователей
  useEffect(() => {
    async function fetchUsers() {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        if (!response.ok) { 
          throw new Error(`HTTP error! status: ${response.status}`); 
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err);
      } finally { 
        setLoading(false); 
      }
    }

    fetchUsers();
  }, []);

  // Функция для выбора пользователя
  const handleUserSelect = async (userId) => {
    // Сбрасываем посты при выборе нового пользователя
    setUserPosts([]);
    setUserPostsError(null);
    setSelectedUser(userId);
    
    try {
      setUserDetailsLoading(true);
      setUserDetailsError(null);
      const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);

      if (!response.ok) { 
        throw new Error(`HTTP error! status: ${response.status}`); 
      }

      const data = await response.json();
      setUserDetails(data);
    } catch (err) {
      setUserDetailsError(err);
      setUserDetails(null);
    } finally { 
      setUserDetailsLoading(false); 
    }
  };

  // Функция для загрузки постов пользователя
  const handleShowPosts = async () => {
    if (!selectedUser) return;
    
    try {
      setUserPostsLoading(true);
      setUserPostsError(null);
      const response = await fetch(`https://jsonplaceholder.typicode.com/users/${selectedUser}/posts`);

      if (!response.ok) { 
        throw new Error(`HTTP error! status: ${response.status}`); 
      }

      const data = await response.json();
      setUserPosts(data);
    } catch (err) {
      setUserPostsError(err);
      setUserPosts([]);
    } finally { 
      setUserPostsLoading(false); 
    }
  };

  if (loading) { 
    return <div className="loading">Загрузка пользователей...</div>; 
  }
  
  if (error) { 
    return <ShowError error={error} />; 
  }

  return (
    <div className="users-page">
      <div className="users-table-container">
        <h1>Таблица пользователей</h1>
        <table className="users-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>City</th>
              <th>Phone</th>
              <th>Website</th>
              <th>Company</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map(user => (
              <tr 
                key={user.id} 
                className={selectedUser === user.id ? 'selected' : ''}
              >
                <td>{user.name}</td>
                <td><a href={`mailto:${user.email}`}>{user.email}</a></td>
                <td>{user.address.city}</td>
                <td><a href={`tel:${user.phone}`}>{user.phone}</a></td>
                <td>
                  <a
                    href={`http://${user.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {user.website}
                  </a>
                </td>
                <td>{user.company.name}</td>
                <td>
                  <button 
                    onClick={() => handleUserSelect(user.id)}
                    className="select-user-btn"
                  >
                    Выбрать
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Блок A: Подробная информация о пользователе */}
      <section className="user-details-section">
        {userDetailsLoading && <div className="loading">Загрузка информации о пользователе...</div>}
        {userDetailsError && <ShowError error={userDetailsError} />}
        
        {userDetails && (
          <>
            <UserDetails user={userDetails} />
            <button 
              onClick={handleShowPosts}
              className="show-posts-btn"
              disabled={userPostsLoading}
            >
              {userPostsLoading ? 'Загрузка...' : 'Отобразить посты пользователя'}
            </button>
          </>
        )}
        
        {!userDetails && !userDetailsLoading && !userDetailsError && (
          <div className="no-user-selected">
            Выберите пользователя для просмотра подробной информации
          </div>
        )}
      </section>

      {/* Блок B: Посты пользователя */}
      <section className="user-posts-section">
        <UserPosts 
          posts={userPosts} 
          loading={userPostsLoading} 
          error={userPostsError} 
        />
      </section>
    </div>
  );
}