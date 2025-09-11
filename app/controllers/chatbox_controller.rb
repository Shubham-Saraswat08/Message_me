class ChatboxController < ApplicationController
  before_action :requireUser
  def index
    @messages = Message.includes(:user).order(created_at: :asc).limit(50)
    @message = Message.new
    @users = User.all
    @active_users = User.where(is_active: true)
  end
end
