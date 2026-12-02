import { api } from './api';
import type {
    AdminBadge, AdminBadgeSave, AdminCollectible, AdminCollectibleSave, AdminContinent,
    AdminContinentSave, AdminCountry, AdminCountryListItem, AdminDashboard, AdminProgressRow,
    AdminQuestion, AdminQuestionSave, AdminUser, AdminUserCreate, AdminUserProgress,
    AdminUserUpdate, CountryOption, PagedResult,
} from '../types/admin';

/** Extrait le message d'erreur renvoyé par l'API ({ message }) ou les erreurs de validation ASP.NET. */
export function apiError(err: unknown, fallback = 'Une erreur est survenue.'): string {
    const data = (err as { response?: { data?: any } })?.response?.data; // eslint-disable-line @typescript-eslint/no-explicit-any
    if (data?.message) return data.message;
    if (data?.errors) return Object.values(data.errors).flat().join(' ');
    if (typeof data === 'string' && data.length < 300) return data;
    return fallback;
}

export const adminService = {
    // ---- A02
    async getDashboard() {
        return (await api.get<AdminDashboard>('/admin/dashboard')).data;
    },

    // ---- A03
    async getUsers(params: { search?: string; status?: string; page?: number; pageSize?: number }) {
        return (await api.get<PagedResult<AdminUser>>('/admin/users', { params })).data;
    },
    async getUser(id: number) {
        return (await api.get<AdminUser>(`/admin/users/${id}`)).data;
    },
    async createUser(dto: AdminUserCreate) {
        return (await api.post<{ id: number }>('/admin/users', dto)).data;
    },
    async updateUser(id: number, dto: AdminUserUpdate) {
        await api.put(`/admin/users/${id}`, dto);
    },
    async toggleUser(id: number) {
        return (await api.patch<{ id: number; isActive: boolean }>(`/admin/users/${id}/toggle-active`)).data;
    },
    async resetUserProgress(id: number) {
        await api.post(`/admin/users/${id}/reset-progress`);
    },
    async deleteUser(id: number) {
        await api.delete(`/admin/users/${id}`);
    },

    // ---- A11
    async getProgress(params: { search?: string; sortBy?: string }) {
        return (await api.get<AdminProgressRow[]>('/admin/progress', { params })).data;
    },
    async getUserProgress(userId: number) {
        return (await api.get<AdminUserProgress>(`/admin/progress/${userId}`)).data;
    },

    // ---- Continents
    async getContinents() {
        return (await api.get<AdminContinent[]>('/admin/continents')).data;
    },
    async createContinent(dto: AdminContinentSave) {
        await api.post('/admin/continents', dto);
    },
    async updateContinent(id: number, dto: AdminContinentSave) {
        await api.put(`/admin/continents/${id}`, dto);
    },
    async deleteContinent(id: number) {
        await api.delete(`/admin/continents/${id}`);
    },

    // ---- A04 / A10
    async getCountries(params: { search?: string; continentId?: number | ''; status?: string }) {
        const clean = { ...params, continentId: params.continentId || undefined };
        return (await api.get<AdminCountryListItem[]>('/admin/countries', { params: clean })).data;
    },
    async getCountryOptions() {
        return (await api.get<CountryOption[]>('/admin/countries/options')).data;
    },
    async getCountry(id: number) {
        return (await api.get<AdminCountry>(`/admin/countries/${id}`)).data;
    },
    async createCountry(dto: AdminCountry) {
        return (await api.post<{ id: number }>('/admin/countries', dto)).data;
    },
    async updateCountry(id: number, dto: AdminCountry) {
        await api.put(`/admin/countries/${id}`, dto);
    },
    async toggleCountry(id: number) {
        return (await api.patch<{ id: number; isActive: boolean }>(`/admin/countries/${id}/toggle-active`)).data;
    },
    async deleteCountry(id: number) {
        await api.delete(`/admin/countries/${id}`);
    },

    // ---- A05
    async getNeighbors(id: number) {
        return (await api.get<CountryOption[]>(`/admin/countries/${id}/neighbors`)).data;
    },
    async setNeighbors(id: number, neighborIds: number[], symmetric = true) {
        await api.put(`/admin/countries/${id}/neighbors`, { neighborIds, symmetric });
    },

    // ---- A06 / A07
    async getQuestionTypes() {
        return (await api.get<string[]>('/admin/questions/types')).data;
    },
    async getQuestions(params: { countryId?: number | ''; type?: string; search?: string; page?: number; pageSize?: number }) {
        const clean = { ...params, countryId: params.countryId || undefined, type: params.type || undefined };
        return (await api.get<PagedResult<AdminQuestion>>('/admin/questions', { params: clean })).data;
    },
    async createQuestion(dto: AdminQuestionSave) {
        await api.post('/admin/questions', dto);
    },
    async updateQuestion(id: number, dto: AdminQuestionSave) {
        await api.put(`/admin/questions/${id}`, dto);
    },
    async deleteQuestion(id: number) {
        await api.delete(`/admin/questions/${id}`);
    },

    // ---- A08
    async getCollectibles(params: { countryId?: number | ''; category?: string; rarity?: string; search?: string }) {
        const clean = {
            ...params,
            countryId: params.countryId || undefined,
            category: params.category || undefined,
            rarity: params.rarity || undefined,
        };
        return (await api.get<AdminCollectible[]>('/admin/collectibles', { params: clean })).data;
    },
    async createCollectible(dto: AdminCollectibleSave) {
        await api.post('/admin/collectibles', dto);
    },
    async updateCollectible(id: number, dto: AdminCollectibleSave) {
        await api.put(`/admin/collectibles/${id}`, dto);
    },
    async deleteCollectible(id: number) {
        await api.delete(`/admin/collectibles/${id}`);
    },

    // ---- A09
    async getBadges() {
        return (await api.get<AdminBadge[]>('/admin/badges')).data;
    },
    async createBadge(dto: AdminBadgeSave) {
        await api.post('/admin/badges', dto);
    },
    async updateBadge(id: number, dto: AdminBadgeSave) {
        await api.put(`/admin/badges/${id}`, dto);
    },
    async deleteBadge(id: number) {
        await api.delete(`/admin/badges/${id}`);
    },

    // ---- A10 Upload d'image
    async uploadImage(file: File, folder: string) {
        const form = new FormData();
        form.append('file', file);
        form.append('folder', folder);
        const { data } = await api.post<{ url: string }>('/admin/upload', form, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return data.url;
    },
};