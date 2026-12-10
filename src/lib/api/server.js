/** @format */
import { baseURL } from "./baseUrl";

// Cache the backend JWT for the current browser session.
let cachedJwt = null;
let jwtFetchPromise = null;

// Create full API URL
const buildApiUrl = (path) => {
  const normalizedPath = path?.replace(/^\/+/, "");
  return `${baseURL}/${normalizedPath}`;
};

// Standard fallback response for network/server errors
const buildFallbackResponse = (path, error) => ({
  success: false,
  message: "Unable to connect to the server right now. Please try again later.",
  path,
  error: error?.message || "Unknown error",
});

const isProtectedAuthPath = (path) =>
  /^api\/(admin|buyer|seller|orders|products|wishlist|users|payments|reviews)(\/|\?|$)/.test(
    path?.replace(/^\/+/, ""),
  );

/**
 * Exchange session token for JWT.
 */
const exchangeToken = async () => {
  try {
    const res = await fetch("/api/auth/token", {
      method: "POST",
      credentials: "include",
    });

    if (!res.ok) {
      cachedJwt = null;
      return null;
    }

    const data = await res.json();

    if (data.success && data.token) {
      cachedJwt = data.token;
      return data.token;
    }

    return null;
  } catch (error) {
    console.warn("Token exchange failed:", error);
    cachedJwt = null;
    return null;
  }
};

/**
 * Return cached JWT if available.
 */
const getJwtToken = async ({ forceRefresh = false } = {}) => {
  if (!forceRefresh && cachedJwt) {
    return cachedJwt;
  }

  if (forceRefresh) {
    cachedJwt = null;
  }

  if (!jwtFetchPromise) {
    jwtFetchPromise = exchangeToken().finally(() => {
      jwtFetchPromise = null;
    });
  }

  return jwtFetchPromise;
};

export const clearAuthToken = () => {
  cachedJwt = null;
};

export const getAuthHeaders = async () => {
  const token = await getJwtToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const executeRequest = async (path, options, allowRetry = true) => {
  const res = await fetch(buildApiUrl(path), options);

  if (res.status !== 401 || !allowRetry || !isProtectedAuthPath(path)) {
    return res;
  }

  clearAuthToken();
  const refreshedToken = await getJwtToken({ forceRefresh: true });
  if (!refreshedToken) return res;

  const retryOptions = {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${refreshedToken}`,
    },
  };

  return fetch(buildApiUrl(path), retryOptions);
};

// MUTATION (For POST, PUT, DELETE)
export const serverMutation = async (path, method, data) => {
  try {
    const authHeaders = await getAuthHeaders();
    const options = {
      method,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...authHeaders,
      },
    };

    if (data && (method === "POST" || method === "PUT" || method === "PATCH")) {
      options.body = JSON.stringify(data);
    }

    const res = await executeRequest(path, options);
    if (!res.ok) {
      if (res.status === 401) clearAuthToken();
      return {
        success: false,
        message: (await res.text()) || "Request failed",
      };
    }
    return await res.json().catch(() => ({}));
  } catch (error) {
    return buildFallbackResponse(path, error);
  }
};

// FETCH (Supports Public & Private routes)
export const serverFetch = async (path, requireAuth = false) => {
  try {
    const authHeaders = requireAuth ? await getAuthHeaders() : {};

    const res = await executeRequest(path, {
      cache: "no-store",
      credentials: "include",
      headers: { ...authHeaders },
    });

    if (!res.ok) {
      if (res.status === 401) clearAuthToken();
      return {
        success: false,
        message: (await res.text()) || "Request failed",
      };
    }
    return await res.json().catch(() => ({}));
  } catch (error) {
    return buildFallbackResponse(path, error);
  }
};
export const primeBackendToken = async () => {
  return await getJwtToken({ forceRefresh: true });
};
export const getSellerStats = async (email) => {
  if (!email) return { success: false, message: "Email is required" };
  return await serverFetch(`api/seller/stats/${email}`, true);
};
