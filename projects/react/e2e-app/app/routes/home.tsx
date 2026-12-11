import { Link } from 'react-router';

export default function Home() {
  return (
    <main>
      <h1>React component tests</h1>
      <ul>
        <li>
          <Link to="/icon/basic">Icon basic</Link>
        </li>
        <li>
          <Link to="/icon/sizes">Icon sizes</Link>
        </li>
      </ul>
    </main>
  );
}
