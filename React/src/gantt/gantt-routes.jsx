import { Route } from 'react-router-dom';
import * as React from 'react';
import Overview from './overview-functional';
import Default from './default-functional';
import LoadingAnimation from './loading-animation-functional';
import LocalData from './local-data-functional';
import RemoteData from './remote-data-functional';
import SelfReferenceData from './self-reference-data-functional';
import ReorderColumn from './reorder-functional';
import Resizing from './resizing-functional';
import FrozenColumns from './frozen-column-functional';
import GanttColumnMenu from './column-menu-functional';
import ShowHideColumn from './show-hide-column-functional';
import EnableWbs from './wbs-column-functional';
import EnableSerialNumber from './serial-number-column-functional';
import Timeline from './timeline-functional';
import Zooming from './zooming-functional';
import Sorting from './sorting-functional';
import SortingAPI from './sorting-api-functional';
import Filtering from './filtering-functional';
import AdvancedFiltering from './advanced-filtering-functional';
import Editing from './default-editing-functional';
import GanttDialogEditing from './dialog-editing-functional';
import ContextMenuItem from './context-menu-functional';
import DragAndDrop from './drag-and-drop-functional';
import UndoRedo from './undo-redo-functional';
import WorkWeek from './work-week-functional';
import Holidays from './holidays-functional';
import WorkingTimeRange from './working-time-range-functional';
import Timezone from './timezone-functional';
import EventMarkers from './event-markers-functional';
import Indicators from './indicators-functional';
import TaskCalendar from './task-calendar-functional';
import TaskMode from './taskMode-functional';
import SplitTasks from './split-tasks-functional';
import Constraints from './constraints-functional';
import UnscheduledTask from './unscheduled-task-functional';
import DependencyTypes from './dependency-types-functional';
import DependencyOffset from './dependency-offset-functional';
import ResourceAllocation from './resource-allocation-functional';
import ResourceView from './resource-view-functional';
import ResourceMultiTaskbar from './resource-multi-taskbar-functional';
import Critical from './critical-path-functional';
import Baseline from './baseline-functional';
import Taskbar from './taskbar-template-functional';
import TimelineTemplate from './timeline-template-functional';
import TasklabelTemplate from './tasklabel-template-functional';
import TooltipTemplate from './tooltip-template-functional';
import ToolbarTemplate from './toolbar-template-functional';
import ColumnTemplate from './column-template-functional';
import HeaderTemplate from './header-template-functional';
import BaselineTemplate from './baseline-template-functional';
import Virtualscroll from './virtual-scroll-functional';
import RenderOptimization from './render-optimization-functional';
import InfiniteTimelineScrolling from './infinite-timeline-scrolling-functional';
import LoadOnDemand from './load-on-demand-functional';
import Exporting from './exporting-functional';
import AdvancedExporting from './advanced-exporting-functional';
import GanttSelection from './selection-functional';
import GanttCheckBoxSelection from './checkbox-selection-functional';
import GridLines from './grid-lines-functional';
import Events from './events-functional';
import KeyboardInteraction from './keyboard-interactions-functional';
export const ganttRoutes = (<>
         <Route path='/:theme/gantt/overview' Component={Overview}/>
         <Route path='/:theme/gantt/default' Component={Default}/>
         <Route path='/:theme/gantt/loading-animation' Component={LoadingAnimation}/>
         <Route path='/:theme/gantt/local-data' Component={LocalData}/>
         <Route path='/:theme/gantt/remote-data' Component={RemoteData}/>
         <Route path='/:theme/gantt/self-reference-data' Component={SelfReferenceData}/>
         <Route path='/:theme/gantt/reorder' Component={ReorderColumn}/>
         <Route path='/:theme/gantt/resizing' Component={Resizing}/>
         <Route path='/:theme/gantt/frozen-column' Component={FrozenColumns}/>
         <Route path='/:theme/gantt/column-menu' Component={GanttColumnMenu}/>
         <Route path='/:theme/gantt/show-hide-column' Component={ShowHideColumn}/>
         <Route path='/:theme/gantt/wbs-column' Component={EnableWbs}/>
         <Route path='/:theme/gantt/serial-number-column' Component={EnableSerialNumber}/>
         <Route path='/:theme/gantt/timeline' Component={Timeline}/>
         <Route path='/:theme/gantt/zooming' Component={Zooming}/>
         <Route path='/:theme/gantt/sorting' Component={Sorting}/>
         <Route path='/:theme/gantt/sorting-api' Component={SortingAPI}/>
         <Route path='/:theme/gantt/filtering' Component={Filtering}/>
         <Route path='/:theme/gantt/advanced-filtering' Component={AdvancedFiltering}/>
         <Route path='/:theme/gantt/default-editing' Component={Editing}/>
         <Route path='/:theme/gantt/dialog-editing' Component={GanttDialogEditing}/>
         <Route path='/:theme/gantt/context-menu' Component={ContextMenuItem}/>
         <Route path='/:theme/gantt/drag-and-drop' Component={DragAndDrop}/>
         <Route path='/:theme/gantt/undo-redo' Component={UndoRedo}/>
         <Route path='/:theme/gantt/work-week' Component={WorkWeek}/>
         <Route path='/:theme/gantt/holidays' Component={Holidays}/>
         <Route path='/:theme/gantt/working-time-range' Component={WorkingTimeRange}/>
         <Route path='/:theme/gantt/timezone' Component={Timezone}/>
         <Route path='/:theme/gantt/event-markers' Component={EventMarkers}/>
         <Route path='/:theme/gantt/indicators' Component={Indicators}/>
         <Route path='/:theme/gantt/task-calendar' Component={TaskCalendar}/>
         <Route path='/:theme/gantt/taskMode' Component={TaskMode}/>
         <Route path='/:theme/gantt/split-tasks' Component={SplitTasks}/>
         <Route path='/:theme/gantt/constraints' Component={Constraints}/>
         <Route path='/:theme/gantt/unscheduled-task' Component={UnscheduledTask}/>
         <Route path='/:theme/gantt/dependency-types' Component={DependencyTypes}/>
         <Route path='/:theme/gantt/dependency-offset' Component={DependencyOffset}/>
         <Route path='/:theme/gantt/resource-allocation' Component={ResourceAllocation}/>
         <Route path='/:theme/gantt/resource-view' Component={ResourceView}/>
         <Route path='/:theme/gantt/resource-multi-taskbar' Component={ResourceMultiTaskbar}/>
         <Route path='/:theme/gantt/critical-path' Component={Critical}/>
         <Route path='/:theme/gantt/baseline' Component={Baseline}/>
         <Route path='/:theme/gantt/taskbar-template' Component={Taskbar}/>
         <Route path='/:theme/gantt/timeline-template' Component={TimelineTemplate}/>
         <Route path='/:theme/gantt/tasklabel-template' Component={TasklabelTemplate}/>
         <Route path='/:theme/gantt/tooltip-template' Component={TooltipTemplate}/>
         <Route path='/:theme/gantt/toolbar-template' Component={ToolbarTemplate}/>
         <Route path='/:theme/gantt/column-template' Component={ColumnTemplate}/>
         <Route path='/:theme/gantt/header-template' Component={HeaderTemplate}/>
         <Route path='/:theme/gantt/baseline-template' Component={BaselineTemplate}/>
         <Route path='/:theme/gantt/virtual-scroll' Component={Virtualscroll}/>
         <Route path='/:theme/gantt/render-optimization' Component={RenderOptimization}/>
         <Route path='/:theme/gantt/infinite-timeline-scrolling' Component={InfiniteTimelineScrolling}/>
         <Route path='/:theme/gantt/load-on-demand' Component={LoadOnDemand}/>
         <Route path='/:theme/gantt/exporting' Component={Exporting}/>
         <Route path='/:theme/gantt/advanced-exporting' Component={AdvancedExporting}/>
         <Route path='/:theme/gantt/selection' Component={GanttSelection}/>
         <Route path='/:theme/gantt/checkbox-selection' Component={GanttCheckBoxSelection}/>
         <Route path='/:theme/gantt/grid-lines' Component={GridLines}/>
         <Route path='/:theme/gantt/events' Component={Events}/>
         <Route path='/:theme/gantt/keyboard-interactions' Component={KeyboardInteraction}/>

    </>);
