import { useEffect, useState } from "react";
import { Container, Typography, Card, CardContent } from "@mui/material";
import { Link } from "react-router-dom";
import Pagination from "../components/Pagination";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import type { Post } from "../types/post"; 

const ListPage: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [page, setPage] = useState<number>(1);

  useEffect(() => {
    const fetchData = async (): Promise<void> => {
      try {
        setLoading(true);
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=10`
        );

        if (!res.ok) {
          throw new Error("Cannot fetch posts");
        }

        const data: Post[] = await res.json();
        setPosts(data);
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError(String(err));
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [page]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <Container sx={{ mt: 3 }}>
      <Typography variant="h4" gutterBottom>
        Posts
      </Typography>

      {posts.map((post) => (
        <Card key={post.id} sx={{ mb: 2 }}>
          <CardContent>
            <Link
              to={`/detail-post/${post.id}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <Typography variant="h6" color="primary">
                {post.title}
              </Typography>
            </Link>
          </CardContent>
        </Card>
      ))}

      <Pagination page={page} onChange={(p) => setPage(p)} />
    </Container>
  );
};

export default ListPage;
