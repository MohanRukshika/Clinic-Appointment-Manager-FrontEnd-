import axios from 'axios';

const api = axios.create({
    baseURL:import.meta.env.VITE_BACKEND_URL,
});

export default api;

export function doctorPhotoUrl(image) {
    return image?.startsWith("/doctors/") ? api.getUri({ url: image }) : image;
}
