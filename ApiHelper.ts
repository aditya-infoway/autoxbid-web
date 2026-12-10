// --- Types ---
type ApiResponse<T = unknown> = { data: T; status: number };
type ApiError = Error & { response?: { status: number; data?: unknown } };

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
  // Handle URL params
  if (options.params) {
    const query = new URLSearchParams();
    Object.entries(options.params).forEach(([key, value]) => {
      if (value !== undefined && value !== null)
        query.append(key, String(value));
    });
    const search = query.toString();
    if (search) url += `${url.includes("?") ? "&" : "?"}${search}`;
  }

  // Handle Body data
  const isFormData = options.data instanceof FormData;
  let body: BodyInit | null | undefined;

  if (options.data !== undefined) {
    if (isFormData || typeof options.data === "string") {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      body = options.data as any; // Safe cast to satisfy BodyInit
    } else {
      body = JSON.stringify(options.data);
    }
  }

  // Fetch request
  const response = await fetch(url, {
    method,
    headers: options.headers,
    body,
  });

  // Handle Response
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let data: any; // Use 'any' to avoid complex generic casting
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

  // Handle Errors
  if (!response.ok) {
    const error = new Error(
      `Request failed with status ${response.status}`,
    ) as ApiError;
   error.response = { status: response.status, data };
    throw error;
  }

  return { data: data as T, status: response.status };
}

function isApiError(error: unknown): error is ApiError {
  return error instanceof Error && "response" in error;
}

function hasAuthFailureStatus(data: unknown): boolean {
  if (typeof data !== "object" || data === null || !("status" in data)) {
    return false;
  }
  return (
    (data as Record<string, unknown>).status === 401 ||
    (data as Record<string, unknown>).status === 403
  );
}

// --- Toast Messages ---
function showToast(type: "error" | "success", message: string) {
  window.dispatchEvent(
    new CustomEvent("app-toast", { detail: { type, message } }),
  );
}

export function toasterrormsg(message: string) {
  showToast("error", message);
}

export function toastsuccessmsg(message: string) {
  showToast("success", message);
}

// --- Base URL ---
const viteEnv = (
  import.meta as ImportMeta & {
    env?: Record<string, string | undefined>;
  }
).env;
const BASE_URL = viteEnv?.VITE_API_URL || "http://localhost:8010/";

// --- Get Token ---
function getToken() {
  return localStorage.getItem("buyerAuthToken") || "";
}

// --- Headers ---
// function Header(data: unknown) {
//   const xToken = getToken();
//   const isFormData = data instanceof FormData;

//   return {
//     headers: {
//       "x-token": xToken,
//       apitoken: "2ed1b72407c91c22dc7bd2b729f67145",
//       ...(isFormData ? {} : { "Content-Type": "application/json" }),
//       elevel: "0",
//     },
//   };
// }


function Header(data: unknown) {
  const xToken = getToken();
  const isFormData = data instanceof FormData;

  return {
    headers: {
      "x-token": xToken,
      apitoken: "2ed1b72407c91c22dc7bd2b729f67145",
      // ONLY set Content-Type if it's NOT FormData
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      elevel: "0",
    } as Record<string, string>, // Cast to fix TS errors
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
    const response = await request("POST", url, {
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
    const response = await request("PUT", url, {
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
    const response = await request("GET", url, {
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
