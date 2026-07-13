export interface TimeSlot {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  timezone: string;
}

export type TemplateType = "email-formal" | "email-casual" | "slack" | "brief";

export interface TemplateOption {
  id: TemplateType;
  label: string;
  icon: string;
  description: string;
}

export interface QuickSlotState {
  slots: TimeSlot[];
  name: string;
  defaultTimezone: string;
  template: TemplateType;
}