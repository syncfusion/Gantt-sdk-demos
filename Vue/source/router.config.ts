import GanttCharttaskprioritizer from './ai-gantt/task-prioritizer.vue'; 
import GanttChartprogresspredictor from './ai-gantt/progress-predictor.vue'; 
import GanttChartresourcemanager from './ai-gantt/resource-manager.vue'; 
import Kanbansentimentanalysis from './ai-kanban/sentiment-analysis.vue'; 
import GanttChartoverview from './gantt/overview.vue'; 
import GanttChartdefault from './gantt/default.vue'; 
import GanttChartloadinganimation from './gantt/loading-animation.vue'; 
import GanttChartlocaldata from './gantt/local-data.vue'; 
import GanttChartremotedata from './gantt/remote-data.vue'; 
import GanttChartselfreferencedata from './gantt/self-reference-data.vue'; 
import GanttChartreorder from './gantt/reorder.vue'; 
import GanttChartresizing from './gantt/resizing.vue'; 
import GanttChartfrozencolumn from './gantt/frozen-column.vue'; 
import GanttChartcolumnmenu from './gantt/column-menu.vue'; 
import GanttChartshowhide from './gantt/showhide.vue'; 
import GanttChartwbscolumn from './gantt/wbs-column.vue'; 
import GanttChartserialnumbercolumn from './gantt/serial-number-column.vue'; 
import GanttCharttimeline from './gantt/timeline.vue'; 
import GanttChartzooming from './gantt/zooming.vue'; 
import GanttChartsorting from './gantt/sorting.vue'; 
import GanttChartsortingapi from './gantt/sorting-api.vue'; 
import GanttChartfiltering from './gantt/filtering.vue'; 
import GanttChartadvancedfiltering from './gantt/advanced-filtering.vue'; 
import GanttChartdefaultediting from './gantt/default-editing.vue'; 
import GanttChartdialogediting from './gantt/dialog-editing.vue'; 
import GanttChartcontextmenu from './gantt/context-menu.vue'; 
import GanttChartdraganddrop from './gantt/drag-and-drop.vue'; 
import GanttChartundoredo from './gantt/undo-redo.vue'; 
import GanttChartworkweek from './gantt/work-week.vue'; 
import GanttChartholidays from './gantt/holidays.vue'; 
import GanttChartworkingtimerange from './gantt/working-time-range.vue'; 
import GanttCharttimezone from './gantt/timezone.vue'; 
import GanttCharteventmarkers from './gantt/event-markers.vue'; 
import GanttChartindicators from './gantt/indicators.vue'; 
import GanttCharttaskcalendar from './gantt/task-calendar.vue'; 
import GanttCharttaskMode from './gantt/taskMode.vue'; 
import GanttChartsplittasks from './gantt/split-tasks.vue'; 
import GanttChartconstraints from './gantt/constraints.vue'; 
import GanttChartunscheduledtask from './gantt/unscheduled-task.vue'; 
import GanttChartdependencytypes from './gantt/dependency-types.vue'; 
import GanttChartdependencyoffset from './gantt/dependency-offset.vue'; 
import GanttChartcriticalpath from './gantt/critical-path.vue'; 
import GanttChartbaseline from './gantt/baseline.vue'; 
import GanttChartresourceallocation from './gantt/resource-allocation.vue'; 
import GanttChartresourceview from './gantt/resource-view.vue'; 
import GanttChartresourcemultitaskbar from './gantt/resource-multi-taskbar.vue'; 
import GanttCharttaskbartemplate from './gantt/taskbar-template.vue'; 
import GanttCharttimelinetemplate from './gantt/timeline-template.vue'; 
import GanttCharttasklabeltemplate from './gantt/tasklabel-template.vue'; 
import GanttCharttooltiptemplate from './gantt/tooltip-template.vue'; 
import GanttCharttoolbartemplate from './gantt/toolbar-template.vue'; 
import GanttChartcolumntemplate from './gantt/column-template.vue'; 
import GanttChartheadertemplate from './gantt/header-template.vue'; 
import GanttChartbaselinetemplate from './gantt/baseline-template.vue'; 
import GanttChartvirtualscroll from './gantt/virtual-scroll.vue'; 
import GanttChartrenderoptimization from './gantt/render-optimization.vue'; 
import GanttChartinfinitetimelinescrolling from './gantt/infinite-timeline-scrolling.vue'; 
import GanttChartloadondemand from './gantt/load-on-demand.vue'; 
import GanttChartexporting from './gantt/exporting.vue'; 
import GanttChartadvancedexporting from './gantt/advanced-exporting.vue'; 
import GanttChartselection from './gantt/selection.vue'; 
import GanttChartcheckboxselection from './gantt/checkbox-selection.vue'; 
import GanttChartgridlines from './gantt/grid-lines.vue'; 
import GanttChartevents from './gantt/events.vue'; 
import GanttChartkeyboardinteractions from './gantt/keyboard-interactions.vue'; 
import Kanbanoverview from './kanban/overview.vue'; 
import Kanbandefault from './kanban/default.vue'; 
import Kanbanswimlane from './kanban/swimlane.vue'; 
import Kanbanworkflow from './kanban/workflow.vue'; 
import Kanbanstackedheader from './kanban/stacked-header.vue'; 
import Kanbandialogediting from './kanban/dialog-editing.vue'; 
import Kanbansearchfilter from './kanban/search-filter.vue'; 
import Kanbansorting from './kanban/sorting.vue'; 
import Kanbanvirtualscrolling from './kanban/virtual-scrolling.vue'; 
import Kanbanlocaldata from './kanban/local-data.vue'; 
import Kanbanremotedata from './kanban/remote-data.vue'; 
import Kanbanheadertemplate from './kanban/header-template.vue'; 
import Kanbanswimlanetemplate from './kanban/swimlane-template.vue'; 
import Kanbancardtemplate from './kanban/card-template.vue'; 
import Kanbantooltiptemplate from './kanban/tooltip-template.vue'; 
import Kanbantogglecolumns from './kanban/toggle-columns.vue'; 
import Kanbanshowhide from './kanban/show-hide.vue'; 
import Kanbancolumnrearrangement from './kanban/column-rearrangement.vue'; 
import Kanbanwipvalidation from './kanban/wip-validation.vue'; 
import Kanbanapi from './kanban/api.vue'; 
import Kanbanevents from './kanban/events.vue'; 
export default [{path: '/', redirect: '/tailwind3/gantt/default'},{ path: '/:theme/ai-gantt/task-prioritizer.html', component: GanttCharttaskprioritizer, meta: {"eCompName":"Gantt Chart","eSampleName":"Smart Task Prioritizer","eCategoryName":"Gantt Chart"} }
,{ path: '/:theme/ai-gantt/progress-predictor.html', component: GanttChartprogresspredictor, meta: {"eCompName":"Gantt Chart","eSampleName":"Smart Progress Predictor","eCategoryName":"Gantt Chart"} }
,{ path: '/:theme/ai-gantt/resource-manager.html', component: GanttChartresourcemanager, meta: {"eCompName":"Gantt Chart","eSampleName":"Smart Resource Allocation","eCategoryName":"Gantt Chart"} }
,{ path: '/:theme/ai-kanban/sentiment-analysis.html', component: Kanbansentimentanalysis, meta: {"eCompName":"Kanban","eSampleName":"Sentiment Analysis","eCategoryName":"Kanban"} }
,{ path: '/:theme/gantt/overview.html', component: GanttChartoverview, meta: {"eCompName":"Gantt Chart","eSampleName":"Overview","eCategoryName":"Gantt Chart"} }
,{ path: '/:theme/gantt/default.html', component: GanttChartdefault, meta: {"eCompName":"Gantt Chart","eSampleName":"Default Functionalities","eCategoryName":"Gantt Chart"} }
,{ path: '/:theme/gantt/loading-animation.html', component: GanttChartloadinganimation, meta: {"eCompName":"Gantt Chart","eSampleName":"Loading Animation","eCategoryName":"Gantt Chart"} }
,{ path: '/:theme/gantt/local-data.html', component: GanttChartlocaldata, meta: {"eCompName":"Gantt Chart","eSampleName":"Local Data","eCategoryName":"Data Binding"} }
,{ path: '/:theme/gantt/remote-data.html', component: GanttChartremotedata, meta: {"eCompName":"Gantt Chart","eSampleName":"Remote Data","eCategoryName":"Data Binding"} }
,{ path: '/:theme/gantt/self-reference-data.html', component: GanttChartselfreferencedata, meta: {"eCompName":"Gantt Chart","eSampleName":"Self Reference Data","eCategoryName":"Data Binding"} }
,{ path: '/:theme/gantt/reorder.html', component: GanttChartreorder, meta: {"eCompName":"Gantt Chart","eSampleName":"Reorder","eCategoryName":"Columns"} }
,{ path: '/:theme/gantt/resizing.html', component: GanttChartresizing, meta: {"eCompName":"Gantt Chart","eSampleName":"Resizing","eCategoryName":"Columns"} }
,{ path: '/:theme/gantt/frozen-column.html', component: GanttChartfrozencolumn, meta: {"eCompName":"Gantt Chart","eSampleName":"Frozen Columns","eCategoryName":"Columns"} }
,{ path: '/:theme/gantt/column-menu.html', component: GanttChartcolumnmenu, meta: {"eCompName":"Gantt Chart","eSampleName":"Column Menu","eCategoryName":"Columns"} }
,{ path: '/:theme/gantt/showhide.html', component: GanttChartshowhide, meta: {"eCompName":"Gantt Chart","eSampleName":"Show or Hide Column","eCategoryName":"Columns"} }
,{ path: '/:theme/gantt/wbs-column.html', component: GanttChartwbscolumn, meta: {"eCompName":"Gantt Chart","eSampleName":"WBS Column","eCategoryName":"Columns"} }
,{ path: '/:theme/gantt/serial-number-column.html', component: GanttChartserialnumbercolumn, meta: {"eCompName":"Gantt Chart","eSampleName":"Serial Number Column","eCategoryName":"Columns"} }
,{ path: '/:theme/gantt/timeline.html', component: GanttCharttimeline, meta: {"eCompName":"Gantt Chart","eSampleName":"Timeline API","eCategoryName":"Timeline"} }
,{ path: '/:theme/gantt/zooming.html', component: GanttChartzooming, meta: {"eCompName":"Gantt Chart","eSampleName":"Zooming","eCategoryName":"Timeline"} }
,{ path: '/:theme/gantt/sorting.html', component: GanttChartsorting, meta: {"eCompName":"Gantt Chart","eSampleName":"Default Sorting","eCategoryName":"Sorting"} }
,{ path: '/:theme/gantt/sorting-api.html', component: GanttChartsortingapi, meta: {"eCompName":"Gantt Chart","eSampleName":"Sorting API","eCategoryName":"Sorting"} }
,{ path: '/:theme/gantt/filtering.html', component: GanttChartfiltering, meta: {"eCompName":"Gantt Chart","eSampleName":"Default Filtering","eCategoryName":"Filtering"} }
,{ path: '/:theme/gantt/advanced-filtering.html', component: GanttChartadvancedfiltering, meta: {"eCompName":"Gantt Chart","eSampleName":"Advanced Filtering","eCategoryName":"Filtering"} }
,{ path: '/:theme/gantt/default-editing.html', component: GanttChartdefaultediting, meta: {"eCompName":"Gantt Chart","eSampleName":"Default Editing","eCategoryName":"Editing"} }
,{ path: '/:theme/gantt/dialog-editing.html', component: GanttChartdialogediting, meta: {"eCompName":"Gantt Chart","eSampleName":"Dialog Editing","eCategoryName":"Editing"} }
,{ path: '/:theme/gantt/context-menu.html', component: GanttChartcontextmenu, meta: {"eCompName":"Gantt Chart","eSampleName":"Context Menu","eCategoryName":"Editing"} }
,{ path: '/:theme/gantt/drag-and-drop.html', component: GanttChartdraganddrop, meta: {"eCompName":"Gantt Chart","eSampleName":"Row Drag and Drop","eCategoryName":"Editing"} }
,{ path: '/:theme/gantt/undo-redo.html', component: GanttChartundoredo, meta: {"eCompName":"Gantt Chart","eSampleName":"Undo Redo","eCategoryName":"Editing"} }
,{ path: '/:theme/gantt/work-week.html', component: GanttChartworkweek, meta: {"eCompName":"Gantt Chart","eSampleName":"Workweek","eCategoryName":"Project Calendar"} }
,{ path: '/:theme/gantt/holidays.html', component: GanttChartholidays, meta: {"eCompName":"Gantt Chart","eSampleName":"Holidays","eCategoryName":"Project Calendar"} }
,{ path: '/:theme/gantt/working-time-range.html', component: GanttChartworkingtimerange, meta: {"eCompName":"Gantt Chart","eSampleName":"Working Time Range","eCategoryName":"Project Calendar"} }
,{ path: '/:theme/gantt/timezone.html', component: GanttCharttimezone, meta: {"eCompName":"Gantt Chart","eSampleName":"Timezone","eCategoryName":"Project Calendar"} }
,{ path: '/:theme/gantt/event-markers.html', component: GanttCharteventmarkers, meta: {"eCompName":"Gantt Chart","eSampleName":"Event Markers","eCategoryName":"Project Calendar"} }
,{ path: '/:theme/gantt/indicators.html', component: GanttChartindicators, meta: {"eCompName":"Gantt Chart","eSampleName":"Indicators","eCategoryName":"Project Calendar"} }
,{ path: '/:theme/gantt/task-calendar.html', component: GanttCharttaskcalendar, meta: {"eCompName":"Gantt Chart","eSampleName":"Task Calendar","eCategoryName":"Project Calendar"} }
,{ path: '/:theme/gantt/taskMode.html', component: GanttCharttaskMode, meta: {"eCompName":"Gantt Chart","eSampleName":"Task Scheduling Mode","eCategoryName":"Scheduling"} }
,{ path: '/:theme/gantt/split-tasks.html', component: GanttChartsplittasks, meta: {"eCompName":"Gantt Chart","eSampleName":"Split Tasks","eCategoryName":"Scheduling"} }
,{ path: '/:theme/gantt/constraints.html', component: GanttChartconstraints, meta: {"eCompName":"Gantt Chart","eSampleName":"Constraints","eCategoryName":"Scheduling"} }
,{ path: '/:theme/gantt/unscheduled-task.html', component: GanttChartunscheduledtask, meta: {"eCompName":"Gantt Chart","eSampleName":"Unscheduled Tasks","eCategoryName":"Scheduling"} }
,{ path: '/:theme/gantt/dependency-types.html', component: GanttChartdependencytypes, meta: {"eCompName":"Gantt Chart","eSampleName":"Dependency Types","eCategoryName":"Dependency"} }
,{ path: '/:theme/gantt/dependency-offset.html', component: GanttChartdependencyoffset, meta: {"eCompName":"Gantt Chart","eSampleName":"Dependency Offset","eCategoryName":"Dependency"} }
,{ path: '/:theme/gantt/critical-path.html', component: GanttChartcriticalpath, meta: {"eCompName":"Gantt Chart","eSampleName":"Critical Path","eCategoryName":"Project Tracking"} }
,{ path: '/:theme/gantt/baseline.html', component: GanttChartbaseline, meta: {"eCompName":"Gantt Chart","eSampleName":"Baseline","eCategoryName":"Project Tracking"} }
,{ path: '/:theme/gantt/resource-allocation.html', component: GanttChartresourceallocation, meta: {"eCompName":"Gantt Chart","eSampleName":"Resource Allocation","eCategoryName":"Resource Management"} }
,{ path: '/:theme/gantt/resource-view.html', component: GanttChartresourceview, meta: {"eCompName":"Gantt Chart","eSampleName":"Resource View","eCategoryName":"Resource Management"} }
,{ path: '/:theme/gantt/resource-multi-taskbar.html', component: GanttChartresourcemultitaskbar, meta: {"eCompName":"Gantt Chart","eSampleName":"Resource Multi Taskbar","eCategoryName":"Resource Management"} }
,{ path: '/:theme/gantt/taskbar-template.html', component: GanttCharttaskbartemplate, meta: {"eCompName":"Gantt Chart","eSampleName":"Taskbar Template","eCategoryName":"Templates"} }
,{ path: '/:theme/gantt/timeline-template.html', component: GanttCharttimelinetemplate, meta: {"eCompName":"Gantt Chart","eSampleName":"Timeline Template","eCategoryName":"Templates"} }
,{ path: '/:theme/gantt/tasklabel-template.html', component: GanttCharttasklabeltemplate, meta: {"eCompName":"Gantt Chart","eSampleName":"Task Label Template","eCategoryName":"Templates"} }
,{ path: '/:theme/gantt/tooltip-template.html', component: GanttCharttooltiptemplate, meta: {"eCompName":"Gantt Chart","eSampleName":"Tooltip Template","eCategoryName":"Templates"} }
,{ path: '/:theme/gantt/toolbar-template.html', component: GanttCharttoolbartemplate, meta: {"eCompName":"Gantt Chart","eSampleName":"Toolbar Template","eCategoryName":"Templates"} }
,{ path: '/:theme/gantt/column-template.html', component: GanttChartcolumntemplate, meta: {"eCompName":"Gantt Chart","eSampleName":"Column Template","eCategoryName":"Templates"} }
,{ path: '/:theme/gantt/header-template.html', component: GanttChartheadertemplate, meta: {"eCompName":"Gantt Chart","eSampleName":"Header Template","eCategoryName":"Templates"} }
,{ path: '/:theme/gantt/baseline-template.html', component: GanttChartbaselinetemplate, meta: {"eCompName":"Gantt Chart","eSampleName":"Baseline Template","eCategoryName":"Templates"} }
,{ path: '/:theme/gantt/virtual-scroll.html', component: GanttChartvirtualscroll, meta: {"eCompName":"Gantt Chart","eSampleName":"Virtual Scrolling","eCategoryName":"Performance"} }
,{ path: '/:theme/gantt/render-optimization.html', component: GanttChartrenderoptimization, meta: {"eCompName":"Gantt Chart","eSampleName":"Render Optimization","eCategoryName":"Performance"} }
,{ path: '/:theme/gantt/infinite-timeline-scrolling.html', component: GanttChartinfinitetimelinescrolling, meta: {"eCompName":"Gantt Chart","eSampleName":"Infinite Timeline Scrolling","eCategoryName":"Performance"} }
,{ path: '/:theme/gantt/load-on-demand.html', component: GanttChartloadondemand, meta: {"eCompName":"Gantt Chart","eSampleName":"Big Data Set","eCategoryName":"Performance"} }
,{ path: '/:theme/gantt/exporting.html', component: GanttChartexporting, meta: {"eCompName":"Gantt Chart","eSampleName":"Default Exporting","eCategoryName":"Exporting"} }
,{ path: '/:theme/gantt/advanced-exporting.html', component: GanttChartadvancedexporting, meta: {"eCompName":"Gantt Chart","eSampleName":"Advanced Exporting","eCategoryName":"Exporting"} }
,{ path: '/:theme/gantt/selection.html', component: GanttChartselection, meta: {"eCompName":"Gantt Chart","eSampleName":"Default Selection","eCategoryName":"Selection"} }
,{ path: '/:theme/gantt/checkbox-selection.html', component: GanttChartcheckboxselection, meta: {"eCompName":"Gantt Chart","eSampleName":"Checkbox Selection","eCategoryName":"Selection"} }
,{ path: '/:theme/gantt/grid-lines.html', component: GanttChartgridlines, meta: {"eCompName":"Gantt Chart","eSampleName":"Gridlines","eCategoryName":"Miscellaneous"} }
,{ path: '/:theme/gantt/events.html', component: GanttChartevents, meta: {"eCompName":"Gantt Chart","eSampleName":"Events","eCategoryName":"Miscellaneous"} }
,{ path: '/:theme/gantt/keyboard-interactions.html', component: GanttChartkeyboardinteractions, meta: {"eCompName":"Gantt Chart","eSampleName":"Keyboard Navigation","eCategoryName":"Miscellaneous"} }
,{ path: '/:theme/kanban/overview.html', component: Kanbanoverview, meta: {"eCompName":"Kanban","eSampleName":"Overview","eCategoryName":"Kanban"} }
,{ path: '/:theme/kanban/default.html', component: Kanbandefault, meta: {"eCompName":"Kanban","eSampleName":"Default Functionalities","eCategoryName":"Kanban"} }
,{ path: '/:theme/kanban/swimlane.html', component: Kanbanswimlane, meta: {"eCompName":"Kanban","eSampleName":"Swimlane","eCategoryName":"Kanban"} }
,{ path: '/:theme/kanban/workflow.html', component: Kanbanworkflow, meta: {"eCompName":"Kanban","eSampleName":"Workflow","eCategoryName":"Kanban"} }
,{ path: '/:theme/kanban/stacked-header.html', component: Kanbanstackedheader, meta: {"eCompName":"Kanban","eSampleName":"Stacked Header","eCategoryName":"Kanban"} }
,{ path: '/:theme/kanban/dialog-editing.html', component: Kanbandialogediting, meta: {"eCompName":"Kanban","eSampleName":"Dialog Editing","eCategoryName":"Kanban"} }
,{ path: '/:theme/kanban/search-filter.html', component: Kanbansearchfilter, meta: {"eCompName":"Kanban","eSampleName":"Search and Filter Cards","eCategoryName":"Kanban"} }
,{ path: '/:theme/kanban/sorting.html', component: Kanbansorting, meta: {"eCompName":"Kanban","eSampleName":"Sorting Cards","eCategoryName":"Kanban"} }
,{ path: '/:theme/kanban/virtual-scrolling.html', component: Kanbanvirtualscrolling, meta: {"eCompName":"Kanban","eSampleName":"Virtual Scrolling","eCategoryName":"Kanban"} }
,{ path: '/:theme/kanban/local-data.html', component: Kanbanlocaldata, meta: {"eCompName":"Kanban","eSampleName":"Local Data","eCategoryName":"Data Binding"} }
,{ path: '/:theme/kanban/remote-data.html', component: Kanbanremotedata, meta: {"eCompName":"Kanban","eSampleName":"Remote Data","eCategoryName":"Data Binding"} }
,{ path: '/:theme/kanban/header-template.html', component: Kanbanheadertemplate, meta: {"eCompName":"Kanban","eSampleName":"Header Template","eCategoryName":"Templates"} }
,{ path: '/:theme/kanban/swimlane-template.html', component: Kanbanswimlanetemplate, meta: {"eCompName":"Kanban","eSampleName":"Swimlane Template","eCategoryName":"Templates"} }
,{ path: '/:theme/kanban/card-template.html', component: Kanbancardtemplate, meta: {"eCompName":"Kanban","eSampleName":"Card Template","eCategoryName":"Templates"} }
,{ path: '/:theme/kanban/tooltip-template.html', component: Kanbantooltiptemplate, meta: {"eCompName":"Kanban","eSampleName":"Tooltip Template","eCategoryName":"Templates"} }
,{ path: '/:theme/kanban/toggle-columns.html', component: Kanbantogglecolumns, meta: {"eCompName":"Kanban","eSampleName":"Toggle Columns","eCategoryName":"Columns"} }
,{ path: '/:theme/kanban/show-hide.html', component: Kanbanshowhide, meta: {"eCompName":"Kanban","eSampleName":"Show/Hide Columns","eCategoryName":"Columns"} }
,{ path: '/:theme/kanban/column-rearrangement.html', component: Kanbancolumnrearrangement, meta: {"eCompName":"Kanban","eSampleName":"Column Rearrangement","eCategoryName":"Columns"} }
,{ path: '/:theme/kanban/wip-validation.html', component: Kanbanwipvalidation, meta: {"eCompName":"Kanban","eSampleName":"WIP Validation","eCategoryName":"Validation"} }
,{ path: '/:theme/kanban/api.html', component: Kanbanapi, meta: {"eCompName":"Kanban","eSampleName":"API","eCategoryName":"Miscellaneous"} }
,{ path: '/:theme/kanban/events.html', component: Kanbanevents, meta: {"eCompName":"Kanban","eSampleName":"Events","eCategoryName":"Miscellaneous"} }
];