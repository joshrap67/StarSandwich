import { StarResponse } from './starResponse';

export interface StarSandwichResponse {
  starAbove: StarResponse | null;
  starBelow: StarResponse | null;
}
