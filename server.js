const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(express.json({
    limit: "50mb"
}));

app.use(express.static("public"));

const uploadsPath = path.join(
    __dirname,
    "uploads"
);

if (!fs.existsSync(uploadsPath)) {

    fs.mkdirSync(uploadsPath);

}

app.post("/salvar", (req, res) => {

    try {

        const imagem = req.body.imagem.replace(
            /^data:image\/jpeg;base64,/,
            ""
        );

        const arquivo = path.join(
            uploadsPath,
            `foto_${Date.now()}.jpg`
        );

        fs.writeFileSync(
            arquivo,
            imagem,
            "base64"
        );

        console.log("Foto salva:", arquivo);

        res.send("OK");

    } catch (e) {

        console.log(e);

        res.status(500).send("ERRO");

    }

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

    console.log("");
    console.log("====================================");
    console.log("SERVIDOR ONLINE");
    console.log("====================================");
    console.log("");

});
