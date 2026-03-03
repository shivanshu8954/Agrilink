import validator from 'validator';
import {UserModel} from '../models/user.js';


export const validateSignupData = async (req) => {
  const { email, password, firstname, age } = req.body;

  // Check required fields
  if (!email || !password || !firstname) {
    throw new Error("Missing required fields");
  }

  // Validate email
  if (!validator.isEmail(email)) {
    throw new Error("Invalid email format");
  }

  // Validate strong password
  const cleanPassword = password.trim();

if (!validator.isStrongPassword(cleanPassword, {
  minLength: 8,
  minLowercase: 1,
  minUppercase: 1,
  minNumbers: 1,
  minSymbols: 1,
})) {
  throw new Error("Password must contain uppercase, lowercase, number and symbol");
}


  // Optional: Validate age (if required)
  if (age && (isNaN(age) || age <= 0)) {
    throw new Error("Invalid age");
  }

  // Optional: Check if email already exists
  const existingUser = await UserModel.findOne({ email });
  if (existingUser) {
    throw new Error("Email already registered");
  }

  return true;
};
