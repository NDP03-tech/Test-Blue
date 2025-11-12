// src/pages/DetailsPostPage.tsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Typography, Card, CardContent } from "@mui/material";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import type { Post, Comment } from "../types/post";

const DetailsPostPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchData = async (): Promise<void> => {
      try {
        setLoading(true);
        const [postRes, commentRes] = await Promise.all([
          fetch(`https://jsonplaceholder.typicode.com/posts/${id}`),
          fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`),
        ]);

        if (!postRes.ok || !commentRes.ok) {
          throw new Error("Failed to load data");
        }

        const postData: Post = await postRes.json();
        const commentsData: Comment[] = await commentRes.json();

        setPost(postData);
        setComments(commentsData);
      } catch (err: unknown) {
   
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError(String(err) || "Unexpected error");
        }
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchData();
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;
  if (!post) return null;

  return (
    <Container sx={{ mt: 3 }}>
      <Typography variant="h4" gutterBottom>
        {post.title}
      </Typography>
      <Typography variant="body1" paragraph>
        {post.body}
      </Typography>

      <Typography variant="h5" gutterBottom>
        Comments
      </Typography>
      {comments.map((c) => (
        <Card key={c.id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="subtitle2">{c.email}</Typography>
            <Typography variant="body2">{c.body}</Typography>
          </CardContent>
        </Card>
      ))}
    </Container>
  );
};

export default DetailsPostPage;
