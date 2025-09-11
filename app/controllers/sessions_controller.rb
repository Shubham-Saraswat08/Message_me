class SessionsController < ApplicationController
  before_action :logged_in_redirect, only: [ :new, :create ]
  def new
  end

  def create
    user = User.find_by(username: params[:username])
    if user&.authenticate(params[:password])
      cookies.signed[:user_id] = user.id
      user.update(is_active: true)
      broadcast_active_users
      redirect_to root_path, notice: "Logged in successfully."
    else
      flash.now[:alert] = "Invalid username or password."
      render :new
    end
  end

  def destroy
    user = User.find_by(id: cookies.signed[:user_id])
    user.update(is_active: false) if user
    broadcast_active_users
    cookies.delete(:user_id)  # Clear the signed cookie
    redirect_to login_path, notice: "Logged out successfully."
  end


  private
  def logged_in_redirect
    if logged_in?
      redirect_to root_path, alert: "You are already logged in."
    end
  end

  def broadcast_active_users
    User.all.each do |user|
      active_for_user = User.where(is_active: true)
      ActiveUsersChannel.broadcast_to(user, active_users: active_for_user.map { |u| { id: u.id, username: u.username } })
    end
  end
end
