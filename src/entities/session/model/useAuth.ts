import { useMutation, useQuery } from "@tanstack/react-query"
import { authMe, login, register } from "../api/auth"

export const useLogin = () => {
    return useMutation({
        mutationFn: login,
        mutationKey: ['login']
    });
}

export const useRegister = () => {
    return useMutation({
        mutationFn: register,
        mutationKey: ['register']
    });
}

export const useAuthMe = () => {
    return useQuery({
        queryFn: authMe,
        queryKey: ['auth']
    })
}