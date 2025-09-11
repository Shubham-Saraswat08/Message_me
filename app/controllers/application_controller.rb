class ApplicationController < ActionController::Base
  # Only allow modern browsers supporting webp images, web push, badges, import maps, CSS nesting, and CSS :has.
  allow_browser versions: :modern
  helper_method :current_user, :logged_in?, :all_users

  def current_user
    @current_user ||= User.find_by(id: cookies.signed[:user_id]) if cookies.signed[:user_id]
  end

  def logged_in?
    !!current_user
  end

  def all_users
    @all_users ||= User.all
  end

  def requireUser
    unless logged_in?
      redirect_to login_path, alert: "You must be logged in to access this section."
    end
  end
end