export const ganttCategory = { "overview": { "name": "Overview", "category": "Gantt Chart" }, "default": { "name": "Default Functionalities", "category": "Gantt Chart" }, "loading-animation": { "name": "Loading Animation", "category": "Gantt Chart" }, "local-data": { "name": "Local Data", "category": "Data Binding" }, "remote-data": { "name": "Remote Data", "category": "Data Binding" }, "self-reference-data": { "name": "Self Reference Data", "category": "Data Binding" }, "reorder": { "name": "Reorder", "category": "Columns" }, "resizing": { "name": "Resizing", "category": "Columns" }, "frozen-column": { "name": "Frozen Columns", "category": "Columns" }, "column-menu": { "name": "Column Menu", "category": "Columns" }, "show-hide-column": { "name": "Show or Hide Column", "category": "Columns" }, "wbs-column": { "name": "WBS Column", "category": "Columns" }, "serial-number-column": { "name": "Serial Number Column", "category": "Columns" }, "timeline": { "name": "Timeline API", "category": "Timeline" }, "zooming": { "name": "Zooming", "category": "Timeline" }, "sorting": { "name": "Default Sorting", "category": "Sorting" }, "sorting-api": { "name": "Sorting API", "category": "Sorting" }, "filtering": { "name": "Default Filtering", "category": "Filtering" }, "advanced-filtering": { "name": "Advanced Filtering", "category": "Filtering" }, "default-editing": { "name": "Default Editing", "category": "Editing" }, "dialog-editing": { "name": "Dialog Editing", "category": "Editing" }, "context-menu": { "name": "Context Menu", "category": "Editing" }, "drag-and-drop": { "name": "Row Drag and Drop", "category": "Miscellaneous" }, "undo-redo": { "name": "Undo Redo", "category": "Editing" }, "work-week": { "name": "Workweek", "category": "Project Calendar" }, "holidays": { "name": "Holidays", "category": "Project Calendar" }, "working-time-range": { "name": "Working Time Range", "category": "Project Calendar" }, "timezone": { "name": "Timezone", "category": "Project Calendar" }, "event-markers": { "name": "Event Markers", "category": "Project Calendar" }, "indicators": { "name": "Indicators", "category": "Project Calendar" }, "task-calendar": { "name": "Task Calendar", "category": "Project Calendar" }, "taskMode": { "name": "Task Scheduling Mode", "category": "Scheduling" }, "split-tasks": { "name": "Split Tasks", "category": "Scheduling" }, "constraints": { "name": "Constraints", "category": "Scheduling" }, "unscheduled-task": { "name": "Unscheduled Tasks", "category": "Miscellaneous" }, "dependency-types": { "name": "Dependency Types", "category": "Dependency" }, "dependency-offset": { "name": "Dependency Offset", "category": "Dependency" }, "resource-allocation": { "name": "Resource Allocation", "category": "Resource Management" }, "resource-view": { "name": "Resource View", "category": "Resource Management" }, "resource-multi-taskbar": { "name": "Resource Multi Taskbar", "category": "Resource Management" }, "critical-path": { "name": "Critical Path", "category": "Project Tracking" }, "baseline": { "name": "Baseline", "category": "Project Tracking" }, "taskbar-template": { "name": "Taskbar Template", "category": "Templates" }, "timeline-template": { "name": "Timeline Template", "category": "Templates" }, "tasklabel-template": { "name": "Task Label Template", "category": "Templates" }, "tooltip-template": { "name": "Tooltip Template", "category": "Templates" }, "toolbar-template": { "name": "Toolbar Template", "category": "Templates" }, "column-template": { "name": "Column Template", "category": "Templates" }, "header-template": { "name": "Header Template", "category": "Templates" }, "baseline-template": { "name": "Baseline Template", "category": "Templates" }, "virtual-scroll": { "name": "Virtual Scroll", "category": "Performance" }, "render-optimization": { "name": "Render Optimization", "category": "Performance" }, "infinite-timeline-scrolling": { "name": "Infinite Timeline Scrolling", "category": "Performance" }, "load-on-demand": { "name": "Big Data Set", "category": "Performance" }, "exporting": { "name": "Default Exporting", "category": "Exporting" }, "advanced-exporting": { "name": "Advanced Exporting", "category": "Exporting" }, "selection": { "name": "Default Selection", "category": "Selection" }, "checkbox-selection": { "name": "Checkbox Selection", "category": "Selection" }, "grid-lines": { "name": "Gridlines", "category": "Miscellaneous" }, "events": { "name": "Events", "category": "Miscellaneous" }, "keyboard-interactions": { "name": "Keyboard Navigation", "category": "Miscellaneous" }, "defaultSample": "gantt/overview" };
