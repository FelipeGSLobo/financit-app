import { useAuthStore } from "../store/useAuthStore";

export function Routes() {
    const { isAuthenticated, isLoading } = useAuthStore();

    if (isLoading) return null; // TODO: Loading Screen

    //return isAuthenticated ? <AppRoutes /> : <AuthRoutes />;
}
