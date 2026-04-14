import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type UserId = Principal;
export type TransactionId = bigint;
export type Timestamp = bigint;
export interface CategorySummary {
    total: number;
    category: Category;
}
export interface MonthlySummary {
    totalSpending: number;
    byCategory: Array<CategorySummary>;
}
export interface TransactionInput {
    date: Timestamp;
    description?: string;
    category: Category;
    amount: number;
}
export interface Transaction {
    id: TransactionId;
    userId: UserId;
    date: Timestamp;
    description?: string;
    category: Category;
    amount: number;
}
export enum Category {
    Healthcare = "Healthcare",
    Food = "Food",
    Entertainment = "Entertainment",
    Shopping = "Shopping",
    Other = "Other",
    Transport = "Transport",
    Education = "Education",
    Utilities = "Utilities"
}
export interface backendInterface {
    addTransaction(input: TransactionInput): Promise<Transaction>;
    deleteTransaction(id: TransactionId): Promise<boolean>;
    getCurrentBalance(): Promise<number>;
    getIncome(): Promise<number>;
    getMonthlySummary(month: bigint, year: bigint): Promise<MonthlySummary>;
    getTransactionsByMonth(month: bigint, year: bigint): Promise<Array<Transaction>>;
    updateIncome(income: number): Promise<void>;
}
