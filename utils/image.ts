// const API_BASE_URL = process.env.NEXT_PUBLIC_STORAGE_URL;

// export function resolveImageUrl(path?: string | null): string | null {
//   if (!path) return null;

//   if (/^https?:\/\//i.test(path)) {
//     return path;
//   }

//   const baseUrl = API_BASE_URL?.replace(/\/+$/, '');

//   if (!baseUrl) {
//     console.error('NEXT_PUBLIC_STORAGE_URL is not configured');
//     return null;
//   }

//   const cleanPath = path.replace(/^\/+/, '');

//   return `${baseUrl.replace(/\/api\/v1$/, '')}/${cleanPath}`;
// }
