import { Database } from './schema';

const now = new Date().toISOString();

export const initialSeedData: Database = {
  merchants: [],
  products: [],
  orders: [],
  agents: []
};
