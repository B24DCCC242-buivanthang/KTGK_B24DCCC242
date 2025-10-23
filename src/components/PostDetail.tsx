import { Post } from "../types/Post";
import { useNavigate } from "react-router-dom";

interface PostDetailProps {
  post: Post;
  onDelete: (id: number) => void;
}

const PostDetail: React.FC<PostDetailProps> = ({ post, onDelete }) => {
  const navigate = useNavigate();

  const handleDelete = () => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      onDelete(post.id);
      navigate("/");
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <img
        src={post.thumbnail}
        alt={post.title}
        className="w-full h-60 object-cover rounded mb-4"
      />
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
      <p className="text-gray-600 mb-4">
        {post.author} - {post.date} | {post.category}
      </p>
      <p className="text-lg whitespace-pre-wrap">{post.content}</p>

      <div className="flex justify-end gap-3 mt-6">
        <button
          onClick={() => navigate(-1)}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          Quay lại
        </button>
        <button
          onClick={() => navigate(`/posts/edit/${post.id}`)}
          className="bg-yellow-500 text-white px-4 py-2 rounded"
        >
          Chỉnh sửa
        </button>
        <button
          onClick={handleDelete}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Xóa bài
        </button>
      </div>
    </div>
  );
};

export default PostDetail;
