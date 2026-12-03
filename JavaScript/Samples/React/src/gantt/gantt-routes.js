"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ganttCategory = exports.ganttRoutes = void 0;
var react_router_dom_1 = require("react-router-dom");
var React = require("react");
var overview_functional_1 = require("./overview-functional");
var default_functional_1 = require("./default-functional");
var loading_animation_functional_1 = require("./loading-animation-functional");
var local_data_functional_1 = require("./local-data-functional");
var remote_data_functional_1 = require("./remote-data-functional");
var self_reference_data_functional_1 = require("./self-reference-data-functional");
var reorder_functional_1 = require("./reorder-functional");
var resizing_functional_1 = require("./resizing-functional");
var frozen_column_functional_1 = require("./frozen-column-functional");
var column_menu_functional_1 = require("./column-menu-functional");
var show_hide_column_functional_1 = require("./show-hide-column-functional");
var wbs_column_functional_1 = require("./wbs-column-functional");
var serial_number_column_functional_1 = require("./serial-number-column-functional");
var timeline_functional_1 = require("./timeline-functional");
var zooming_functional_1 = require("./zooming-functional");
var sorting_functional_1 = require("./sorting-functional");
var sorting_api_functional_1 = require("./sorting-api-functional");
var filtering_functional_1 = require("./filtering-functional");
var advanced_filtering_functional_1 = require("./advanced-filtering-functional");
var default_editing_functional_1 = require("./default-editing-functional");
var dialog_editing_functional_1 = require("./dialog-editing-functional");
var context_menu_functional_1 = require("./context-menu-functional");
var drag_and_drop_functional_1 = require("./drag-and-drop-functional");
var undo_redo_functional_1 = require("./undo-redo-functional");
var work_week_functional_1 = require("./work-week-functional");
var holidays_functional_1 = require("./holidays-functional");
var working_time_range_functional_1 = require("./working-time-range-functional");
var timezone_functional_1 = require("./timezone-functional");
var event_markers_functional_1 = require("./event-markers-functional");
var indicators_functional_1 = require("./indicators-functional");
var task_calendar_functional_1 = require("./task-calendar-functional");
var taskMode_functional_1 = require("./taskMode-functional");
var split_tasks_functional_1 = require("./split-tasks-functional");
var constraints_functional_1 = require("./constraints-functional");
var unscheduled_task_functional_1 = require("./unscheduled-task-functional");
var dependency_types_functional_1 = require("./dependency-types-functional");
var dependency_offset_functional_1 = require("./dependency-offset-functional");
var resource_allocation_functional_1 = require("./resource-allocation-functional");
var resource_view_functional_1 = require("./resource-view-functional");
var resource_multi_taskbar_functional_1 = require("./resource-multi-taskbar-functional");
var critical_path_functional_1 = require("./critical-path-functional");
var baseline_functional_1 = require("./baseline-functional");
var taskbar_template_functional_1 = require("./taskbar-template-functional");
var timeline_template_functional_1 = require("./timeline-template-functional");
var tasklabel_template_functional_1 = require("./tasklabel-template-functional");
var tooltip_template_functional_1 = require("./tooltip-template-functional");
var toolbar_template_functional_1 = require("./toolbar-template-functional");
var column_template_functional_1 = require("./column-template-functional");
var header_template_functional_1 = require("./header-template-functional");
var baseline_template_functional_1 = require("./baseline-template-functional");
var virtual_scroll_functional_1 = require("./virtual-scroll-functional");
var render_optimization_functional_1 = require("./render-optimization-functional");
var infinite_timeline_scrolling_functional_1 = require("./infinite-timeline-scrolling-functional");
var load_on_demand_functional_1 = require("./load-on-demand-functional");
var exporting_functional_1 = require("./exporting-functional");
var advanced_exporting_functional_1 = require("./advanced-exporting-functional");
var selection_functional_1 = require("./selection-functional");
var checkbox_selection_functional_1 = require("./checkbox-selection-functional");
var grid_lines_functional_1 = require("./grid-lines-functional");
var events_functional_1 = require("./events-functional");
var keyboard_interactions_functional_1 = require("./keyboard-interactions-functional");
exports.ganttRoutes = (React.createElement(React.Fragment, null,
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/overview', Component: overview_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/default', Component: default_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/loading-animation', Component: loading_animation_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/local-data', Component: local_data_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/remote-data', Component: remote_data_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/self-reference-data', Component: self_reference_data_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/reorder', Component: reorder_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/resizing', Component: resizing_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/frozen-column', Component: frozen_column_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/column-menu', Component: column_menu_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/show-hide-column', Component: show_hide_column_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/wbs-column', Component: wbs_column_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/serial-number-column', Component: serial_number_column_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/timeline', Component: timeline_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/zooming', Component: zooming_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/sorting', Component: sorting_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/sorting-api', Component: sorting_api_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/filtering', Component: filtering_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/advanced-filtering', Component: advanced_filtering_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/default-editing', Component: default_editing_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/dialog-editing', Component: dialog_editing_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/context-menu', Component: context_menu_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/drag-and-drop', Component: drag_and_drop_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/undo-redo', Component: undo_redo_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/work-week', Component: work_week_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/holidays', Component: holidays_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/working-time-range', Component: working_time_range_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/timezone', Component: timezone_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/event-markers', Component: event_markers_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/indicators', Component: indicators_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/task-calendar', Component: task_calendar_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/taskMode', Component: taskMode_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/split-tasks', Component: split_tasks_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/constraints', Component: constraints_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/unscheduled-task', Component: unscheduled_task_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/dependency-types', Component: dependency_types_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/dependency-offset', Component: dependency_offset_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/resource-allocation', Component: resource_allocation_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/resource-view', Component: resource_view_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/resource-multi-taskbar', Component: resource_multi_taskbar_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/critical-path', Component: critical_path_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/baseline', Component: baseline_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/taskbar-template', Component: taskbar_template_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/timeline-template', Component: timeline_template_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/tasklabel-template', Component: tasklabel_template_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/tooltip-template', Component: tooltip_template_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/toolbar-template', Component: toolbar_template_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/column-template', Component: column_template_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/header-template', Component: header_template_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/baseline-template', Component: baseline_template_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/virtual-scroll', Component: virtual_scroll_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/render-optimization', Component: render_optimization_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/infinite-timeline-scrolling', Component: infinite_timeline_scrolling_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/load-on-demand', Component: load_on_demand_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/exporting', Component: exporting_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/advanced-exporting', Component: advanced_exporting_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/selection', Component: selection_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/checkbox-selection', Component: checkbox_selection_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/grid-lines', Component: grid_lines_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/events', Component: events_functional_1.default }),
    React.createElement(react_router_dom_1.Route, { path: '/:theme/gantt/keyboard-interactions', Component: keyboard_interactions_functional_1.default })));
