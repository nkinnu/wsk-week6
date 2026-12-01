import {Link, useNavigate} from 'react-router';
import {useMedia} from '../hooks/apiHooks';
import {useUserContext} from '../hooks/conxtextHooks';

const MediaRow = ({item, setItem}) => {
  const {user} = useUserContext();

  const {deleteMedia} = useMedia(false);
  const navigate = useNavigate();

  const isOwner = Number(user?.user_id) === Number(item.user_id);
  const isAdmin = user?.level_name === 'admin';
  const canManage = user && (isOwner || isAdmin);

  async function handleDelete(event) {
    event.stopPropagation();

    if (!confirm('Delete this media item?')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      await deleteMedia(item.media_id, token);
      navigate(0);
    } catch (error) {
      console.log(error.message);
    }
  }

  return (
    <tr onClick={() => setItem(item)}>
      <td>
        <img src={item.thumbnail} alt={item.title} />
      </td>
      <td>{item.title}</td>
      <td>{item.description}</td>
      <td>{item.username}</td>
      <td>{new Date(item.created_at).toLocaleString('fi-FI')}</td>
      <td>{item.filesize}</td>
      <td>{item.media_type}</td>
      <td>
        <div className="flex gap-2">
          <Link
            className="bg-neutral-700 hover:bg-neutral-900 p-2 rounded cursor-pointer"
            to="/single"
            state={item}
          >
            Display
          </Link>

          {canManage && (
            <>
              <Link
                className="bg-neutral-700 hover:bg-neutral-900 p-2 rounded cursor-pointer"
                to="/modify"
                state={{item}}
                onClick={(event) => event.stopPropagation()}
              >
                Modify
              </Link>
              <button
                className="bg-neutral-700 hover:bg-neutral-900 p-2 rounded cursor-pointer"
                onClick={handleDelete}
              >
                Delete
              </button>
            </>
          )}
        </div>
      </td>
    </tr>
  );
};

export default MediaRow;
