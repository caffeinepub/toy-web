import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Toy {
    id: bigint;
    name: string;
    description: string;
    category: string;
    image: string;
    price: bigint;
}
export interface backendInterface {
    addToy(id: bigint, name: string, category: string, price: bigint, image: string, description: string): Promise<void>;
    getAllToys(): Promise<Array<Toy>>;
    getToyById(id: bigint): Promise<Toy>;
    getToysByCategory(category: string): Promise<Array<Toy>>;
}
