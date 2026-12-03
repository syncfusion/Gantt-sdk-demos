"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_1 = require("react");
var ej2_react_gantt_1 = require("@syncfusion/ej2-react-gantt");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
require("./default-editing.css");
var Editing = function () {
    (0, react_1.useEffect)(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var ganttInstance;
    var startDate;
    var taskFields = {
        id: 'TaskID',
        name: 'TaskName',
        startDate: 'StartDate',
        endDate: 'EndDate',
        duration: 'Duration',
        durationUnit: 'DurationUnit',
        progress: 'Progress',
        dependency: 'Predecessor',
        parentID: 'ParentId',
        notes: 'info',
        resourceInfo: 'resources'
    };
    var resourceFields = {
        id: 'resourceId',
        name: 'resourceName'
    };
    var editSettings = {
        allowAdding: true,
        allowEditing: true,
        allowDeleting: true,
        allowTaskbarEditing: true,
        showDeleteConfirmDialog: true
    };
    var customFn = function (args) {
        var endDate;
        var gantt = document.getElementsByClassName('e-gantt')[0].ej2_instances[0];
        if (args.element && args.value) {
            endDate = new Date(args.value);
            if (!startDate && gantt.editModule.dialogModule['beforeOpenArgs']) {
                startDate = gantt.editModule.dialogModule['beforeOpenArgs'].rowData['ganttProperties'].startDate;
                endDate = (gantt.editModule.dialogModule['beforeOpenArgs'].rowData['ganttProperties'].endDate);
            }
            startDate.setHours(0, 0, 0, 0);
            endDate.setHours(0, 0, 0, 0);
        }
        return startDate <= endDate;
    };
    var actionbegin = function (args) {
        if (args.columnName === "EndDate" || args.requestType === "beforeOpenAddDialog" || args.requestType === "beforeOpenEditDialog") {
            startDate = args.rowData.ganttProperties.startDate;
        }
        if (args.requestType === "taskbarediting" && args.taskBarEditAction === "ChildDrag") {
            startDate = args.data.ganttProperties.startDate;
        }
    };
    var splitterSettings = {
        columnIndex: 3
    };
    var onCreated = function () {
        if (document.querySelector('.e-bigger')) {
            ganttInstance.rowHeight = 48;
            ganttInstance.taskbarHeight = 28;
        }
    };
    var projectStartDate = new Date('03/26/2025');
    var projectEndDate = new Date('09/10/2025');
    var gridLines = 'Both';
    var toolbar = ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'ExpandAll', 'CollapseAll', 'Indent', 'Outdent'];
    var timelineSettings = {
        topTier: {
            unit: 'Week',
            format: 'MMM dd, y',
        },
        bottomTier: {
            unit: 'Day',
        },
    };
    var labelSettings = {
        leftLabel: 'TaskName',
        rightLabel: 'resources'
    };
    return (React.createElement("div", { className: 'control-pane' },
        React.createElement("div", { className: 'control-section' },
            React.createElement(ej2_react_gantt_1.GanttComponent, { id: 'Editing', ref: function (gantt) { return ganttInstance = gantt; }, dataSource: data_1.defaultEditingData, dateFormat: 'MMM dd, y', treeColumnIndex: 1, allowSelection: true, showColumnMenu: false, highlightWeekends: true, created: onCreated, allowUnscheduledTasks: true, projectStartDate: projectStartDate, projectEndDate: projectEndDate, enableHover: true, taskFields: taskFields, timelineSettings: timelineSettings, labelSettings: labelSettings, splitterSettings: splitterSettings, height: '650px', taskbarHeight: 25, rowHeight: 46, editSettings: editSettings, gridLines: gridLines, toolbar: toolbar, resourceFields: resourceFields, resources: data_1.editingResources, actionBegin: actionbegin },
                React.createElement(ej2_react_gantt_1.ColumnsDirective, null,
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'TaskID', width: '80' }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'TaskName', headerText: 'Job Name', width: '250', clipMode: 'EllipsisWithTooltip', validationRules: { required: true, minLength: [5, 'Task name should have a minimum length of 5 characters'], } }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'Duration', validationRules: { required: true } }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'StartDate' }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'EndDate', validationRules: { required: [customFn, 'Please enter a value greater than the start date.'] } }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'Progress', validationRules: { required: true, min: 0, max: 100 } }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'Predecessor' })),
                React.createElement(ej2_react_gantt_1.EditDialogFieldsDirective, null,
                    React.createElement(ej2_react_gantt_1.EditDialogFieldDirective, { type: 'General', headerText: 'General' }),
                    React.createElement(ej2_react_gantt_1.EditDialogFieldDirective, { type: 'Dependency' }),
                    React.createElement(ej2_react_gantt_1.EditDialogFieldDirective, { type: 'Resources' }),
                    React.createElement(ej2_react_gantt_1.EditDialogFieldDirective, { type: 'Notes' })),
                React.createElement(ej2_react_gantt_1.Inject, { services: [ej2_react_gantt_1.Edit, ej2_react_gantt_1.Selection, ej2_react_gantt_1.Toolbar, ej2_react_gantt_1.DayMarkers] })),
            React.createElement("div", { style: { float: 'right', margin: '10px' } },
                "Source:",
                React.createElement("a", { href: "https://en.wikipedia.org/wiki/Construction", target: "_blank", rel: "noopener noreferrer" }, "https://en.wikipedia.org/wiki/Construction"))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "This sample demonstrates task editing and CRUD operations in the Gantt Chart using a residential construction project workflow. You can add, edit, delete, indent, outdent, and update tasks using the toolbar or direct user interactions.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null,
                "The Gantt Chart supports built-in CRUD operations through the ",
                React.createElement("code", null,
                    React.createElement("a", { target: "_blank", rel: "noopener noreferrer", href: "https://ej2.syncfusion.com/react/documentation/api/gantt/#editsettings" }, "editSettings")),
                " property. In this example, adding, editing, deleting, and taskbar editing are enabled, allowing tasks to be modified directly from both the TreeGrid and chart areas."),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("code", null, "Add"),
                    " - Creates a new task"),
                React.createElement("li", null,
                    React.createElement("code", null, "Edit "),
                    " - Modifies the selected task."),
                React.createElement("li", null,
                    React.createElement("code", null, "Indent"),
                    " - Makes the selected task a child task."),
                React.createElement("li", null,
                    React.createElement("code", null, "Outdent"),
                    " - Promotes the selected task to a higher level."),
                React.createElement("li", null,
                    React.createElement("code", null, "Delete"),
                    " - Removes the selected task."),
                React.createElement("li", null,
                    React.createElement("code", null, "Update"),
                    " / ",
                    React.createElement("code", null, "Cancel"),
                    " - Saves or discards the current changes.")),
            React.createElement("p", null,
                "Tasks can be edited by double-clicking a row, using the toolbar commands, or opening the edit dialog. Taskbars can also be modified through drag-and-drop interactions, including updating task dates, durations, progress, and dependency relationships. This sample demonstrates resource assignment, dependency editing, notes editing, and support for custom duration units through the ",
                React.createElement("code", null, "taskFields.durationUnit"),
                " mapping such as ",
                React.createElement("code", null, "week"),
                ", ",
                React.createElement("code", null, "month"),
                ", ",
                React.createElement("code", null, "days"),
                ", ",
                React.createElement("code", null, "hours"),
                " and ",
                React.createElement("code", null, "minutes"),
                "."),
            React.createElement("p", null,
                "Gantt component features are segregated into individual feature-wise modules. To use edit, toolbar, markers and selection features, we need to inject ",
                React.createElement("code", null, "Edit"),
                ", ",
                React.createElement("code", null, "Toolbar"),
                ", ",
                React.createElement("code", null, "DayMarkers"),
                " and ",
                React.createElement("code", null, "Selection"),
                " into the ",
                React.createElement("code", null, "Inject Services"),
                " section."),
            React.createElement("br", null),
            React.createElement("p", null,
                "More information on the Essential",
                React.createElement("sup", null, "\u00AE"),
                " React Gantt Chart can be found in this ",
                React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/gantt/managing-tasks/editing-tasks" }, "editing tasks"),
                "  documentation section."),
            React.createElement("br", null),
            React.createElement("p", null,
                "Looking for the full React Gantt Chart component overview, features, pricing, and documentation? Visit the ",
                React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/react-components/react-gantt-chart" }, "React Gantt Chart"),
                " page."))));
};
exports.default = Editing;
