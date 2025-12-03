const express = require('express');
const path = require('path');

const {
  findAllPokemons,
  findPokemonById,
  findAllPokemonTypes,
  findAllPokemonsByType
} = require('./data/dataService');

// Creamos la aplicación de Express
const app = express();

// Configuramos el motor de plantillas EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Servimos los archivos estáticos (CSS, imágenes, etc.)
app.use(express.static(path.join(__dirname, 'public')));

// Añadimos los tipos de Pokémon a las variables locales
app.use((req, res, next) => {
  res.locals.tipos = Array.from(findAllPokemonTypes());
  next();
});

// Ruta para la página principal
app.get('/', (req, res) => {
  const pokemons = findAllPokemons();
  res.render('index', { pokemons });
});

// Ruta para la página de tipo de Pokémon
app.get('/tipo/:tipo', (req, res) => {
  const tipoParam = req.params.tipo;          
  const tipoNombre = tipoParam.charAt(0).toUpperCase() + tipoParam.slice(1); 
  const pokemons = findAllPokemonsByType(tipoNombre);
  res.render('tipo', { pokemons, tipo: tipoNombre });
});

// Ruta para la página de información del Pokémon
app.get('/:id', (req, res) => {
  const id = req.params.id;
  const pokemon = findPokemonById(id);

  if (!pokemon) {
    return res.status(404).send('Pokémon no encontrado'); // Si el Pokémon no existe, devolvemos un error 404
  }

  res.render('pokemon', { pokemon }); // Renderizamos la plantilla pokemon con los datos del Pokémon
});

// Iniciamos el servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
