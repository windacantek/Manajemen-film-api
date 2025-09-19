// Import library
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3200;

// Middleware
app.use(cors());
app.use(express.json()); // supaya bisa baca JSON dari body request

// ====== BASIS DATA SEMENTARA (in-memory) ======

// Data Movies
let movies = [
  { id: 1, title: 'Parasite', director: 'Bong Joon-ho', year: 2019 },
  { id: 2, title: 'The Dark Knight', director: 'Nolan', year: 2008 },
];
let movieIdSeq = 3;

// Data Directors
let directors = [
  { id: 1, name: 'Bong Joon-ho', birthYear: 1969 },
  { id: 2, name: 'Christopher Nolan', birthYear: 1970 },
];
let directorIdSeq = 3;

// ====== ROUTES ======

// STATUS: cek server
app.get('/status', (req, res) => {
  res.json({
    ok: true,
    service: 'movie-api',
    time: new Date().toISOString(),
  });
});


// ===================== MOVIES CRUD =====================

// READ - semua film
app.get('/movies', (req, res) => {
  res.json(movies);
});

// READ - film by ID
app.get('/movies/:id', (req, res) => {
  const id = Number(req.params.id);
  const movie = movies.find(m => m.id === id);
  if (!movie) return res.status(404).json({ error: 'Movie tidak ditemukan' });
  res.json(movie);
});

// CREATE - tambah film
app.post('/movies', (req, res) => {
  const { title, director, year } = req.body || {};
  if (!title || !director || !year) {
    return res.status(400).json({ error: 'title, director, year wajib diisi' });
  }
  const newMovie = { id: movieIdSeq++, title, director, year };
  movies.push(newMovie);
  res.status(201).json(newMovie);
});

// UPDATE - perbarui film
app.put('/movies/:id', (req, res) => {
  const id = Number(req.params.id);
  const movieIndex = movies.findIndex(m => m.id === id);
  if (movieIndex === -1) {
    return res.status(404).json({ error: 'Movie tidak ditemukan' });
  }
  const { title, director, year } = req.body || {};
  if (!title || !director || !year) {
    return res.status(400).json({ error: 'Semua field wajib diisi saat update' });
  }
  const updatedMovie = { id, title, director, year };
  movies[movieIndex] = updatedMovie;
  res.json(updatedMovie);
});

// DELETE - hapus film
app.delete('/movies/:id', (req, res) => {
  const id = Number(req.params.id);
  const movieIndex = movies.findIndex(m => m.id === id);
  if (movieIndex === -1) {
    return res.status(404).json({ error: 'Movie tidak ditemukan' });
  }
  movies.splice(movieIndex, 1);
  res.status(204).send();
});


// ===================== DIRECTORS CRUD =====================

// READ - semua sutradara
app.get('/directors', (req, res) => {
  res.json(directors);
});

// READ - sutradara by ID
app.get('/directors/:id', (req, res) => {
  const id = Number(req.params.id);
  const director = directors.find(d => d.id === id);
  if (!director) return res.status(404).json({ error: 'Director tidak ditemukan' });
  res.json(director);
});

// CREATE - tambah sutradara
app.post('/directors', (req, res) => {
  const { name, birthYear } = req.body || {};
  if (!name || !birthYear) {
    return res.status(400).json({ error: 'name dan birthYear wajib diisi' });
  }
  const newDirector = { id: directorIdSeq++, name, birthYear };
  directors.push(newDirector);
  res.status(201).json(newDirector);
});

// UPDATE - perbarui sutradara
app.put('/directors/:id', (req, res) => {
  const id = Number(req.params.id);
  const directorIndex = directors.findIndex(d => d.id === id);
  if (directorIndex === -1) {
    return res.status(404).json({ error: 'Director tidak ditemukan' });
  }
  const { name, birthYear } = req.body || {};
  if (!name || !birthYear) {
    return res.status(400).json({ error: 'Semua field wajib diisi saat update' });
  }
  const updatedDirector = { id, name, birthYear };
  directors[directorIndex] = updatedDirector;
  res.json(updatedDirector);
});

// DELETE - hapus sutradara
app.delete('/directors/:id', (req, res) => {
  const id = Number(req.params.id);
  const directorIndex = directors.findIndex(d => d.id === id);
  if (directorIndex === -1) {
    return res.status(404).json({ error: 'Director tidak ditemukan' });
  }
  directors.splice(directorIndex, 1);
  res.status(204).send();
});


// ===================== FALLBACK & ERROR HANDLER =====================

// Fallback untuk route yang tidak ada
app.use((req, res) => {
  res.status(404).json({ error: 'Rute tidak ditemukan' });
});

// Error handler terpusat
app.use((err, req, res, _next) => {
  console.error('[ERROR]', err);
  res.status(500).json({ error: 'Terjadi kesalahan pada server' });
});


// Jalankan server
app.listen(PORT, () => {
  console.log(`✅ Server aktif di http://localhost:${PORT}`);
});
