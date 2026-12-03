"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.samplesList = void 0;
var config_1 = require("../kanban/config");
var config_2 = require("../gantt/config");
var config_3 = require("../ai-kanban/config");
var config_4 = require("../ai-gantt/config");
exports.samplesList = [
    {
        'name': 'Kanban', 'category': 'Smart AI Solutions', 'order': '01', 'path': 'ai-kanban', 'samples': config_3.AIKanbanSampleOrder
    },
    {
        'name': 'Gantt Chart', 'category': 'Smart AI Solutions', 'order': '01', 'path': 'ai-gantt', 'samples': config_4.AIGanttSampleOrder
    },
    {
        'name': 'Kanban', 'category': 'Data Visualization', 'order': '08', 'path': 'kanban', 'samples': config_1.KanbanSampleOrder, 'ftName': 'kanban'
    },
    {
        'name': 'Gantt Chart', 'category': 'Calendars', 'order': '02', 'type': 'update', 'path': 'gantt', 'samples': config_2.GanttSampleOrder
    }
];
