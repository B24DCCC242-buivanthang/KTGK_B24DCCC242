import { useState, useEffect } from "react";
import { Routes, Route, useParams } from "react-router-dom";
import Navbar from "./components/Navbar";
import PostList from "./components/PostList";
import PostDetail from "./components/PostDetail";
import PostForm from "./components/PostForm";
import { Post } from "./types/Post";

const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>(() => {
    const stored = localStorage.getItem("posts");
    if (stored) return JSON.parse(stored);
    return [
      {
        id: 1,
        title: "Công nghệ AI đang thay đổi thế giới",
        author: "Doãn Hoàng Hiệp",
        thumbnail:
          "https://images.unsplash.com/photo-1581090700227-1e37b190418e",
        content:
          "Trí tuệ nhân tạo (AI) đã và đang làm thay đổi mạnh mẽ trong mọi lĩnh vực...",
        category: "Công nghệ",
        date: "22/10/2025",
      },
      {
        id: 2,
        title: "Du lịch Đà Lạt mùa thu – trải nghiệm đáng nhớ",
        author: "Trần Quang Huy",
        thumbnail:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        content:
          "Đà Lạt luôn là điểm đến lý tưởng cho những ai yêu thiên nhiên, hoa lá...",
        category: "Du lịch",
        date: "21/10/2025",
      },
      {
        id: 3,
        title: "5 món ăn Việt khiến du khách nước ngoài mê mẩn",
        author: "Nguyễn Việt Hoàng",
        thumbnail:
          "https://images.unsplash.com/photo-1604908177228-6f64c7edb0c1",
        content:
          "Ẩm thực Việt Nam phong phú và đa dạng, mang đậm hương vị đặc trưng...",
        category: "Ẩm thực",
        date: "20/10/2025",
      },
    ];
  });

  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);

  const addPost = (post: Post) => {
    setPosts([post, ...posts]);
    alert("Đăng bài thành công!");
  };

  const updatePost = (updated: Post) => {
    setPosts(posts.map((p) => (p.id === updated.id ? updated : p)));
    alert("Cập nhật thành công!");
  };

  const deletePost = (id: number) => {
    setPosts(posts.filter((p) => p.id !== id));
  };

  return (
    <>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={<PostList posts={posts} onDelete={deletePost} />}
        />
        <Route path="/create" element={<PostForm onSubmit={addPost} />} />
        <Route
          path="/posts/:id"
          element={<PostDetailWrapper posts={posts} onDelete={deletePost} />}
        />
        <Route
          path="/posts/edit/:id"
          element={<PostEditWrapper posts={posts} onUpdate={updatePost} />}
        />
      </Routes>
    </>
  );
};

const PostDetailWrapper: React.FC<{
  posts: Post[];
  onDelete: (id: number) => void;
}> = ({ posts, onDelete }) => {
  const { id } = useParams();
  const post = posts.find((p) => p.id === Number(id));
  return post ? (
    <PostDetail post={post} onDelete={onDelete} />
  ) : (
    <p>Không tìm thấy bài viết</p>
  );
};

const PostEditWrapper: React.FC<{
  posts: Post[];
  onUpdate: (post: Post) => void;
}> = ({ posts, onUpdate }) => {
  const { id } = useParams();
  const post = posts.find((p) => p.id === Number(id));
  return post ? (
    <PostForm initialData={post} onSubmit={onUpdate} />
  ) : (
    <p>Không tìm thấy bài viết</p>
  );
};

export default App;
