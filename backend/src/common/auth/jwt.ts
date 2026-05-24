import jwt from "jsonwebtoken";
import { config } from "../utils/config.js";

export type AuthTokenPayload = {
  userId: string;
  tenantId: string;
};

export function signAuthToken(payload: AuthTokenPayload) {
  const options: jwt.SignOptions = {
    expiresIn: config.jwtExpiresIn as jwt.SignOptions["expiresIn"]
  };

  return jwt.sign(payload, config.jwtSecret, {
    ...options
  });
}

export function verifyAuthToken(token: string) {
  return jwt.verify(token, config.jwtSecret) as AuthTokenPayload;
}
