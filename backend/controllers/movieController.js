import { fetchTMDB } from "../services/tmdbServices.js";

export const getPopularMovies = async (req, res) => {
  try {
    const data = await fetchTMDB("/movie/popular?language=en-US&page=1");
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Error fetching movies" });
  }
};

export const getMovieDetails = async (req, res) => {
  try {
    const id = req.params.id;

    const data = await fetchTMDB(
      `/movie/${id}?append_to_response=videos,credits`
    );

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Error fetching movie details" });
  }
};