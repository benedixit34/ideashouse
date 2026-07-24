import { Service, ServicePagination } from "@/components/typings/page";

export interface SERVICESPROPS {
  error: null;
  data: Service[]| null;
  is_loading: boolean;
  is_fetching: boolean;
}

export const servicesState: SERVICESPROPS = {
  error: null,
  data: null,
  is_loading: false,
  is_fetching: false,
};
