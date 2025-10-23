import { useState } from "react";
import { Post } from "../types/Post";
import { useNavigate } from "react-router-dom";

interface PostFormProps {
  initialData?: Post;
  onSubmit: (post: Post) => void;
}

const PostForm: React.FC<PostFormProps> = ({ initialData, onSubmit }) => {
  const navigate = useNavigate();
  const [form, setForm] = useState<Post>(
    initialData || {
      id: Date.now(),
      title: "",
      author: "",
      thumbnail: "",
      content: "",
      category: "Công nghệ",
      date: new Date().toLocaleDateString(),
    }
  );

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (form.title.length < 10) return alert("Tiêu đề phải ít nhất 10 ký tự!");
    if (form.author.length < 3) return alert("Tác giả phải ít nhất 3 ký tự!");
    if (form.content.length < 50)
      return alert("Nội dung phải ít nhất 50 ký tự!");

    onSubmit(form);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-xl font-bold mb-4">
        {initialData ? "Chỉnh sửa bài viết" : "Tạo bài viết mới"}
      </h2>

      <div className="flex flex-col gap-3">
        <input
          name="title"
          placeholder="Tiêu đề"
          value={form.title}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          name="author"
          placeholder="Tác giả"
          value={form.author}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          name="thumbnail"
          placeholder="URL ảnh thumbnail"
          value={form.thumbnail}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option>Công nghệ</option>
          <option>Du lịch</option>
          <option>Ẩm thực</option>
          <option>Đời sống</option>
          <option>Khác</option>
        </select>
        <textarea
          name="content"
          rows={10}
          placeholder="Nội dung bài viết..."
          value={form.content}
          onChange={handleChange}
          className="border p-2 rounded"
        />
      </div>

      <div className="flex justify-end gap-3 mt-4">
        <button
          onClick={() => navigate(-1)}
          className="bg-gray-400 text-white px-4 py-2 rounded"
        >
          Hủy
        </button>
        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {initialData ? "Cập nhật" : "Đăng bài"}
        </button>
      </div>
    </div>
  );
};

export default PostForm;
