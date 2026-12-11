/** Ids accepted in lesson `interactive` blocks (checked by validate:content). */
export const LESSON_WIDGET_IDS = ['air-composition-chart', 'wind-formation-diagram'] as const;
export type LessonWidgetId = (typeof LESSON_WIDGET_IDS)[number];
