import User, { IUser } from "./user.model";

export const findUserByEmail = async (email: string): Promise<IUser | null> => {
  return await User.findOne({ email });
};

export const createUser = async (data: {
  username: string;
  email: string;
  password: string;
}): Promise<IUser> => {
  return await User.create(data);
};