import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Props = {
  id: number;
  title: string;
};

export default function PostCard({ id, title }: Props) {
  return (
    <Card className="hover:shadow-xl transition-all duration-300 border border-violet-100 rounded-2xl bg-white hover:-translate-y-1">
      <CardHeader className="pb-2">
        <div className="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center mb-2">
          <span className="text-violet-600 text-sm">📝</span>
        </div>
        <CardTitle className="text-lg font-semibold text-gray-800">{title}</CardTitle>
      </CardHeader>

      <CardContent>
        <Link to={`/post/${id}`}>
          <Button className="text-sm rounded-xl bg-violet-600 hover:bg-violet-700 text-white transition-all">
            Read More →
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}