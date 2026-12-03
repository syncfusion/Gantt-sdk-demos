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
exports.EnableSerialNumber = void 0;
var React = require("react");
var ej2_react_gantt_1 = require("@syncfusion/ej2-react-gantt");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
var EnableSerialNumber = /** @class */ (function (_super) {
    __extends(EnableSerialNumber, _super);
    function EnableSerialNumber() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.taskFields = {
            id: 'TaskID',
            name: 'TaskName',
            startDate: 'StartDate',
            duration: 'Duration',
            progress: 'Progress',
            dependency: 'Predecessor',
            parentID: 'ParentId'
        };
        _this.editSettings = {
            allowAdding: true,
            allowEditing: true,
            allowDeleting: true,
            allowTaskbarEditing: true,
            showDeleteConfirmDialog: true,
        };
        _this.toolbar = ["Add", "Edit", "Update", "Delete", "Cancel", "Indent", "Outdent", "ExpandAll", "CollapseAll", "Search"];
        _this.timelineSettings = {
            showTooltip: true,
            topTier: { unit: "Week", format: "dd/MM/yyyy" },
            bottomTier: { unit: "Day", count: 1 },
        };
        _this.labelSettings = {
            taskLabel: '${Progress}%'
        };
        _this.selectionSettings = {
            mode: "Row",
            type: "Single",
            enableToggle: false,
        };
        _this.splitterSettings = {
            columnIndex: 2,
        };
        _this.filterSettings = {
            type: "Menu",
        };
        _this.tooltipSettings = {
            showTooltip: true,
        };
        _this.projectStartDate = new Date("03/30/2025");
        _this.projectEndDate = new Date("05/30/2025");
        return _this;
    }
    EnableSerialNumber.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: "control-pane" },
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { className: "col-lg-12" },
                    React.createElement("div", null,
                        React.createElement(ej2_react_gantt_1.GanttComponent, { id: "EnableSerialNumber", ref: function (gantt) { return (_this.ganttInstance = gantt); }, dataSource: data_1.SerialNumberData, taskFields: this.taskFields, enableSerialNumber: true, editSettings: this.editSettings, treeColumnIndex: 2, toolbar: this.toolbar, selectionSettings: this.selectionSettings, splitterSettings: this.splitterSettings, filterSettings: this.filterSettings, tooltipSettings: this.tooltipSettings, labelSettings: this.labelSettings, timelineSettings: this.timelineSettings, highlightWeekends: true, allowRowDragAndDrop: true, allowTaskbarDragAndDrop: true, allowFiltering: true, allowSorting: true, allowSelection: true, enableContextMenu: true, gridLines: "Both", height: '650px', taskbarHeight: 25, rowHeight: 46, projectStartDate: this.projectStartDate, projectEndDate: this.projectEndDate, allowUnscheduledTasks: true },
                            React.createElement(ej2_react_gantt_1.ColumnsDirective, null,
                                React.createElement(ej2_react_gantt_1.ColumnDirective, { field: "TaskID", visible: false }),
                                React.createElement(ej2_react_gantt_1.ColumnDirective, { field: "SerialNumber", headerText: "S.No", width: '100px', allowFiltering: false }),
                                React.createElement(ej2_react_gantt_1.ColumnDirective, { field: "TaskName", headerText: "Task Name", allowReordering: false, width: '280px' }),
                                React.createElement(ej2_react_gantt_1.ColumnDirective, { field: "StartDate", headerText: "Start Date", width: '140px' }),
                                React.createElement(ej2_react_gantt_1.ColumnDirective, { field: "Predecessor", headerText: "Predecessor", width: '190px' }),
                                React.createElement(ej2_react_gantt_1.ColumnDirective, { field: "Duration", headerText: "Duration", allowEditing: false, width: '130px' }),
                                React.createElement(ej2_react_gantt_1.ColumnDirective, { field: "Progress", headerText: "Progress" })),
                            React.createElement(ej2_react_gantt_1.Inject, { services: [ej2_react_gantt_1.Selection, ej2_react_gantt_1.Toolbar, ej2_react_gantt_1.Edit, ej2_react_gantt_1.Filter, ej2_react_gantt_1.Sort, ej2_react_gantt_1.ContextMenu, ej2_react_gantt_1.DayMarkers, ej2_react_gantt_1.RowDD
                                ] }))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates the auto-generated Serial Number column support in the Gantt Chart. The component automatically generates sequential row numbers based on the current visible row order and keeps them updated during operations such as filtering, editing, hierarchy changes, and drag-and-drop actions.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "The serial number feature automatically generates sequential row numbers for records displayed in the Gantt Chart. When the ",
                    React.createElement("strong", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/gantt/#enableserialnumber" }, "enableSerialNumber")),
                    " property is enabled, serial numbers are assigned based on the current visible row order without requiring a dedicated field in the data source."),
                React.createElement("p", null, "The numbering is automatically updated whenever the row order changes due to actions such as filtering, searching, expand and collapse, indent and outdent, CRUD operations, row drag-and-drop, and data refresh."),
                React.createElement("p", { style: { fontWeight: '500' } }, "Injecting Module:"),
                React.createElement("p", null,
                    "Gantt component features are segregated into individual feature-wise modules. To use selection, toolbar, editing, filtering, sorting, row drag-and-drop, and virtualization features, inject the",
                    React.createElement("code", null, "Selection"),
                    ", ",
                    React.createElement("code", null, "Toolbar"),
                    ", ",
                    React.createElement("code", null, "Edit"),
                    ", ",
                    React.createElement("code", null, "Filter"),
                    ",",
                    React.createElement("code", null, "Sort"),
                    ", and ",
                    React.createElement("code", null, "RowDD"),
                    " modules using the",
                    React.createElement("code", null, "Gantt.Inject(Selection)"),
                    ", ",
                    React.createElement("code", null, "Gantt.Inject(Toolbar)"),
                    ",",
                    React.createElement("code", null, "Gantt.Inject(Edit)"),
                    ", ",
                    React.createElement("code", null, "Gantt.Inject(Filter)"),
                    ",",
                    React.createElement("code", null, "Gantt.Inject(Sort)"),
                    ", and ",
                    React.createElement("code", null, "Gantt.Inject(RowDD)"),
                    " methods."),
                React.createElement("br", null),
                React.createElement("p", null,
                    "More information on the Essential",
                    React.createElement("sup", null, "\u00AE"),
                    " React Gantt Chart can be found in this ",
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/gantt/columns/serial-number-column" }, "serial number columns"),
                    " documentation section."),
                React.createElement("br", null),
                React.createElement("p", null,
                    "Looking for the full React Gantt Chart component overview, features, pricing, and documentation? Visit the ",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/react-components/react-gantt-chart" }, "React Gantt Chart"),
                    " page."))));
    };
    return EnableSerialNumber;
}(sample_base_1.SampleBase));
exports.EnableSerialNumber = EnableSerialNumber;
