import { api } from './api';
import type { CountryDetail } from '../types/country';

export const countryService = {
  async getDetail(id: number): Promise<CountryDetail> {
    const { data } = await api.get<CountryDetail>(`/countries/${id}`);
    return data;
  },
};