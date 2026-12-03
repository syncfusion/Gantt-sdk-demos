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
exports.ResourceView = void 0;
var React = require("react");
var ej2_react_gantt_1 = require("@syncfusion/ej2-react-gantt");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
var ResourceView = /** @class */ (function (_super) {
    __extends(ResourceView, _super);
    function ResourceView() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.taskFields = {
            id: 'TaskID',
            name: 'TaskName',
            startDate: 'StartDate',
            endDate: 'EndDate',
            duration: 'Duration',
            progress: 'Progress',
            dependency: 'Predecessor',
            resourceInfo: 'resources',
            work: 'work',
            child: 'subtasks'
        };
        _this.resourceFields = {
            id: 'resourceId',
            name: 'resourceName',
            unit: 'resourceUnit',
            group: 'resourceGroup'
        };
        _this.taskType = "FixedWork";
        _this.editSettings = {
            allowAdding: true,
            allowEditing: true,
            allowDeleting: true,
            allowTaskbarEditing: true,
            showDeleteConfirmDialog: true
        };
        _this.toolbar = ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'ExpandAll', 'CollapseAll',
            { text: 'Show/Hide Overallocation', tooltipText: 'Show/Hide Overallocation', id: 'showhidebar' }];
        _this.splitterSettings = {
            columnIndex: 3
        };
        _this.projectStartDate = new Date('03/26/2025');
        _this.projectEndDate = new Date('05/18/2025');
        _this.labelSettings = {
            rightLabel: 'resources',
            taskLabel: 'Progress'
        };
        return _this;
    }
    ResourceView.prototype.toolbarClick = function (args) {
        if (args.item.id === 'showhidebar') {
            this.ganttInstance.showOverAllocation = this.ganttInstance.showOverAllocation ? false : true;
        }
    };
    ;
    ResourceView.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section' },
                React.createElement(ej2_react_gantt_1.GanttComponent, { id: 'ResourceView', dataSource: data_1.resourcesData, treeColumnIndex: 1, viewType: 'ResourceView', allowSelection: true, allowResizing: true, highlightWeekends: true, toolbar: this.toolbar, toolbarClick: this.toolbarClick.bind(this), editSettings: this.editSettings, projectStartDate: this.projectStartDate, projectEndDate: this.projectEndDate, resourceFields: this.resourceFields, taskFields: this.taskFields, taskType: this.taskType, labelSettings: this.labelSettings, splitterSettings: this.splitterSettings, height: '650px', taskbarHeight: 25, rowHeight: 46, resources: data_1.resourceCollection, showOverAllocation: true, ref: function (gantt) { return _this.ganttInstance = gantt; } },
                    React.createElement(ej2_react_gantt_1.ColumnsDirective, null,
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'TaskID', visible: false }),
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'TaskName', headerText: 'Name', width: '250' }),
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'work', headerText: 'Work' }),
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'Progress' }),
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'resourceGroup', headerText: 'Group' }),
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'StartDate' }),
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'Duration' })),
                    React.createElement(ej2_react_gantt_1.Inject, { services: [ej2_react_gantt_1.Selection, ej2_react_gantt_1.DayMarkers, ej2_react_gantt_1.Toolbar, ej2_react_gantt_1.Edit, ej2_react_gantt_1.Resize] }))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null,
                    "This sample demonstrates the Resource View in the Gantt Chart, where tasks are organized under their assigned resources. Tasks without resource assignments are displayed under the ",
                    React.createElement("code", null, "Unassigned Tasks"),
                    " category. The sample also highlights overallocation ranges and provides an option to show or hide overallocation indicators.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "The Resource View displays tasks grouped by their assigned resources, providing a resource-centric perspective of the project schedule. This view can be enabled by setting the ",
                    React.createElement("code", null, "viewType"),
                    " property to ",
                    React.createElement("code", null, "ResourceView")),
                React.createElement("p", null,
                    "In this example, resources are mapped to tasks using the ",
                    React.createElement("code", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/gantt#resourcefields" }, "resourceFields")),
                    " and ",
                    React.createElement("code", null, "taskFields.resourceInfo"),
                    " properties. Tasks without resource assignments are automatically grouped under the ",
                    React.createElement("strong", null, "Unassigned Tasks"),
                    " category. Resource overallocation occurs when a resource is scheduled to work on multiple tasks during overlapping time periods. Overallocation ranges are highlighted in the timeline to help identify resource conflicts. The custom toolbar button can be used to show or hide overallocation indicators."),
                React.createElement("p", null, "Resources can be grouped using the following resource field mappings:"),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("code", null, "ID"),
                        ": To map resource ID."),
                    React.createElement("li", null,
                        React.createElement("code", null, "Name"),
                        ": To map resource name."),
                    React.createElement("li", null,
                        React.createElement("code", null, "Unit"),
                        ": To map resource unit."),
                    React.createElement("li", null,
                        React.createElement("code", null, "Group"),
                        ": To map resource group.")),
                React.createElement("p", null,
                    "The Gantt control features are segregated into individual feature-wise modules. To use a selection, markers, toolbar, edit, and resize features, we need to inject the ",
                    React.createElement("code", null, "Selection"),
                    ", ",
                    React.createElement("code", null, "DayMarkers"),
                    ", ",
                    React.createElement("code", null, "Toolbar"),
                    ", ",
                    React.createElement("code", null, "Edit"),
                    " and ",
                    React.createElement("code", null, "Resize"),
                    " into the ",
                    React.createElement("code", null, "Inject Services"),
                    " section."),
                React.createElement("br", null),
                React.createElement("p", null,
                    "More information on the Essential",
                    React.createElement("sup", null, "\u00AE"),
                    " React Gantt Chart can be found in this ",
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/gantt/resource-view" }, "resource view"),
                    " documentation section."),
                React.createElement("br", null),
                React.createElement("p", null,
                    "Looking for the full React Gantt Chart component overview, features, pricing, and documentation? Visit the ",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/react-components/react-gantt-chart" }, "React Gantt Chart"),
                    " page."))));
    };
    return ResourceView;
}(sample_base_1.SampleBase));
exports.ResourceView = ResourceView;
