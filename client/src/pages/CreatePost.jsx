import { useState } from 'react';
import { createPost } from '../services/api';
import { useNavigate } from 'react-router-dom';

const CreatePost = () => {
  const [formData, setFormData] = useState({ title: '', content: '', image: '' });
  const navigate = useNavigate();

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData({ ...formData, image: reader.result });
    };
    if (file) reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createPost(formData);
      navigate('/');
    } catch (err) {
      alert('Post creation failed');
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Create New Post</h1>
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow">
        <input
          type="text"
          placeholder="Title"
          className="w-full p-4 border rounded mb-6 text-xl"
          value={formData.title}
          onChange={(e) => setFormData({...formData, title: e.target.value})}
          required
        />
        <textarea
          placeholder="Content"
          rows="10"
          className="w-full p-4 border rounded mb-6"
          value={formData.content}
          onChange={(e) => setFormData({...formData, content: e.target.value})}
          required
        />
        <input type="file" accept="image/*" onChange={handleImageUpload} className="mb-6" />
        {formData.image && <img src={formData.image} alt="Preview" className="w-full h-64 object-cover rounded mb-6" />}
        <button type="submit" className="bg-blue-600 text-white px-8 py-4 rounded hover:bg-blue-700 text-xl">
          Publish Post
        </button>
      </form>
    </div>
  );
};

export default CreatePost;
