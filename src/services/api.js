const API_URL = process.env.REACT_APP_API_URL || 'http://qresto.test/api';

const getToken = () => localStorage.getItem('token');

// Headers للطلبات JSON العادية
const headers = () => ({
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${getToken()}`,
});

// Headers لطلبات الـ FormData (بدون Content-Type عشان المتصفح يضيفه مع boundary تلقائياً)
const formHeaders = () => ({
    'Authorization': `Bearer ${getToken()}`,
});

export const api = {
    // ─── Auth ────────────────────────────────────────────────
    login: (data) =>
        fetch(`${API_URL}/login`, {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify(data),
        }).then(res => res.json()),

    logout: () =>
        fetch(`${API_URL}/logout`, {
            method:  'POST',
            headers: headers(),
        }).then(res => res.json()),

    me: () =>
        fetch(`${API_URL}/me`, { headers: headers() }).then(res => res.json()),

    // تغيير كلمة المرور — يتطابق مع AuthController@changePassword
    // يتوقع: current_password, new_password, new_password_confirmation
    changePassword: (data) =>
        fetch(`${API_URL}/change-password`, {
            method:  'POST',
            headers: headers(),
            body:    JSON.stringify(data),
        }).then(res => res.json()),

    // ─── Dashboard ───────────────────────────────────────────
    dashboard: () =>
        fetch(`${API_URL}/dashboard`, { headers: headers() }).then(res => res.json()),

    // ─── Restaurant ──────────────────────────────────────────
    getRestaurant: () =>
        fetch(`${API_URL}/restaurant`, { headers: headers() }).then(res => res.json()),

    // تعديل بيانات المطعم (JSON — بدون لوجو)
    updateRestaurant: (data) =>
        fetch(`${API_URL}/restaurant`, {
            method:  'PUT',
            headers: headers(),
            body:    JSON.stringify(data),
        }).then(res => res.json()),

    // رفع اللوجو — POST على endpoint مخصص (PHP لا تقرأ files من PUT)
    uploadLogo: (file) => {
        const form = new FormData();
        form.append('logo', file);
        return fetch(`${API_URL}/restaurant/logo`, {
            method:  'POST',
            headers: formHeaders(),
            body:    form,
        }).then(res => res.json());
    },

    // حذف اللوجو
    removeLogo: () =>
        fetch(`${API_URL}/restaurant/logo`, {
            method:  'DELETE',
            headers: headers(),
        }).then(res => res.json()),

    // ─── Categories ──────────────────────────────────────────
    getCategories: () =>
        fetch(`${API_URL}/categories`, { headers: headers() }).then(res => res.json()),

    createCategory: (data) =>
        fetch(`${API_URL}/categories`, {
            method:  'POST',
            headers: headers(),
            body:    JSON.stringify(data),
        }).then(res => res.json()),

    updateCategory: (id, data) =>
        fetch(`${API_URL}/categories/${id}`, {
            method:  'PUT',
            headers: headers(),
            body:    JSON.stringify(data),
        }).then(res => res.json()),

    deleteCategory: (id) =>
        fetch(`${API_URL}/categories/${id}`, {
            method:  'DELETE',
            headers: headers(),
        }).then(res => res.json()),

    // ─── Meals ───────────────────────────────────────────────
    getMeals: () =>
        fetch(`${API_URL}/meals`, { headers: headers() }).then(res => res.json()),

    createMeal: (data) =>
        fetch(`${API_URL}/meals`, {
            method:  'POST',
            headers: headers(),
            body:    JSON.stringify(data),
        }).then(res => res.json()),

    updateMeal: (id, data) =>
        fetch(`${API_URL}/meals/${id}`, {
            method:  'PUT',
            headers: headers(),
            body:    JSON.stringify(data),
        }).then(res => res.json()),

    deleteMeal: (id) =>
        fetch(`${API_URL}/meals/${id}`, {
            method:  'DELETE',
            headers: headers(),
        }).then(res => res.json()),

    // ─── Offers (Owner) ──────────────────────────────────────
    getOffers: () =>
        fetch(`${API_URL}/offers`, { headers: headers() }).then(res => res.json()),

    createOffer: (data) =>
        fetch(`${API_URL}/offers`, {
            method:  'POST',
            headers: headers(),
            body:    JSON.stringify(data),
        }).then(res => res.json()),

    updateOffer: (id, data) =>
        fetch(`${API_URL}/offers/${id}`, {
            method:  'PUT',
            headers: headers(),
            body:    JSON.stringify(data),
        }).then(res => res.json()),

    deleteOffer: (id) =>
        fetch(`${API_URL}/offers/${id}`, {
            method:  'DELETE',
            headers: headers(),
        }).then(res => res.json()),

    // ─── Menu (Public) ───────────────────────────────────────
    getMenu: (slug) =>
        fetch(`${API_URL}/menu/${slug}`).then(res => res.json()),

    getMenuOffers: (slug) =>
        fetch(`${API_URL}/menu/${slug}/offers`).then(res => res.json()),
};