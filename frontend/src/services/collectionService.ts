import { api } from './api';
import type { Collection } from '../types/collection';

export const collectionService = {
  async getCollection(): Promise<Collection> {
    const { data } = await api.get<Collection>('/collection');
    return data;
  },
};