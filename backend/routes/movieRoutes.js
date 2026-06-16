import express from "express";
import {
  getPopularMovies,
  getMovieDetails
} from "../controllers/movieController.js";

const router = express.Router();

router.get("/popular", getPopularMovies);
router.get("/details/:id", getMovieDetails);
export default router;
