const express = require('express');
const socket = require('socket.io');

const app = express();
const server = app.listen(5000, function(){
    console.log('Servidor corriendo en http://localhost:5000');
});

app.use(express.static('public'));

const io = socket(server);

io.on('connection', function(socket){
    console.log('Hay una conexion', socket.id);

    socket.on('chat', function(data){
        console.log(data);
        io.sockets.emit('chat', data);
    });

    socket.on('typing', function(data){
        socket.broadcast.emit('typing', data);
    });
});