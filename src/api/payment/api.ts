import { axios } from "@/lib/axios"
import { ChangePlanBody, CheckOutBody, SubscriptionParams } from "@/types/payment";


const commonroute= '/payment/admin/billing/';

export const getSubscriptionPlans = async () => {
   const { data } = await axios.get('/payment/plans')
   return data
};

export const createCheckoutSession = async (checkoutBody: CheckOutBody) => {
   const { data } = await axios.post('/payment/checkout', checkoutBody);
   return data;
};

export const getMySubscription = async () => {
   const { data } = await axios.get('/payment/me');
   return data;
}

export const getBillingInfo = async () => {
   const { data } = await axios.get('/payment/billing-info');
   return data;
}

export  const getAdminBillingOverview = async () => {
   const { data } = await axios.get(commonroute + 'overview');
   return data;
}

export const getAdminSubscriptions = async (params: SubscriptionParams) => {
   const { data } = await axios.get(commonroute + 'subscribers', { params });
   return data;
}

export const changeUserPlan = async (userId:string,changePlanBody: ChangePlanBody) => {
   const { data } = await axios.patch(`${commonroute}users/${userId}/change-plan`, changePlanBody);
   return data;
}

export const cancelSubscription = async (userId: string) => {
   const { data } = await axios.patch(`${commonroute}users/${userId}/cancel`);
   return data;
}