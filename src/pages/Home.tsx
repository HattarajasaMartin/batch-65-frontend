import { posts } from "../data/posts";
import PostCard from "../components/PostCard";

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Daftar Post</h1>

      <div className="grid md:grid-cols-3 gap-5">
        {posts.map((post) => (
          <PostCard key={post.id} id={post.id} title={post.title} />
        ))}
      </div>
    </div>
  );
}