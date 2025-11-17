var sound = new Audio('sound.mp3');
sound.volume = 0.5;

$(document).ready(function() {

    window.addEventListener("message", function(event) {

        switch (event.data.action || event.data.Action) {

            case "SHOW_NOTIFICATION":
                const data = event.data;
                const notificationArea = document.getElementById("notification-area");
                if (!notificationArea) return;

                const notification = document.createElement("div");
                notification.classList.add("notification", data.notificationType);

                let iconClass = "";
                let title = "";

                switch (data.notificationType) {
                    case "vermelho":
                        iconClass = "fa-times-circle";
                        title = "Aviso";
                    break;

                    case "verde":
                        iconClass = "fa-check-circle";
                        title = "Sucesso";
                    break;

                    case "amarelo":
                        iconClass = "fa-exclamation-triangle";
                        title = "Importante";
                    break;
                }

                notification.innerHTML = `
                    ${data.image 
                        ? `<img src="${data.image}" class="notification-image">`
                        : `<i class="fa-solid ${iconClass}"></i>`
                    }
                    <div class="notification-content">
                        <div class="notification-title">${title}</div>
                        <div class="notification-message">${data.message}</div>
                    </div>
                `;

                notificationArea.appendChild(notification);

                if (typeof sound !== "undefined") {
                    sound.play().catch(() => {});
                }

                setTimeout(() => notification.remove(), data.timeout);
            break;
        }
    });
});
