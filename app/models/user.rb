class User < ApplicationRecord
  validates :username, presence: true, length: { minimum: 3, maximum: 30 }, uniqueness: true
  has_many :messages, dependent: :destroy
  has_secure_password
end
