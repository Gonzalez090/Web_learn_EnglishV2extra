import { handlers } from "@/lib/auth.server";

// endpoint ของ Auth.js: /api/auth/* (signin, callback/google, signout, session, csrf, providers)
export const { GET, POST } = handlers;