exports.ganttCategory = { "overview": { "name": "Overview", "category": "Gantt Chart" }, "default": { "name": "Default Functionalities", "category": "Gantt Chart" }, "loading-animation": { "name": "Loading Animation", "category": "Gantt Chart" }, "local-data": { "name": "Local Data", "category": "Data Binding" }, "remote-data": { "name": "Remote Data", "category": "Data Binding" }, "self-reference-data": { "name": "Self Reference Data", "category": "Data Binding" }, "reorder": { "name": "Reorder", "category": "Columns" }, "resizing": { "name": "Resizing", "category": "Columns" }, "frozen-column": { "name": "Frozen Columns", "category": "Columns" }, "column-menu": { "name": "Column Menu", "category": "Columns" }, "show-hide-column": { "name": "Show or Hide Column", "category": "Columns" }, "wbs-column": { "name": "WBS Column", "category": "Columns" }, "serial-number-column": { "name": "Serial Number Column", "category": "Columns" }, "timeline": { "name": "Timeline API", "category": "Timeline" }, "zooming": { "name": "Zooming", "category": "Timeline" }, "sorting": { "name": "Default Sorting", "category": "Sorting" }, "sorting-api": { "name": "Sorting API", "category": "Sorting" }, "filtering": { "name": "Default Filtering", "category": "Filtering" }, "advanced-filtering": { "name": "Advanced Filtering", "category": "Filtering" }, "default-editing": { "name": "Default Editing", "category": "Editing" }, "dialog-editing": { "name": "Dialog Editing", "category": "Editing" }, "context-menu": { "name": "Context Menu", "category": "Editing" }, "drag-and-drop": { "name": "Row Drag and Drop", "category": "Miscellaneous" }, "undo-redo": { "name": "Undo Redo", "category": "Editing" }, "work-week": { "name": "Workweek", "category": "Project Calendar" }, "holidays": { "name": "Holidays", "category": "Project Calendar" }, "working-time-range": { "name": "Working Time Range", "category": "Project Calendar" }, "timezone": { "name": "Timezone", "category": "Project Calendar" }, "event-markers": { "name": "Event Markers", "category": "Project Calendar" }, "indicators": { "name": "Indicators", "category": "Project Calendar" }, "task-calendar": { "name": "Task Calendar", "category": "Project Calendar" }, "taskMode": { "name": "Task Scheduling Mode", "category": "Scheduling" }, "split-tasks": { "name": "Split Tasks", "category": "Scheduling" }, "constraints": { "name": "Constraints", "category": "Scheduling" }, "unscheduled-task": { "name": "Unscheduled Tasks", "category": "Miscellaneous" }, "dependency-types": { "name": "Dependency Types", "category": "Dependency" }, "dependency-offset": { "name": "Dependency Offset", "category": "Dependency" }, "resource-allocation": { "name": "Resource Allocation", "category": "Resource Management" }, "resource-view": { "name": "Resource View", "category": "Resource Management" }, "resource-multi-taskbar": { "name": "Resource Multi Taskbar", "category": "Resource Management" }, "critical-path": { "name": "Critical Path", "category": "Project Tracking" }, "baseline": { "name": "Baseline", "category": "Project Tracking" }, "taskbar-template": { "name": "Taskbar Template", "category": "Templates" }, "timeline-template": { "name": "Timeline Template", "category": "Templates" }, "tasklabel-template": { "name": "Task Label Template", "category": "Templates" }, "tooltip-template": { "name": "Tooltip Template", "category": "Templates" }, "toolbar-template": { "name": "Toolbar Template", "category": "Templates" }, "column-template": { "name": "Column Template", "category": "Templates" }, "header-template": { "name": "Header Template", "category": "Templates" }, "baseline-template": { "name": "Baseline Template", "category": "Templates" }, "virtual-scroll": { "name": "Virtual Scroll", "category": "Performance" }, "render-optimization": { "name": "Render Optimization", "category": "Performance" }, "infinite-timeline-scrolling": { "name": "Infinite Timeline Scrolling", "category": "Performance" }, "load-on-demand": { "name": "Big Data Set", "category": "Performance" }, "exporting": { "name": "Default Exporting", "category": "Exporting" }, "advanced-exporting": { "name": "Advanced Exporting", "category": "Exporting" }, "selection": { "name": "Default Selection", "category": "Selection" }, "checkbox-selection": { "name": "Checkbox Selection", "category": "Selection" }, "grid-lines": { "name": "Gridlines", "category": "Miscellaneous" }, "events": { "name": "Events", "category": "Miscellaneous" }, "keyboard-interactions": { "name": "Keyboard Navigation", "category": "Miscellaneous" }, "defaultSample": "gantt/overview" };
