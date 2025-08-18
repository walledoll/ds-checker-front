import { useMutation, useQuery } from "@tanstack/react-query"
import { deleteDocBy, getDocBy, getPolicy, updateAccessBy, uploadDocs } from "../api/documents"

export const useUploadDocs = () => {
    return useMutation({
        mutationFn: uploadDocs,
        mutationKey: ['docs']
    })
}

export const useUpdateAccess = () => {
    return useMutation({
        mutationFn: updateAccessBy,
        mutationKey: ['docs']
    })
}

export const useGetDoc = (id: number) => {
    return useQuery({
        queryKey: ['docs', id],
        queryFn: () => getDocBy(id)
    })
}

export const useGetPolicy = () => {
    return useQuery({
        queryKey: ['policy'],
        queryFn: getPolicy
    })
}

export const useDeleteDoc = () => {
    return useMutation({
        mutationFn: deleteDocBy
    })
}