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
exports.DependencyOffset = void 0;
var React = require("react");
var ej2_react_gantt_1 = require("@syncfusion/ej2-react-gantt");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
var DependencyOffset = /** @class */ (function (_super) {
    __extends(DependencyOffset, _super);
    function DependencyOffset() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.taskFields = {
            id: 'TaskID',
            name: 'TaskName',
            startDate: 'StartDate',
            endDate: 'EndDate',
            duration: 'Duration',
            progress: 'Progress',
            dependency: 'Predecessor',
            parentID: 'ParentID',
        };
        _this.labelSettings = {
            leftLabel: 'TaskName',
        };
        _this.splitterSettings = {
            columnIndex: 3,
        };
        _this.editSettings = {
            allowAdding: true,
            allowEditing: true,
            allowDeleting: true,
            allowTaskbarEditing: true,
            showDeleteConfirmDialog: true,
        };
        _this.projectStartDate = new Date('01/01/2026');
        _this.toolbar = [];
        return _this;
    }
    DependencyOffset.prototype.render = function () {
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section' },
                React.createElement(ej2_react_gantt_1.GanttComponent, { id: 'DependencyOffset', dataSource: data_1.leadLagOffsetData, taskFields: this.taskFields, allowSelection: true, highlightWeekends: true, editSettings: this.editSettings, splitterSettings: this.splitterSettings, height: '650px', taskbarHeight: 25, rowHeight: 46, treeColumnIndex: 1, labelSettings: this.labelSettings, projectStartDate: this.projectStartDate, gridLines: 'Both' },
                    React.createElement(ej2_react_gantt_1.ColumnsDirective, null,
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'TaskID', visible: false }),
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'TaskName', headerText: 'Task Name', width: '200' }),
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'Predecessor', headerText: 'Dependency', width: '160' }),
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'StartDate', headerText: 'Start Date', width: '130' }),
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'Duration', headerText: 'Duration', width: '110' }),
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'Progress', headerText: 'Progress', width: '100' })),
                    React.createElement(ej2_react_gantt_1.Inject, { services: [ej2_react_gantt_1.Edit, ej2_react_gantt_1.Selection, ej2_react_gantt_1.DayMarkers] }))),
            React.createElement("div", { id: 'action-description' },
                React.createElement("p", null, "This sample illustrates how lead and lag offsets are expressed in task predecessor definitions. Offsets are used to delay or overlap dependent tasks from their default relationship.")),
            React.createElement("div", { id: 'description' },
                React.createElement("p", null, "The Gantt Chart supports dependency offsets to define lead or lag time between linked tasks. These offsets adjust the start or finish dates of dependent tasks relative to their predecessor tasks, enabling more flexible and accurate project scheduling"),
                React.createElement("p", null, "These offsets affect how the dependent task start and finish dates are calculated relative to the linked task, enabling more complex scheduling scenarios."),
                React.createElement("p", null,
                    "Gantt Chart component features are segregated into individual feature-wise modules. To use edit, and selection features, we need to inject ",
                    React.createElement("code", null, "Edit"),
                    ", and ",
                    React.createElement("code", null, "Selection"),
                    " into the ",
                    React.createElement("code", null, "Inject Services"),
                    " section."),
                React.createElement("br", null),
                React.createElement("p", null,
                    "More information on the Essential",
                    React.createElement("sup", null, "\u00AE"),
                    " React Gantt Chart can be found in this ",
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/gantt/task-dependency#configure-predecessor-offsets-with-duration-units" }, "task dependency"),
                    " documentation section."),
                React.createElement("br", null),
                React.createElement("p", null,
                    "Looking for the full React Gantt Chart component overview, features, pricing, and documentation? Visit the ",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/react-components/react-gantt-chart" }, "React Gantt Chart"),
                    " page."))));
    };
    return DependencyOffset;
}(sample_base_1.SampleBase));
exports.DependencyOffset = DependencyOffset;
