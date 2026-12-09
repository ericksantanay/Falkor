declare const io: any;

export const socket = io("http://127.0.0.1:3000", {
    withCredentials: true,
    autoConnect: false
});

socket.on("connect", () => {
    console.log("Conectado ao Socket.IO!", socket.id);
});

socket.on("connect_error", (erro: Error) => {
    console.error("Erro na conexão:", erro.message);
});

socket.on("disconnect", (motivo: string) => {
    console.log("Desconectado do Socket.IO:", motivo);
});
