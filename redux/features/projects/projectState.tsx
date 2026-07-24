import { ProjectPagination, ProjectProps } from "@/components/typings/page";

export interface PROPJECTPROPS {
  error: null;
  data: ProjectPagination | null;
  is_loading: boolean;
  is_fetching: boolean;
}
export const projectState: PROPJECTPROPS = {
  error: null,
  data: null,
  is_loading: false,
  is_fetching: false,
};
