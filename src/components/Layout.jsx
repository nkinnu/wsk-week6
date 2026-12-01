import {Link, Outlet} from 'react-router';
import {useUserContext} from '../hooks/conxtextHooks';
import {useEffect} from 'react';

const Layout = () => {
  const {user, handleAutoLogin} = useUserContext();

  useEffect(() => {
    handleAutoLogin();
  }, []);

  return (
    <>
      <header>
        <h1 className="text-3xl font-bold my-4">My media app</h1>
        <nav>
          <div>Hei {user?.username ?? 'vierailija'}!</div>
          <ul className="overflow-hidden bg-neutral-700 flex justify-end">
            <li>
              <Link
                className="block text-white text-center p-4 no-underline hover:bg-neutral-900"
                to="/"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                className="block text-white text-center p-4 no-underline hover:bg-neutral-900"
                to="/demo"
              >
                Demo
              </Link>
            </li>
            {user ? (
              <>
                <li>
                  <Link
                    className="block text-white text-center p-4 no-underline hover:bg-neutral-900"
                    to="/profile"
                  >
                    Profile
                  </Link>
                </li>
                <li>
                  <Link
                    className="block text-white text-center p-4 no-underline hover:bg-neutral-900"
                    to="/upload"
                  >
                    Upload
                  </Link>
                </li>
              </>
            ) : (
              <li>
                <Link
                  className="block text-white text-center p-4 no-underline hover:bg-neutral-900"
                  to="/login"
                >
                  Login
                </Link>
              </li>
            )}
          </ul>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <p className="my-4">&copy; 2026</p>
      </footer>
    </>
  );
};

export default Layout;
