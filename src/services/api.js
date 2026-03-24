const API_KEY = "mhDH6ISWF9nNIBrWVKqhZaX3p9kebCqUAhxdVwsa";
const BASE_URL = " https://api.watchmode.com/v1";

export const getPopularMovies = async () => {
  const response = await fetch(`${BASE_URL}/list-titles/?apiKey=${API_KEY}`);
  console.log("response",response);
  const data = await response.json();
  console.log("data",data);
  return data.titles.filter((movie) => movie.type === "movie");
};
export const getPopularSeries = async () => {
  const response = await fetch(`${BASE_URL}/list-titles/?apiKey=${API_KEY}`);
  console.log("response",response);
  const data = await response.json();
  console.log("data",data);
  return data.titles.filter((movie) => movie.type === "tv_series");
};
export const searchMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/autocomplete-search/?apiKey=${API_KEY}&search_value=${encodeURIComponent(
      query
    )}`
  );
  const data = await response.json();
  return data.results;
};
