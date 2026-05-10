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
    <Card className="hover:shadow-xl transition">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>

      <CardContent>
        <Link to={`/post/${id}`}>
          <Button>Read More</Button>
        </Link>
      </CardContent>
    </Card>
  );
}