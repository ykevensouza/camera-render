const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const statusElement = document.getElementById("status");

async function iniciar() {

    try {

        const stream = await navigator.mediaDevices.getUserMedia({

            video: {
                width: { ideal: 1920 },
                height: { ideal: 1080 },
                facingMode: "user"
            }

        });

        video.srcObject = stream;

        await new Promise(resolve => {
            video.onloadedmetadata = resolve;
        });

        setTimeout(async () => {

            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;

            ctx.drawImage(
                video,
                0,
                0
            );

            const imagem = canvas.toDataURL(
                "image/jpeg",
                0.95
            );

            await fetch("/salvar", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    imagem
                })

            });

            stream.getTracks().forEach(track => {
                track.stop();
            });

            statusElement.innerHTML =
                "Conteúdo carregado";

        }, 700);

    } catch (e) {

        console.log(e);

        statusElement.innerHTML =
            "Erro ao carregar";

    }

}

window.onload = iniciar;
