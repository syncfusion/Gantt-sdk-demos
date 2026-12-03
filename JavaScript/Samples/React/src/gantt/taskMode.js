"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskMode = void 0;
var React = require("react");
var ej2_react_gantt_1 = require("@syncfusion/ej2-react-gantt");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
var TaskMode = /** @class */ (function (_super) {
    __extends(TaskMode, _super);
    function TaskMode() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.taskFields = {
            id: 'TaskID',
            name: 'TaskName',
            startDate: 'StartDate',
            duration: 'Duration',
            progress: 'Progress',
            endDate: 'EndDate',
            dependency: 'Predecessor',
            child: 'Children',
            manual: 'isManual'
        };
        _this.labelSettings = {
            leftLabel: 'TaskName'
        };
        _this.splitterSettings = {
            columnIndex: 2
        };
        _this.editSettings = {
            allowAdding: true,
            allowEditing: true,
            allowDeleting: true,
            allowTaskbarEditing: true,
            showDeleteConfirmDialog: true
        };
        _this.toolbar = ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'ExpandAll', 'CollapseAll'];
        _this.projectStartDate = new Date('02/18/2025');
        _this.projectEndDate = new Date('03/30/2025');
        return _this;
    }
    TaskMode.prototype.render = function () {
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section' },
                React.createElement(ej2_react_gantt_1.GanttComponent, { id: 'TaskMode', dataSource: data_1.taskModeData, treeColumnIndex: 1, allowSelection: true, highlightWeekends: true, toolbar: this.toolbar, editSettings: this.editSettings, splitterSettings: this.splitterSettings, height: '650px', taskbarHeight: 25, rowHeight: 46, taskMode: 'Custom', taskFields: this.taskFields, labelSettings: this.labelSettings, projectStartDate: this.projectStartDate, projectEndDate: this.projectEndDate, validateManualTasksOnLinking: true },
                    React.createElement(ej2_react_gantt_1.ColumnsDirective, null,
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'TaskID', visible: false }),
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'TaskName', headerText: 'Task Name', width: '130' }),
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'isManual', headerText: 'Task Mode', width: '120' })),
                    React.createElement(ej2_react_gantt_1.Inject, { services: [ej2_react_gantt_1.Edit, ej2_react_gantt_1.Selection, ej2_react_gantt_1.Toolbar, ej2_react_gantt_1.DayMarkers] }))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null,
                    "The Gantt provides support for automatic and manual task scheduling modes. Scheduling mode of a task is used to indicate whether the start and end dates of a task will be automatically validated or not. Using the property ",
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/gantt#taskmode" }, "taskMode"),
                    " property controls whether tasks are scheduled automatically, manually, or through a custom mode that maps the scheduling behavior from the data source.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "The Gantt Chart supports three scheduling modes through the ",
                    React.createElement("code", null, "taskMode"),
                    " property: ",
                    React.createElement("code", null, "Auto"),
                    ", ",
                    React.createElement("code", null, "Manual"),
                    " and ",
                    React.createElement("code", null, "Custom")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("code", null, "Auto"),
                        " - All tasks are automatically scheduled, and task dates are validated based on scheduling rules and dependencies."),
                    React.createElement("li", null,
                        React.createElement("code", null, "Manual"),
                        " - All tasks are manually scheduled, and task dates are maintained without automatic validation."),
                    React.createElement("li", null,
                        React.createElement("code", null, "Custom"),
                        " - The scheduling mode is determined for each task individually using a mapped data source field.")),
                React.createElement("p", null,
                    "In this sample, ",
                    React.createElement("code", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/gantt#taskmode" }, "taskMode")),
                    " property is set ",
                    React.createElement("code", null, "Custom"),
                    ", and the scheduling behavior of each task is mapped using the ",
                    React.createElement("code", null, "Manual"),
                    " task field. This allows both automatically scheduled and manually scheduled tasks to coexist within the same project."),
                React.createElement("p", null,
                    "Gantt component features are segregated into individual feature-wise modules. To use editing, selection, markers and toolbar features, we need to inject the ",
                    React.createElement("code", null, "Edit"),
                    ", ",
                    React.createElement("code", null, "Selection"),
                    ", ",
                    React.createElement("code", null, "DayMarkers"),
                    " and ",
                    React.createElement("code", null, "Toolbar"),
                    " into the ",
                    React.createElement("code", null, "Inject Services"),
                    " section."),
                React.createElement("br", null),
                React.createElement("p", null,
                    "More information on the Essential",
                    React.createElement("sup", null, "\u00AE"),
                    " React Gantt Chart can be found in this ",
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/gantt/scheduling-tasks" }, "scheduling tasks"),
                    " documentation section."),
                React.createElement("br", null),
                React.createElement("p", null,
                    "Looking for the full React Gantt Chart component overview, features, pricing, and documentation? Visit the ",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/react-components/react-gantt-chart" }, "React Gantt Chart"),
                    " page."))));
    };
    return TaskMode;
}(sample_base_1.SampleBase));
exports.TaskMode = TaskMode;
