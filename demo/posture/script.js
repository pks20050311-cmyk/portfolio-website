const URL = "./model/";

let model, webcam, labelContainer;

async function init() {

    const modelURL = URL + "model.json";
    const metadataURL = URL + "metadata.json";

    model = await tmPose.load(modelURL, metadataURL);

    webcam = new tmPose.Webcam(400, 400, true);

    await webcam.setup();
    await webcam.play();

    window.requestAnimationFrame(loop);

    document.getElementById("webcam-container")
        .appendChild(webcam.canvas);

    labelContainer = document.getElementById("status");
}

async function loop() {
    webcam.update();
    await predict();
    window.requestAnimationFrame(loop);
}

async function predict() {

    const { pose, posenetOutput } =
        await model.estimatePose(webcam.canvas);

    const prediction =
        await model.predict(posenetOutput);

    if (prediction[0].probability >
        prediction[1].probability) {

       labelContainer.innerHTML =
    "✅ Correct Posture";

     labelContainer.style.color = "green";
     document.getElementById("advice").innerHTML = "Keep it up! Maintain this posture for better health.";

    } else {

        labelContainer.innerHTML =
    "❌ Incorrect Posture";

     labelContainer.style.color = "red";
     document.getElementById("advice").innerHTML = "Please adjust your posture. Poor posture can lead to back pain and other health issues.";
    }
}