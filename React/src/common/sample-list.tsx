import * as React from 'react';
 
import { KanbanSampleOrder } from '../kanban/config';
import { GanttSampleOrder } from '../gantt/config';
import { AIKanbanSampleOrder } from '../ai-kanban/config';
import { AIGanttSampleOrder } from '../ai-gantt/config';

export let samplesList: any = [
    {
        'name': 'Kanban', 'category': 'Smart AI Solutions', 'order': '01', 'path': 'ai-kanban', 'samples': AIKanbanSampleOrder
    },
    {
        'name': 'Gantt Chart', 'category': 'Smart AI Solutions', 'order': '01',  'path': 'ai-gantt', 'samples': AIGanttSampleOrder
    },
    {
        'name': 'Kanban', 'category': 'Data Visualization', 'order': '08', 'path': 'kanban', 'samples': KanbanSampleOrder, 'ftName': 'kanban'
    },
    {
        'name': 'Gantt Chart', 'category': 'Calendars', 'order': '02', 'type':'update', 'path': 'gantt', 'samples': GanttSampleOrder
    }
];
