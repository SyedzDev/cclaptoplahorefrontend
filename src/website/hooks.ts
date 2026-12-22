import { useQuery } from '@tanstack/react-query'
import { getActiveCampaigns } from '../api/campaigns'
import { getBrands } from '../api/brands'
import { getCategories } from '../api/categories'
import { getSettings } from '../api/settings'
import { getShops } from '../api/shops'

// Small shared data hooks for the public website
export const useSettings = () => useQuery({ queryKey: ['settings'], queryFn: getSettings })
export const useBrands = () => useQuery({ queryKey: ['brands'], queryFn: getBrands })
export const useCategories = () => useQuery({ queryKey: ['categories'], queryFn: getCategories })
export const useShops = () => useQuery({ queryKey: ['shops'], queryFn: getShops })
export const useActiveCampaign = () => {
  const query = useQuery({ queryKey: ['active-campaigns'], queryFn: getActiveCampaigns })
  return { ...query, campaign: query.data?.[0] } // the API returns the biggest discount first
}
