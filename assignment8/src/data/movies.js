const movies = Array.from({ length: 16 }, (_, i) => ({
  id: i + 1,
  title: `Movie ${i + 1}`,
  image: "https://placehold.co/150?text=Demo+Movie+Image&font=roboto"
}));

export default movies;
