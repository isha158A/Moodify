import axios from "axios";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = process.env.TMDB_API_KEY;

export const fetchTMDB = async (endpoint) => {
  const url = `${BASE_URL}${endpoint}&api_key=${API_KEY}`;
  const res = await axios.get(url);
  return res.data;
};