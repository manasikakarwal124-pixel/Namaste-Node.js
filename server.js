const http = require('node:http');

const server = http.createServer(function (req, res) {
    if (req.url === "/getsecretData") {
        return res.end("there is no secret data");
    }
    res.end("heloo world");
});

server.listen(7777);