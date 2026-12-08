import { httpBatchLink, createTRPCClient } from "@trpc/client";
import superjson from "superjson";
import { COOKIE_NAME, UNAUTHED_ERR_MSG } from "@shared/const";
import { startLogin } from "../const.js";
import { demoMutate, demoQuery, isDemoMode } from "./demo.js";

const client = createTRPCClient({
  links: [
    httpBatchLink({
      url: "/api/trpc",
      transformer: superjson,
      headers() {
        // Mantém o fallback usado no preview quando cookies são bloqueados.
        try {
          const raw = sessionStorage.getItem("manus-cookie");
          if (raw) {
            const prefix = `${COOKIE_NAME}=`;
            const pair = raw.split(";").find(value => value.trim().startsWith(prefix));
            const token = pair?.trim().slice(prefix.length);
            if (token) return { Authorization: `Bearer ${token}` };
          }
        } catch {
          // sessionStorage pode estar indisponível em alguns contextos.
        }
        return {};
      },
      fetch(input, init) {
        return globalThis.fetch(input, { ...(init ?? {}), credentials: "include" });
      },
    }),
  ],
});

function procedure(path) {
  if (typeof path !== "string" || !/^[\w-]+(?:\.[\w-]+)*$/.test(path)) {
    throw new TypeError("Nome de procedimento tRPC inválido.");
  }
  return path.split(".").reduce((node, key) => node[key], client);
}

function handleError(error) {
  if (error?.message === UNAUTHED_ERR_MSG && typeof window !== "undefined") {
    startLogin();
  }
  throw error;
}

/** Chama um procedimento tRPC de leitura, por exemplo query('public.animals.list'). */
export async function query(path, input = {}) {
  if (isDemoMode()) return demoQuery(path, input);
  try {
    return await procedure(path).query(input);
  } catch (error) {
    return handleError(error);
  }
}

/** Chama um procedimento tRPC de escrita, por exemplo mutate('auth.logout'). */
export async function mutate(path, input = {}) {
  if (isDemoMode()) return demoMutate(path, input);
  try {
    return await procedure(path).mutate(input);
  } catch (error) {
    return handleError(error);
  }
}
