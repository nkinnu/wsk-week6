import {useEffect, useState} from 'react';
import {useLike} from '../hooks/apiHooks';
import {useUserContext} from '../hooks/conxtextHooks';

function Likes({media_id}) {
  const {user} = useUserContext();
  const [likeCount, setLikeCount] = useState(0);
  const [userLike, setUserLike] = useState(null);

  const {postLike, deleteLike, getLikeCountByMediaId, getLikeByUser} =
    useLike();

  const token = localStorage.getItem('token');

  // Get the total number of likes
  useEffect(() => {
    async function getLikes() {
      try {
        const response = await getLikeCountByMediaId(media_id);
        setLikeCount(response.count);
      } catch (error) {
        console.log(error.message);
      }
    }

    getLikes();
  }, [media_id, userLike]);

  // Get the current users like
  useEffect(() => {
    async function getUserLike() {
      try {
        if (!token) {
          setUserLike(null);
          return;
        }

        const response = await getLikeByUser(media_id, token);
        setUserLike(response);
      } catch (error) {
        console.log(error.message);
      }
    }

    getUserLike();
  }, [media_id, token]);

  // Add or remove a like
  async function handleLike() {
    try {
      if (userLike) {
        await deleteLike(userLike.like_id, token);
        setUserLike(null);
      } else {
        await postLike(media_id, token);
        const response = await getLikeByUser(media_id, token);
        setUserLike(response);
      }
    } catch (error) {
      console.log(error.message);
    }
  }

  return (
    <button
      className="bg-neutral-700 hover:bg-neutral-900 p-2 rounded cursor-pointer my-4 disabled:opacity-50"
      onClick={handleLike}
      disabled={!user}
    >
      {userLike ? 'Unlike' : 'Like'} ({likeCount})
    </button>
  );
}

export default Likes;
