export interface IUser {
    id: number;
    email: string;
    password: string;
    auth_provider: string;
    name: string;
    photo: string;
    isBiometry: number;
    created_at: Date;
}

export interface IAccount {
    id: number;
    user_id: number;
    name: string;
    type: string;
    balance: number;
}

export interface ICategory {
    id: number;
    user_id: number;
    name: string;
    icon: string;
    type: string;
}

export interface ITransaction {
    id: number;
    user_id: number;
    account_id: number;
    category_id: number;
    installment_id: number;
    amount: number;
    date: Date;
    description: string;
    status: string;
}

export interface IInstallment {
    id: number;
    current_parcel: number;
    total_parcels: number;
}

export interface IRecurring {
    id: number;
    user_id: number;
    category_id: number;
    amount: number;
    frequency: number;
}

export interface IBudget {
    id: number;
    user_id: number;
    category_id: number;
    monthly_limit: number;
    current_value: number;
}

export interface IInvestment {
    id: number;
    user_id: number;
    asset_name: string;
    type: string;
    current_value: number;
}
