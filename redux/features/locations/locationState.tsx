import {
  CaseStudyData,
  LOCATIONSTATEPROPS,
  LocationPagination,
  ProjectPagination,
  ProjectProps,
} from "@/components/typings/page";

export interface LOCATIONPROPS {
  error: null;
  data: LOCATIONSTATEPROPS[] | null | any;
  is_loading: boolean;
  is_fetching: boolean;
}
export const locationState: LOCATIONPROPS = {
  error: null,
  data: null,
  is_loading: false,
  is_fetching: false,
};
