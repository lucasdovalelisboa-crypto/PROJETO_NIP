"use client";

import { getPopularMovies, searchMovies, getPopularMoviesByPage } from "@/services/tmdb";
import { useEffect, useState } from "react";
import { Container, Typography, Box, Button, Modal, Card, CardMedia, CardContent } from "@mui/material";

import { MovieCard } from "@/components/MovieCard";
import { Loading } from "@/components/Loading";
import { SearchBar } from "@/components/SearchBar";
import { Toast } from "@/components/Toast";

type Movie = {
  id: number;
  title: string;
  poster_path: string | null;
  overview?: string;
  release_date?: string;
  vote_average?: number;
};

export function MoviesView() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [toastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [page, setPage] = useState(1);

  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  async function loadMore() {
    try {
      setLoading(true);
      const nextPage = page + 1;
      const newMovies = await getPopularMoviesByPage(nextPage);
      setMovies((prev) => [...prev, ...newMovies]);
      setPage(nextPage);
    } catch {
      setToastMessage("Erro ao carregar mais filmes");
      setToastOpen(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getPopularMovies()
      .then(setMovies)
      .catch(() => setError("Erro ao carregar os filmes"))
      .finally(() => setLoading(false));
  }, []);

  async function handleSearch(query: string) {
    if (!query.trim()) return;

    try {
      setLoading(true);
      setError(null);
      const data = await searchMovies(query);
      setMovies(data);
    } catch {
      setToastMessage("Erro ao buscar filmes");
      setToastOpen(true);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <Loading />;

  if (error) {
    return (
      <Typography color="error" sx={{ mt: 4 }}>
        {error}
      </Typography>
    );
  }

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Filmes
      </Typography>

      <SearchBar onSearch={handleSearch} />

      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
        {movies.map((movie) => (
          <Box
            key={movie.id}
            onClick={() => setSelectedMovie(movie)}
            sx={{ cursor: "pointer" }}
          >
            <MovieCard
              title={movie.title}
              imageUrl={
                movie.poster_path
                  ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
                  : "https://via.placeholder.com/300x450"
              }
            />
          </Box>
        ))}
      </Box>

      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <Button variant="contained" onClick={loadMore}>
          Carregar mais
        </Button>
      </Box>

      {/* Modal */}
      <Modal
        open={!!selectedMovie}
        onClose={() => setSelectedMovie(null)}
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
      >
        <Card
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: { xs: "90%", sm: 400 },
            maxHeight: "90vh",
            overflowY: "auto",
          }}
        >
          {selectedMovie && (
            <>
              <CardMedia
                component="img"
                height="450"
                image={
                  selectedMovie.poster_path
                    ? `https://image.tmdb.org/t/p/w500${selectedMovie.poster_path}`
                    : "https://via.placeholder.com/300x450"
                }
                alt={selectedMovie.title}
              />
              <CardContent>
                <Typography variant="h5" id="modal-title" gutterBottom>
                  {selectedMovie.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" id="modal-description" gutterBottom>
                  {selectedMovie.overview || "Sem descrição disponível."}
                </Typography>
                <Typography variant="body2">
                  <strong>Ano:</strong> {selectedMovie.release_date?.split("-")[0] || "N/A"}
                </Typography>
                <Typography variant="body2">
                  <strong>Nota:</strong> {selectedMovie.vote_average || "N/A"}
                </Typography>
              </CardContent>
            </>
          )}
        </Card>
      </Modal>

      <Toast
        open={toastOpen}
        message={toastMessage}
        onClose={() => setToastOpen(false)}
      />
    </Container>
  );
}
