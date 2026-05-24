import dotenv from "dotenv";

dotenv.config();

export const config = {
  port: Number(process.env.PORT ?? 4000),
  frontendOrigin: process.env.FRONTEND_ORIGIN ?? "http://localhost:5173",
  jwtSecret: process.env.JWT_SECRET ?? "autonexus-local-demo-secret-change-before-deploy",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? "8h",
  awsRegion: process.env.AWS_REGION ?? "us-east-1",
  dynamoDbEndpoint: process.env.DYNAMODB_ENDPOINT,
  localDemoMode:
    process.env.LOCAL_DEMO_MODE === undefined
      ? !process.env.DYNAMODB_ENDPOINT && process.env.NODE_ENV !== "production"
      : process.env.LOCAL_DEMO_MODE === "true",
  cookieName: "autonexus_session",
  isProduction: process.env.NODE_ENV === "production"
};
