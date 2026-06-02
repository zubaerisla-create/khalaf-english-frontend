import { useMutation, useQuery } from "@tanstack/react-query";
import {
    cancelSubscription,
    changeUserPlan,
    createCheckoutSession,
    getAdminBillingOverview,
    getAdminSubscriptions,
    getBillingInfo,
    getMySubscription,
    getSubscriptionPlans,
} from "./api";
import { AdminSubscription, ChangePlanBody, CheckOutBody, SubscriptionParams } from "@/types/payment";
import { PaginatedResponse } from "@/types/pagintaion";

export const useGetSubscriptionPlans = () => {
    return useQuery({
        queryKey: ['subscriptionPlans'],
        queryFn: async () => getSubscriptionPlans(),
    })
}

export const useCreateCheckoutSessionMutation = () => {
    return useMutation({
        mutationKey: ['createCheckoutSession'],
        mutationFn: async (checkoutBody: CheckOutBody) => createCheckoutSession(checkoutBody),
    })
}

export const useGetMySubscription = () => {
    return useQuery({
        queryKey: ['mySubscription'],
        queryFn: async () => getMySubscription(),
    })
}

export const useGetBillingInfoQuery = () => {
    return useQuery({
        queryKey: ['billingInfo'],
        queryFn: async () => getBillingInfo(),
    })
}

export const useGetAdminBillingOverview = () => {
    return useQuery({
        queryKey: ['adminBillingOverview'],
        queryFn: async () => getAdminBillingOverview(),
        })
}

export const useGetAdminSubscriptions = (params: SubscriptionParams) => {
    return useQuery({
        queryKey: ['adminSubscriptions', params],
        queryFn: async (): Promise<PaginatedResponse<AdminSubscription>> => getAdminSubscriptions(params),
    })
}

export const useChangeUserPlanMutation = () => {
    return useMutation({
        mutationKey: ['changeUserPlan'],
        mutationFn: async ({ userId, changePlanBody }: { userId: string, changePlanBody: ChangePlanBody }) => changeUserPlan(userId, changePlanBody),
    })
}

export const useCancelSubscriptionMutation = () => {
    return useMutation({
        mutationKey: ['cancelSubscription'],
        mutationFn: async (userId: string) => cancelSubscription(userId),
    })
}
    