document.getElementById("startBtn").addEventListener("click", () => {
    Quagga.init({
        inputStream: {
            name: "Live",
            type: "LiveStream",
            target: document.querySelector("#scanner-container"),
            constraints: {
                facingMode: "environment", 
                width: 640,
                height: 480
            }
        },
        locator: {
            patchSize: "medium",
            halfSample: true
        },
        decoder: {
            readers: [
                "upc_reader",
                "upc_e_reader",
                "ean_reader",
                "ean_8_reader",
                "code_128_reader"
            ]
        }
    }, function (err) {
        if (err) {
            console.error(err);
            return;
        }
        Quagga.start();
    });

    let lastResult = null;
    Quagga.onDetected(function (data) {
        const code = data.codeResult.code;
        if (code && code !== lastResult) {
            lastResult = code;
            document.getElementById("result").innerText = code;
            console.log("Штрих-код:", code);
        }
    });
});

