// Utility functions
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString();
};

// Normalize subscription plan for comparison (backend returns "Basic" or "premium")
export const isPremiumUser = (subscriptionPlan) => {
  return subscriptionPlan?.toLowerCase() === 'premium';
};

export const normalizeSubscriptionPlan = (plan) => {
  if (!plan) return 'basic';
  const normalized = plan.toLowerCase();
  return normalized === 'premium' ? 'premium' : 'basic';
};