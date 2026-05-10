import { useParams, Link } from "react-router-dom";
import { posts } from "../data/posts";
import { Button } from "@/components/ui/button";

export default function PostDetail() {
  const { id } = useParams();
  const post = posts.find((p) => p.id === Number(id));

  if (!post) {
    return (
      <div className="text-center py-20">
        <p className="text-red-400 text-xl font-semibold">Post tidak ditemukan</p>
        <Link to="/">
          <Button className="mt-4 bg-violet-600 hover:bg-violet-700 text-white rounded-xl">
            ← Kembali
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Link to="/">
        <Button variant="outline" className="mb-6 rounded-xl border-violet-200 text-violet-600 hover:bg-violet-50">
          ← Kembali
        </Button>
      </Link>

      <div className="bg-white border border-violet-100 rounded-2xl p-8 shadow-sm">
        <p className="text-sm font-medium text-violet-400 uppercase tracking-widest mb-2">Article</p>
        <h1 className="text-3xl font-bold text-gray-900 mb-6">{post.title}</h1>
        <p className="text-gray-600 leading-relaxed">{post.content}</p>
      </div>
    </div>
  );
}