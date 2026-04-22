import { Client } from "whatsapp-web.js";
import qrcode from "qrcode-terminal";

const client = new Client();

// 📷 QR para conectar WhatsApp
client.on("qr", qr => {
    console.log("Escanea este QR en WhatsApp:");
    qrcode.generate(qr, { small: true });
});

// ✅ listo
client.on("ready", () => {
    console.log("Sylvie conectada 😏");
});

// 🧠 RESPUESTAS BÁSICAS (puedes mejorarlo luego)
function responder(texto){

    texto = texto.toLowerCase();

    if(texto.includes("hola")){
        return "Hola... 😏";
    }

    if(texto.includes("triste")){
        return "Oye... ¿todo bien?";
    }

    if(texto.includes("te quiero")){
        return "Hmm... eso me lo guardo...";
    }

    if(texto.includes("quien eres")){
        return "Soy Sylvie... 😏";

    }

    return "Te estoy leyendo...";
}

// 💬 cuando llega mensaje
client.on("message", msg => {
    let respuesta = responder(msg.body);
    msg.reply(respuesta);
});

client.initialize();
