import {
  CareerPagination,
  CaseStudyData,
  ProjectProps,
} from "@/components/typings/page";

export interface CAREERPROPS {
  error: null;
  data: CareerPagination | null;
  is_loading: boolean;
  is_fetching: boolean;
}
export const careerState: CAREERPROPS = {
  error: null,
  data: null,
  is_loading: false,
  is_fetching: false,
};
