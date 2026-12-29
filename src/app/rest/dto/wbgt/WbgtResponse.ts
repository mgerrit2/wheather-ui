import { WbgtFlagColor } from './WbgtFlagColor';

export interface WbgtResponse {
  temperature: number;
  type_of_work: string;
  risk_assessment: string;
  flag_color: WbgtFlagColor | (string & {});
  Operational_Action_Plan: string;
}
