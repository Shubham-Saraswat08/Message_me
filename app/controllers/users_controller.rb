class UsersController < ApplicationController
  def new
    @user = User.new
  end

  def create
    @user = User.new(user_params)
    if @user.save
      cookies.signed[:user_id] = @user.id
      @user.update(is_active: true)
      broadcast_active_users
      flash[:notice] = "Welcome to Message Me, #{@user.username}! Your account has been created successfully."
      redirect_to root_path
    else
      flash.now[:validation_errors] = @user.errors.full_messages
      render :new, status: :unprocessable_entity
    end
  end

  private

  def user_params
    # Adjust permitted params as per your User model
    params.permit(:username, :password, :password_confirmation)
  end

  def broadcast_active_users
    User.all.each do |user|
      active_for_user = User.where(is_active: true)
      ActiveUsersChannel.broadcast_to(user, active_users: active_for_user.map { |u| { id: u.id, username: u.username } })
    end
  end
end
