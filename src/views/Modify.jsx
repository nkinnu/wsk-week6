import useForm from '../hooks/formHooks';
import {useNavigate, useLocation} from 'react-router';
import {useMedia} from '../hooks/apiHooks';

function Modify() {
  const {state} = useLocation();
  const item = state?.item;
  const {modifyMedia} = useMedia(false);
  const navigate = useNavigate();

  const initValues = {
    title: item?.title ?? '',
    description: item?.description ?? '',
  };

  async function doModify(formData) {
    try {
      const token = localStorage.getItem('token');
      await modifyMedia(item.media_id, formData, token);
      navigate('/');
    } catch (error) {
      console.log(error.message);
    }
  }

  const {handleSubmit, handleInputChange, inputs} = useForm(
    doModify,
    initValues,
  );

  if (!item) {
    return <p>No media selected.</p>;
  }

  return (
    <>
      <h2 className="text-2xl font-bold my-4">Modify</h2>

      <form onSubmit={handleSubmit} className="max-w-md space-y-4">
        <div>
          <label htmlFor="title">Title</label>
          <input
            className="block w-full bg-neutral-700 rounded p-2"
            name="title"
            type="text"
            id="title"
            onChange={handleInputChange}
            value={inputs.title}
          />
        </div>
        <div>
          <label htmlFor="description">Description</label>
          <textarea
            className="block w-full bg-neutral-700 rounded p-2"
            name="description"
            rows={5}
            id="description"
            onChange={handleInputChange}
            value={inputs.description}
          />
        </div>
        <button
          className="bg-neutral-700 hover:bg-neutral-900 p-2 rounded cursor-pointer disabled:opacity-50"
          type="submit"
          disabled={inputs.title.length <= 3}
        >
          Modify
        </button>
      </form>
    </>
  );
}

export default Modify;
