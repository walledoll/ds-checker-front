import { login } from "@entities/user/api/auth";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useLogin = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: login,
        onSuccess: (user) => {
            queryClient.setQueryData(['auth', 'me'], user);
        }
    })
}