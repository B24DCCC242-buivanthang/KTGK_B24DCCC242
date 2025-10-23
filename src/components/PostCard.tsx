import { Post } from "../types/Post";
import { useNavigate } from "react-router-dom";

interface PostCardProps {
  post: Post;
  onDelete: (id: number) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onDelete }) => {
  const navigate = useNavigate();

  const handleDelete = () => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      onDelete(post.id);
    }
  };

  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
      <img
        src={post.thumbnail}
        alt={post.title}
        className="w-full h-40 object-cover rounded-md mb-3"
      />
      <h3 className="text-lg font-semibold">{post.title}</h3>
      <p className="text-sm text-gray-500">
        {post.author} - {post.date}
      </p>
      <p className="text-gray-700 my-2">{post.content.slice(0, 100)}...</p>
      <div className="flex justify-between mt-3">
        <button
          onClick={() => navigate(`/posts/${post.id}`)}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Đọc thêm
        </button>
        <button
          onClick={handleDelete}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Xóa
        </button>
      </div>
    </div>
  );
};

export default PostCard;
