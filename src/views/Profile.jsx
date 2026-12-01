import {useUserContext} from '../hooks/conxtextHooks';

const Profile = () => {
  const {user, handleLogout} = useUserContext();

  return (
    <>
      <h2 className="text-2xl font-bold my-4">{user.username}</h2>
      <div className="bg-neutral-700 rounded-lg p-4 max-w-md">
        <ul className="space-y-2">
          <li>Registered: {user.created_at}</li>
          <li>Email: {user.email}</li>
          <li>User level: {user.level_name}</li>
        </ul>

        <button
          className="bg-neutral-900 hover:bg-neutral-800 rounded-lg px-4 py-2 mt-4 cursor-pointer"
          onClick={() => {
            handleLogout();
          }}
        >
          Logout
        </button>
      </div>
    </>
  );
};

export default Profile;
