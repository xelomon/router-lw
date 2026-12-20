import { Routes, Route, Link, useParams } from 'react-router-dom';
import Layout from './components/Layout';


const POSTS = {
  1: { title: 'Введение в React', content: 'React — библиотека для UI.' },
  2: { title: 'React Router', content: 'Router позволяет менять URL.' },
  3: { title: 'useEffect', content: 'useEffect нужен для побочных эффектов.' },
};

function Home() {
  return (
    <div>
      <h2>Главная страница</h2>
    </div>
  );
}

function About() {
  return (
    <div>
      <h2>О проекте</h2>
    </div>
  );
}

function Posts() {
  return (
    <div>
      <h2>Список постов</h2>
      <ul>
        {Object.entries(POSTS).map(([id, p]) => (
          <li key={id}>
            <Link to={`/posts/${id}`}>{p.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PostDetail() {
  const { id } = useParams();
  const post = POSTS[id];
  if (!post) return <h2>Пост не найден</h2>;

  return (
    <div>
      <h2>{post.title}</h2>
      <p>{post.content}</p>
      <Link to="/posts">← Назад</Link>
    </div>
  );
}

function Contacts() {
  return (
    <div>
      <h2>Контакты</h2>
    </div>
  );
}

function NotFound() {
  return (
    <div class="error-page">
        <div>
          <h2 class="status">404</h2>
          <h2>cтраница не найдена</h2>
        </div>
        <Link to="/">На главную</Link>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="posts" element={<Posts />} />
        <Route path="posts/:id" element={<PostDetail />} />
        <Route path="contacts" element={<Contacts />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>

  );
}