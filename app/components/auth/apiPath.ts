export function getAuthApiPath(path: "/login" | "/logout" | "/me") {
  const basePath =
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/tebostudio")
      ? "/tebostudio"
      : "";

  return `${basePath}/api/auth${path}`;
}

