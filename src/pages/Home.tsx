import { posts } from "../data/posts";
import PostCard from "../components/PostCard";

export default function Home() {
  return (
    <div>
      <div className="mb-10">
        <p className="text-sm font-medium text-gray-400 uppercase tracking-widest mb-2">Latest Articles</p>
        <h1 className="text-4xl font-bold text-gray-900">Daftar Post</h1>
        <div className="w-12 h-1 bg-gray-900 rounded-full mt-3"></div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {posts.map((post) => (
          <PostCard key={post.id} id={post.id} title={post.title} />
        ))}
      </div>
    </div>
  );
}