
export interface StripeResource {
  [key: string]: any;
}

export interface StripeDataMap {
  [key: string]: StripeResource;
}

export interface AIInsight {
  explanation: string;
  useCases: string[];
  codeSample: string;
}
