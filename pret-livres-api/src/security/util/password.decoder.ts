import * as bcrypt from 'bcryptjs';

export const encryptPassword = async (plaintextPassword: string): Promise<string> => {
  return bcrypt.hash(plaintextPassword, 10);
};

export const comparePassword = async (plaintextPassword: string, hash: string): Promise<boolean> => {
  return bcrypt.compare(plaintextPassword, hash);
};
