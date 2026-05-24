const WebSocket = require("ws")

const wss = new WebSocket.Server({
	port: process.env.PORT || 8080
})

console.log("Websocket lancé")

wss.on("connection", ws => {

	console.log("Joueur connecté")

	ws.on("message", message => {

		wss.clients.forEach(client => {

			if (client.readyState === WebSocket.OPEN) {

				client.send(message.toString())

			}

		})

	})

})