const idInstance = document.getElementById("idInstance");
const apiTokenInstance = document.getElementById("apiTokenInstance");
const getSettings = document.getElementById("getSettings");
const response = document.getElementById("response");
const getStateInstance = document.getElementById("getStateInstance");
const phoneNumber = document.getElementById("phoneNumber");
const message = document.getElementById("message");
const sendMessage = document.getElementById("sendMessage");
const filePhoneNumber = document.getElementById("filePhoneNumber");
const fileUrl = document.getElementById("fileUrl");
const fileName = document.getElementById("fileName");
const sendFileByUrl = document.getElementById("sendFileByUrl");

getSettings.addEventListener("click", function () {
    const instanceId = idInstance.value;
    const token = apiTokenInstance.value;

    if (!instanceId || !token) {
        response.value = "Введите idInstance и ApiTokenInstance";
        return;
    }

    const apiUrl = "https://7201.api.green-api.com"
    const url = `${apiUrl}/waInstance${instanceId}/getSettings/${token}`;

    fetch(url)
        .then(res => {
            if (!res.ok) {
                throw new Error(`Ошибка сервера: ${res.status}`);
            }

            return res.json();
        })
        .then(data => {
            response.value = JSON.stringify(data, null, 2);
        })
        .catch(error => {
            response.value = error.message;
        });

});

getStateInstance.addEventListener("click", function () {
    const instanceId = idInstance.value;
    const token = apiTokenInstance.value;

    if (!instanceId || !token) {
        response.value = "Введите idInstance и ApiTokenInstance";
        return;
    }

    const apiUrl = "https://7201.api.green-api.com"
    const endpoint = `${apiUrl}/waInstance${instanceId}/getStateInstance/${token}`;

    fetch(endpoint)
        .then(res => {
            if (!res.ok) {
                throw new Error(`Ошибка сервера: ${res.status}`);
            }

            return res.json();
        })
        .then(data => {
            response.value = JSON.stringify(data, null, 2);
        })
        .catch(error => {
            response.value = error.message;
        });

});

sendMessage.addEventListener("click", function () {
    const instanceId = idInstance.value;
    const token = apiTokenInstance.value;

    if (!instanceId || !token) {
        response.value = "Введите idInstance и ApiTokenInstance";
        return;
    }

    const phoneText = phoneNumber.value;
    const messageText = message.value;

    if (!phoneText || !messageText) {
        response.value = "Введите номер телефона и сообщение";
        return;
    }
    const apiUrl = "https://7201.api.green-api.com";
    const urlSendMessage = `${apiUrl}/waInstance${instanceId}/sendMessage/${token}`;

    fetch(urlSendMessage, {
        method: 'POST',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            chatId: `${phoneText}@c.us`,
            message: messageText
        })
    }).then(res => {
        if (!res.ok) {
            throw new Error(`Ошибка сервера: ${res.status}`);
        }

        return res.json();
    }).then(data => {
        response.value = JSON.stringify(data, null, 2);
    }).catch(error => {
        response.value = error.message;
    })

});

sendFileByUrl.addEventListener("click", function () {
    const instanceId = idInstance.value;
    const token = apiTokenInstance.value;

    if (!instanceId || !token) {
        response.value = "Введите idInstance и ApiTokenInstance";
        return;
    }

    const filePhoneText = filePhoneNumber.value;
    const fileUrlText = fileUrl.value;
    const fileNameText = fileName.value;

    if (!filePhoneText || !fileUrlText || !fileNameText) {
        response.value = "Введите номер получателя, URL файла и имя файла";
        return;
    }
    const apiUrl = "https://7201.api.green-api.com";
    const urlSendFileByUrl = `${apiUrl}/waInstance${instanceId}/sendFileByUrl/${token}`;

    fetch(urlSendFileByUrl, {
        method: 'POST',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            chatId: `${filePhoneText}@c.us`,
            urlFile: fileUrlText,
            fileName: fileNameText
        })

    }).then(res => {
        if (!res.ok) {
            throw new Error(`Ошибка сервера: ${res.status}`);
        }

        return res.json();
    }).then(data => {
        response.value = JSON.stringify(data, null, 2);
    }).catch(error => {
        response.value = error.message;
    })
});