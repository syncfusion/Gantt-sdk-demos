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
exports.GanttCheckBoxSelection = void 0;
var React = require("react");
var ej2_react_gantt_1 = require("@syncfusion/ej2-react-gantt");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
var property_pane_1 = require("../common/property-pane");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
require("./checkbox-selection.css");
var GanttCheckBoxSelection = /** @class */ (function (_super) {
    __extends(GanttCheckBoxSelection, _super);
    function GanttCheckBoxSelection() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.dropdownModeListData = [
            { id: 'self', type: 'self' },
            { id: 'hierarchy', type: 'hierarchy' },
            { id: 'filteredHierarchy', type: 'filteredHierarchy' }
        ];
        _this.onChange = function (e) {
            var mode = e.value.toString();
            _this.ganttInstance.hierarchyCheckboxMode = mode;
            _this.ganttInstance.refresh();
        };
        _this.taskFields = {
            id: 'TaskID',
            name: 'TaskName',
            startDate: 'StartDate',
            endDate: 'EndDate',
            duration: 'Duration',
            progress: 'Progress',
            dependency: 'Predecessor',
            parentID: 'ParentId'
        };
        _this.labelSettings = {
            leftLabel: 'TaskName'
        };
        _this.splitterSettings = {
            columnIndex: 3
        };
        _this.selectionSettings = {
            mode: 'Row',
            type: 'Multiple',
            enableToggle: false
        };
        _this.toolbar = ["Search"];
        _this.projectStartDate = new Date('03/26/2025');
        _this.projectEndDate = new Date('07/20/2025');
        return _this;
    }
    GanttCheckBoxSelection.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section' },
                React.createElement("div", { className: 'col-lg-9' },
                    React.createElement(ej2_react_gantt_1.GanttComponent, { id: 'GanttCheckBoxSelection', ref: function (gantt) { return _this.ganttInstance = gantt; }, dataSource: data_1.hierarchyCheckboxData, highlightWeekends: true, treeColumnIndex: 2, allowSelection: true, allowFiltering: true, enableHover: true, splitterSettings: this.splitterSettings, selectionSettings: this.selectionSettings, taskFields: this.taskFields, toolbar: this.toolbar, labelSettings: this.labelSettings, height: '650px', hierarchyCheckboxMode: 'hierarchy', taskbarHeight: 25, rowHeight: 46, projectStartDate: this.projectStartDate, projectEndDate: this.projectEndDate },
                        React.createElement(ej2_react_gantt_1.ColumnsDirective, null,
                            React.createElement(ej2_react_gantt_1.ColumnDirective, { field: "CheckBox", headerText: '', showCheckbox: true, width: '70px', allowFiltering: false }),
                            React.createElement(ej2_react_gantt_1.ColumnDirective, { field: "TaskID", visible: false }),
                            React.createElement(ej2_react_gantt_1.ColumnDirective, { field: "TaskName", headerText: "Task Name", allowReordering: false, width: '190px' }),
                            React.createElement(ej2_react_gantt_1.ColumnDirective, { field: "StartDate", headerText: "Start Date", width: '140px' }),
                            React.createElement(ej2_react_gantt_1.ColumnDirective, { field: "Predecessor", headerText: "Predecessor", width: '190px' }),
                            React.createElement(ej2_react_gantt_1.ColumnDirective, { field: "Duration", headerText: "Duration", allowEditing: false, width: '130px' }),
                            React.createElement(ej2_react_gantt_1.ColumnDirective, { field: "Progress", headerText: "Progress" })),
                        React.createElement(ej2_react_gantt_1.Inject, { services: [ej2_react_gantt_1.Selection, ej2_react_gantt_1.Toolbar, ej2_react_gantt_1.Filter] }))),
                React.createElement("div", { className: 'col-lg-3 property-section' },
                    React.createElement(property_pane_1.PropertyPane, { title: 'Properties' },
                        React.createElement("table", { id: "property", className: "property-panel-table", title: "Properties", style: { width: '100%' } },
                            React.createElement("tbody", null,
                                React.createElement("tr", null,
                                    React.createElement("td", { style: { width: '100%' } },
                                        React.createElement("div", { style: { fontSize: '15px' } }, "Hierarchy Checkbox Mode"))),
                                React.createElement("tr", null,
                                    React.createElement("td", { style: { width: '100%', paddingRight: '5px' } },
                                        React.createElement("div", { style: { width: '150px' } },
                                            React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { ref: function (DropDownList) { return _this.dropdownModeList = DropDownList; }, id: 'SelectionModeList', tabIndex: 1, dataSource: this.dropdownModeListData, fields: { text: 'type', value: 'id' }, change: this.onChange.bind(this), value: 'hierarchy', width: '125px' }))))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates hierarchy checkbox selection in the Gantt Chart using self, hierarchy, and filteredHierarchy selection modes.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "The hierarchy checkbox selection feature simplifies parent-child selection management by automatically handling descendant propagation and ancestor state calculations. It supports parent selection, child selection, and indeterminate checkbox states without requiring custom implementation. The hierarchy selection behavior can be configured using the",
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/gantt/#hierarchycheckboxmode" }, "hierarchyCheckboxMode"),
                    "property."),
                React.createElement("p", null, "The following hierarchy checkbox modes are supported:"),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("code", null, "self"),
                        " - Selecting or deselecting a checkbox affects only the current row. Parent and child records remain unchanged."),
                    React.createElement("li", null,
                        React.createElement("code", null, "hierarchy"),
                        " - Selecting a parent record automatically selects all descendant records. Child selection updates the corresponding parent state and displays indeterminate states when applicable."),
                    React.createElement("li", null,
                        React.createElement("code", null, "filteredHierarchy"),
                        " - Works similar to ",
                        React.createElement("code", null, "hierarchy"),
                        ", but checkbox propagation is applied only to the currently visible records after filtering or searching.")),
                React.createElement("p", { style: { fontWeight: '500' } }, "Injecting Module:"),
                React.createElement("p", null,
                    "Gantt component features are segregated into individual feature-wise modules. To use hierarchy checkbox selection, inject the",
                    React.createElement("code", null, "Selection"),
                    " ",
                    React.createElement("code", null, "Filter"),
                    " ",
                    React.createElement("code", null, "Toolbar"),
                    "module using the",
                    React.createElement("code", null, "Gantt.Inject(Selection, Filter, Toolbar)"),
                    " method."),
                React.createElement("br", null),
                React.createElement("p", null,
                    "More information on the Essential",
                    React.createElement("sup", null, "\u00AE"),
                    " React Gantt Chart can be found in this ",
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/gantt/selection/selection" }, "selection"),
                    " documentation section."),
                React.createElement("br", null),
                React.createElement("p", null,
                    "Looking for the full React Gantt Chart component overview, features, pricing, and documentation? Visit the ",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/react-components/react-gantt-chart" }, "React Gantt Chart"),
                    " page."))));
    };
    return GanttCheckBoxSelection;
}(sample_base_1.SampleBase));
exports.GanttCheckBoxSelection = GanttCheckBoxSelection;
