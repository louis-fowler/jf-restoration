import { Amplify } from "aws-amplify";

let configured = false;

export function configureAmplify() {
  if (configured) return;
  Amplify.configure({
    Auth: {
      Cognito: {
        userPoolId: process.env.NEXT_PUBLIC_COGNITO_USER_POOL_ID!,
        userPoolClientId: process.env.NEXT_PUBLIC_COGNITO_CLIENT_ID!,
        identityPoolId: process.env.NEXT_PUBLIC_COGNITO_IDENTITY_POOL_ID!,
        loginWith: { email: true },
      },
    },
    Storage: {
      S3: {
        bucket: process.env.NEXT_PUBLIC_S3_BUCKET!,
        region: process.env.NEXT_PUBLIC_AWS_REGION || "ap-southeast-2",
      },
    },
  });
  configured = true;
}
