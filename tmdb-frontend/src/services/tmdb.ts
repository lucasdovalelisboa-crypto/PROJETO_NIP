type TMDBMovie = {
  id: number;
  title: string;
  poster_path: string | null;
};

const BASE_URL = "https://api.themoviedb.org/3";

export async function getPopularMovies(): Promise<TMDBMovie[]> {
  const token = process.env.NEXT_PUBLIC_TMDB_TOKEN!;

  const response = await fetch(
    `${BASE_URL}/movie/popular?language=pt-BR`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok || !Array.isArray(data.results)) {
    throw new Error("Formato inválido da API");
  }

  return data.results;
}

export async function getPopularMoviesByPage(page: number) {
  const token = process.env.NEXT_PUBLIC_TMDB_TOKEN!;

  const response = await fetch(
    `https://api.themoviedb.org/3/movie/popular?language=pt-BR&page=${page}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Erro ao carregar mais filmes");
  }

  const data = await response.json();
  return data.results;
}


export async function searchMovies(
  query: string
): Promise<TMDBMovie[]> {
  const token = process.env.NEXT_PUBLIC_TMDB_TOKEN!;

  const response = await fetch(
    `${BASE_URL}/search/movie?query=${encodeURIComponent(
      query
    )}&language=pt-BR`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok || !Array.isArray(data.results)) {
    throw new Error("Erro ao buscar filmes");
  }

  return data.results;
}
