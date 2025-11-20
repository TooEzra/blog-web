import { useEffect, useState } from 'react';
import { getPosts } from '../services/api';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPosts()
      .then(res => {
        setPosts(Array.isArray(res.data) ? res.data : res.data.posts || []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center py-20 text-2xl">Loading posts...</div>;

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8 text-center text-blue-600">Ezra's MERN Blog</h1>
      {posts.length === 0 ? (
        <p className="text-center text-gray-500 text-xl py-20">
          No posts yet. <a href="/create" className="text-blue-600 underline">Create the first one!</a>
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map(post => (
            <div key={post._id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all">
              {post.image && (
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-56 object-cover" 
                />
              )}
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-gray-800">{post.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{post.content}</p>
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <span>By {post.author?.name || 'Anonymous'}</span>
                  <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
