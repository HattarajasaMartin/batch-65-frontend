import { Link } from "react-router-dom";

type Props = {
  id: number;
  title: string;
};

export default function PostCard({ id, title }: Props) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition">
      <h2 className="text-lg font-bold mb-3">{title}</h2>

      <Link
        to={`/post/${id}`}
        className="text-blue-500 hover:underline"
      >
        Baca Detail →
      </Link>
    </div>
  );
}