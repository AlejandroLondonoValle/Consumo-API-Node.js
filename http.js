const http = require('http'); // Para solicitudes Http
const https = require('https'); // Para solicitudes Https
const PORT = 3000;
const fs = require('fs');

const server = http.createServer((req, res) => {
    // Condicional para responder a la ruta raíz

    // ----------------------------------------------
    // Primer Proceso
    // ----------------------------------------------
    if (req.url === '/') {
        // res.write("Bienvenido a tu servidor HTTP\n")
        res.writeHead(200, { "content-type": "text/plain" });
        fs.readFile('./data/archivo.txt', 'utf-8', (err, data) => {
            if (err) {
                res.write("Error al leer el archivo")
                console.log(err)
            } else {
                res.write("Contenido del archivo: \n" + data + "\n")
            }


    // ----------------------------------------------
    // Segundo Proceso
    // ----------------------------------------------
            https.get('https://jsonplaceholder.typicode.com/todos/7', (resp) => {
                let jsonData = '';
                resp.on("data", (chunk) => {
                    jsonData += chunk;
                })

                resp.on("end", () => {
                    try {
                        res.write("Respuesta de la API: \n" + JSON.stringify(JSON.parse(jsonData), null, 2) + "\n")                        
                    } catch (e) {
                        res.write("Error al procesar la respuesta de la API: \n" + e.message + "\n")                        
                    }
                    res.end()
                })
            })
        });



    } else {
        // Ruta no encontrada
        res.writeHead(404, { "content-type": "text/plain" });
        res.end(" Error 404 - Pagina no existe");
    }


    // if (req.url === '/otros'){
    //     res.write("Pagina de otros\n")
    //     for (let i = 0; i < 10000; i++) {
    //         console.log(Math.random()* i)
    //     }
    //     res.end();
    // }

})

server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}\n`);
});
