/* eslint-disable react-refresh/only-export-components */
type ApiResponse<T = unknown> = { data: T; status: number };
type ApiError = Error & { response?: { status: number } };

async function request<T = unknown>(
  method: string,
  url: string,
  options: {
    headers?: Record<string, string>;
    params?: Record<string, unknown>;
    data?: unknown;
    responseType?: "blob";
  } = {},
): Promise<ApiResponse<T>> {
  if (options.params) {
    const query = new URLSearchParams();
    Object.entries(options.params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) query.append(key, String(value));
    });
    const search = query.toString();
    if (search) url += `${url.includes("?") ? "&" : "?"}${search}`;
  }

  const isFormData = options.data instanceof FormData;
  let body: BodyInit | null | undefined;
  if (options.data !== undefined) {
    body = isFormData || typeof options.data === "string" ? options.data : JSON.stringify(options.data);
  }

  const response = await fetch(url, {
    method,
    headers: options.headers,
    body,
  });

  let data: unknown;
  if (options.responseType === "blob") {
    data = await response.blob();
  } else {
    const text = await response.text();
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = text;
    }
  }

  if (!response.ok) {
    const error = new Error(`Request failed with status ${response.status}`) as ApiError;
    error.response = { status: response.status };
    throw error;
  }
  return { data, status: response.status };
}

function isApiError(error: unknown): error is ApiError {
  return error instanceof Error && "response" in error;
}

function hasAuthFailureStatus(data: unknown): boolean {
  if (typeof data !== "object" || data === null || !("status" in data)) {
    return false;
  }
  return data.status === 401 || data.status === 403;
}

function showToast(type: "error" | "success", message: string) {
  window.dispatchEvent(new CustomEvent("app-toast", { detail: { type, message } }));
}

// --- Toast Messages ---
export function toasterrormsg(message: string) {
  showToast("error", message);
}

export function toastsuccessmsg(message: string) {
  showToast("success", message);
}

// --- Base URL ---
// Uses Vite env variable, falls back to localhost:8010 if not set
const viteEnv = (import.meta as ImportMeta & {
  env?: Record<string, string | undefined>;
}).env;
const BASE_URL = viteEnv?.VITE_API_URL || "http://localhost:8010/";

// --- Get Token ---
function getToken() {
  return localStorage.getItem("buyerAuthToken") || "";
}

// --- Headers ---
function Header(data: unknown) {
  const xToken = getToken();

  // If data is FormData, let the browser set the Content-Type (with boundary) automatically
  const isFormData = data instanceof FormData;

  return {
    headers: {
      "x-token": xToken,
      apitoken: "2ed1b72407c91c22dc7bd2b729f67145",
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      elevel: "0",
    },
  };
}

// --- Logout ---
const Logout = () => {
  localStorage.removeItem("buyerAuthToken");
  window.dispatchEvent(new Event("force-logout"));
};

// --- HTTP Methods ---

export const Post = async (
  fileName: string,
  data: unknown,
  useHeader: boolean = true,
) => {
  try {
    const url = `${BASE_URL}${fileName}`;
    const response = await request("POST", url, { data, ...(useHeader ? Header(data) : {}) });

    if (hasAuthFailureStatus(response.data)) {
      Logout();
    }
    return response;
  } catch (error) {
    if (
      isApiError(error) &&
      (error.response?.status === 401 || error.response?.status === 403)
    ) {
      Logout();
    }
    throw error;
  }
};

export const Get = async (
  fileName: string,
  params: Record<string, unknown> = {},
  useHeader: boolean = true,
) => {
  try {
    const url = `${BASE_URL}${fileName}`;
    const response = await request("GET", url, {
      params,
      ...(useHeader ? Header(null) : {}),
    });

    if (hasAuthFailureStatus(response.data)) {
      Logout();
    }
    return response;
  } catch (error) {
    if (
      isApiError(error) &&
      (error.response?.status === 401 || error.response?.status === 403)
    ) {
      Logout();
    }
    throw error;
  }
};

export const Put = async (
  fileName: string,
  data: unknown,
  useHeader: boolean = true,
) => {
  try {
    const url = `${BASE_URL}${fileName}`;
    const response = await request("PUT", url, { data, ...(useHeader ? Header(data) : {}) });

    if (hasAuthFailureStatus(response.data)) {
      Logout();
    }
    return response;
  } catch (error) {
    if (
      isApiError(error) &&
      (error.response?.status === 401 || error.response?.status === 403)
    ) {
      Logout();
    }
    throw error;
  }
};

export const Delete = async (
  fileName: string,
  data: unknown,
  useHeader: boolean = true,
) => {
  try {
    const url = `${BASE_URL}${fileName}`;
    const response = await request("DELETE", url, {
      data,
      ...(useHeader ? Header(data) : {}),
    });

    if (hasAuthFailureStatus(response.data)) {
      Logout();
    }
    return response;
  } catch (error) {
    if (
      isApiError(error) &&
      (error.response?.status === 401 || error.response?.status === 403)
    ) {
      Logout();
    }
    throw error;
  }
};

export const GetBlob = async (
  fileName: string,
  data: Record<string, unknown> = {},
) => {
  try {
    const url = `${BASE_URL}${fileName}`;
    const response = await request(url, "GET", {
      params: data,
      responseType: "blob",
      ...Header(null),
    });
    return response;
  } catch (error) {
    if (
      isApiError(error) &&
      (error.response?.status === 401 || error.response?.status === 403)
    ) {
      Logout();
    }
    throw error;
  }
};

// --- Helpers ---
export const getImageUrl = (path: string | null | undefined) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  // Remove leading slash if present to avoid double slashes
  const cleanPath = path.startsWith("/") ? path.slice(1) : path;
  return `${BASE_URL}${cleanPath}`;
};

export const formatDateDDMMYYYY = (
  value: string | null | undefined,
): string => {
  if (!value) return "—";
  const date = new Date(value);
  if (isNaN(date.getTime())) return "—";
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yyyy = date.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
};
