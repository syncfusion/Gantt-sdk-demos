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
exports.DependencyTypes = void 0;
var React = require("react");
var ej2_react_gantt_1 = require("@syncfusion/ej2-react-gantt");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
var DependencyTypes = /** @class */ (function (_super) {
    __extends(DependencyTypes, _super);
    function DependencyTypes() {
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
        _this.dependencyTypeData = [
            { text: 'Finish to Start (FS)', value: 'FS' },
            { text: 'Start to Start (SS)', value: 'SS' },
            { text: 'Finish to Finish (FF)', value: 'FF' },
            { text: 'Start to Finish (SF)', value: 'SF' },
        ];
        _this.dependencyType = ['FS', 'SS', 'FF', 'SF'];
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
        _this.toolbar = ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'ExpandAll', 'CollapseAll'];
        _this.projectStartDate = new Date('01/04/2026');
        return _this;
    }
    DependencyTypes.prototype.getAllowedDependencyTypes = function () {
        return this.dependencyType;
    };
    DependencyTypes.prototype.onDependencyTypeChange = function (args) {
        this.dependencyType = args.value;
        this.setState({});
    };
    DependencyTypes.prototype.render = function () {
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section' },
                React.createElement("div", { className: 'property-panel', style: { marginBottom: '12px' } },
                    React.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: '10px' } },
                        React.createElement("label", { style: { margin: 0 } }, "Allowed Dependency Types:"),
                        React.createElement(ej2_react_dropdowns_1.MultiSelectComponent, { id: 'allowedDependencyType', dataSource: this.dependencyTypeData, fields: { text: 'text', value: 'value' }, value: this.dependencyType, mode: 'CheckBox', change: this.onDependencyTypeChange.bind(this), popupHeight: '220px', showDropDownIcon: true, showClearButton: false, width: '240px' },
                            React.createElement(ej2_react_gantt_1.Inject, { services: [ej2_react_dropdowns_1.CheckBoxSelection] })))),
                React.createElement(ej2_react_gantt_1.GanttComponent, { id: 'DependencyTypes', dataSource: data_1.dependencyData, taskFields: this.taskFields, allowSelection: true, highlightWeekends: true, toolbar: this.toolbar, editSettings: this.editSettings, splitterSettings: this.splitterSettings, height: '650px', taskbarHeight: 25, rowHeight: 46, treeColumnIndex: 1, labelSettings: this.labelSettings, 
                    // projectStartDate={this.projectStartDate}
                    gridLines: 'Both', allowedDependencyTypes: this.getAllowedDependencyTypes() },
                    React.createElement(ej2_react_gantt_1.ColumnsDirective, null,
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'TaskID', visible: false }),
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'TaskName', headerText: 'Task Name', width: '200' }),
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'Predecessor', headerText: 'Dependency', width: '140' }),
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'StartDate', headerText: 'Start Date', width: '130' }),
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'Duration', headerText: 'Duration', width: '110' }),
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'Progress', headerText: 'Progress', width: '100' })),
                    React.createElement(ej2_react_gantt_1.Inject, { services: [ej2_react_gantt_1.Edit, ej2_react_gantt_1.Selection, ej2_react_gantt_1.Toolbar] }))),
            React.createElement("div", { id: 'action-description' },
                React.createElement("p", null, "The Gantt Chart supports dependency types to define relationships between tasks or features, helping control execution order and project sequencing.")),
            React.createElement("div", { id: 'description' },
                React.createElement("p", null,
                    "The Gantt chart supports various dependency relationship types to manage task links. The ",
                    React.createElement("code", null, "allowedDependencyTypes"),
                    "API is used to restrict the dependency types available during task editing and dependency creation."),
                React.createElement("p", null, "The different types of dependency are as follows:"),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("code", null, "FS"),
                        " - Finish to Start"),
                    React.createElement("li", null,
                        React.createElement("code", null, "SS"),
                        " - Start to Start"),
                    React.createElement("li", null,
                        React.createElement("code", null, "FF"),
                        " - Finish to Finish"),
                    React.createElement("li", null,
                        React.createElement("code", null, "SF"),
                        " - Start to Finish")),
                React.createElement("p", null, "When the dependency type list is configured, the Gantt validates newly created or modified links against the selected relationship types."),
                React.createElement("p", null,
                    "Gantt component features are segregated into individual feature-wise modules. To use edit, toolbar, and selection features, we need to inject ",
                    React.createElement("code", null, "Edit"),
                    ", ",
                    React.createElement("code", null, "Toolbar"),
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
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/gantt/task-dependency" }, "task dependency"),
                    " documentation section."),
                React.createElement("br", null),
                React.createElement("p", null,
                    "Looking for the full React Gantt Chart component overview, features, pricing, and documentation? Visit the ",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/react-components/react-gantt-chart" }, "React Gantt Chart"),
                    " page."))));
    };
    return DependencyTypes;
}(sample_base_1.SampleBase));
exports.DependencyTypes = DependencyTypes;
