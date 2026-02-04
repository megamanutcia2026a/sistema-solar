const express = require('express');
const app = express();
const path = require('path');

//Carga las rutas.
app.use(express.static(path.join(__dirname, 'views/pages')));

app.set("view engine", "ejs");


//PAGINA PLANETAS.
app.get('/', (req, res) => {
	res.render('pages/planetas');
	console.log("Pagina planetas cargada");
});

//PLANETA MERCURIO
app.get('/mercurio', (req, res) => {
	res.render('pages/mercurio');
	console.log("Pagina mercurio cargada");
});

//PLANETA JUPITER
app.get('/jupiter', (req, res) => {
	res.render('pages/jupiter');
	console.log("Pagina jupiter cargada");
});

//PLANETA MARTE
app.get('/marte', (req, res) => {
	res.render('pages/marte');
	console.log("Pagina marte cargada");
});

//PLANETA NEPTUNO
app.get('/neptuno', (req, res) => {
	res.render('pages/neptuno');
	console.log("Pagina neptuno cargada");
});

//PLANETA SATURNO
app.get('/saturno', (req, res) => {
	res.render('pages/saturno');
	console.log("Pagina saturno cargada");
});

//PLANETA TIERRA
app.get('/tierra', (req, res) => {
	res.render('pages/tierra');
	console.log("Pagina tierra cargada");
});

//PLANETA URANO
app.get('/urano', (req, res) => {
	res.render('pages/urano');
	console.log("Pagina urano cargada");
});

//PLANETA VENUS
app.get('/venus', (req, res) => {
	res.render('pages/venus');
	console.log("Pagina venus cargada");
});



//Iniciar el servidor.

const server = app.listen(4000, function(){
	console.log("Escuchando en el puerto 4000...");

	console.log("Hola mundo");
});	