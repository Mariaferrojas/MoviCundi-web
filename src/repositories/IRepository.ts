
export interface IRepository<T, K = string> {
  create(item: T): Promise<T>;
  findById(id: K): Promise<T | null>;
  findAll(): Promise<T[]>;
 
  list?(): Promise<T[]>;
}
