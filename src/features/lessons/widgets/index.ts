import type { ComponentType } from 'react';
import { AirCompositionChart } from './AirCompositionChart';
import type { LessonWidgetId } from './ids';
import { WindFormationDiagram } from './WindFormationDiagram';

/** Interactive lesson widgets, referenced by `{ "type": "interactive", "component": "<id>" }`. */
export const lessonWidgets: Record<LessonWidgetId, ComponentType> = {
  'air-composition-chart': AirCompositionChart,
  'wind-formation-diagram': WindFormationDiagram,
};
