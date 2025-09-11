import consumer from "channels/consumer"

consumer.subscriptions.create("ChatroomChannel", {
  connected() {
    // Called when the subscription is ready for use on the server
  },

  disconnected() {
    // Called when the subscription has been terminated by the server
  },

  received(data) {
    console.log("Received data:", data);
    const chatMessages = document.getElementById("chat-messages");
    const currentUserId = parseInt(document.body.dataset.currentUserId);
    const message = data.message;

    if (!chatMessages || !message) return;

    const isCurrentUser = message.user_id === currentUserId;

    const avatarNumber = (message.user_id % 8) === 0 ? 8 : (message.user_id % 8);

    const avatarHTML = `
      <a class="avatar" style="${isCurrentUser ? 'margin-left: 1em;' : 'margin-right: 1em;'}">
        <img src="https://bootdey.com/img/Content/avatar/avatar${avatarNumber}.png" alt="User avatar" style="width: 48px; height: 48px;" />
      </a>
    `;

    const messageHTML = `
      <div class="comment" style="margin-bottom: 1.5em; display: flex; align-items: flex-start; ${isCurrentUser ? 'justify-content: flex-end;' : ''}">
        ${!isCurrentUser ? avatarHTML : ''}
        <div class="ui card fluid" style="flex: 1; max-width: 80%; box-shadow: 0 2px 8px rgba(0,0,0,0.1); border-radius: 8px; margin-top: 0;">
          <div class="content">
            <a class="header" style="${isCurrentUser ? 'text-align: right; display: block;' : ''}">
              ${isCurrentUser ? 'You' : message.username}
            </a>
            <div class="meta" style="margin-top: 0.2em; color: gray; font-size: 0.9em; ${isCurrentUser ? 'text-align: right;' : ''}">
              ${message.created_at}
            </div>
            <div class="description" style="margin: 1em 0; ${isCurrentUser ? 'text-align: right;' : ''}">
              <p>${message.body}</p>
            </div>
          </div>
        </div>
        ${isCurrentUser ? avatarHTML : ''}
      </div>
    `;

    chatMessages.insertAdjacentHTML("beforeend", messageHTML);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
});
