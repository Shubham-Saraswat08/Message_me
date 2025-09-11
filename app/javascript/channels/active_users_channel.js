import consumer from "channels/consumer"

consumer.subscriptions.create("ActiveUsersChannel", {
  connected() {
    // Called when the subscription is ready for use on the server
  },

  disconnected() {
    // Called when the subscription has been terminated by the server
  },

  received(data) {
    const container = document.getElementById("active-users-list");
    if (!container) return;

    container.innerHTML = "";

    data.active_users.forEach(user => {
      const item = document.createElement("div");
      item.classList.add("item");

      const icon = document.createElement("i");
      icon.classList.add("green", "circle", "icon");
      item.appendChild(icon);

      const content = document.createElement("div");
      content.classList.add("content");
      content.textContent = user.username;
      item.appendChild(content);

      container.appendChild(item);
    });
  }
});
