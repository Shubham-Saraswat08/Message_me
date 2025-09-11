class MessagesController < ApplicationController
  before_action :requireUser

  def create
    @message = current_user.messages.build(message_params)

    if @message.save
      ActionCable.server.broadcast("chatroom_channel", {
        message: {
          id: @message.id,
          body: @message.body,
          username: @message.user.username,
          user_id: @message.user.id,
          created_at: @message.created_at.strftime("%-I:%M %p")
        }
      })
      head :ok
    else
      @messages = Message.includes(:user).order(created_at: :asc).limit(50)
      flash.now[:alert] = "Failed to send message."
      render root_path, status: :unprocessable_entity
    end
  end


  private

  def message_params
    params.require(:message).permit(:body)
  end
end
