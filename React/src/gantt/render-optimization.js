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
exports.RenderOptimization = void 0;
var React = require("react");
var ej2_react_gantt_1 = require("@syncfusion/ej2-react-gantt");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
var RenderOptimization = /** @class */ (function (_super) {
    __extends(RenderOptimization, _super);
    function RenderOptimization() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.recordCount = 5000;
        _this.dropdownData = [
            { Text: '5,000 Rows', Value: '5000' },
            { Text: '10,000 Rows', Value: '10000' },
        ];
        _this.dropdownFields = { text: 'Text', value: 'Value' };
        _this.shouldCalculateLoadTime = { current: true };
        _this.startLoadTime = new Date();
        _this.state = { loadTime: '' };
        _this.onDropdownChange = function (e) {
            _this.recordCount = e.value;
            _this.startLoadTime = new Date();
            _this.shouldCalculateLoadTime.current = true;
            _this.setState({});
        };
        _this.onDataBound = function () {
            if (_this.shouldCalculateLoadTime.current && _this.startLoadTime) {
                _this.shouldCalculateLoadTime.current = false;
                var endLoadTime = new Date();
                var diff = endLoadTime.getTime() - _this.startLoadTime.getTime();
                _this.setState({ loadTime: (diff / 1000).toFixed(2) });
            }
        };
        return _this;
    }
    RenderOptimization.prototype.getVirtualData = function () {
        return (0, data_1.generateVirtualData)(this.recordCount);
    };
    RenderOptimization.prototype.render = function () {
        var taskFields = {
            id: 'TaskID',
            name: 'TaskName',
            startDate: 'StartDate',
            endDate: 'EndDate',
            duration: 'Duration',
            progress: 'Progress',
            parentID: 'parentID',
            dependency: 'Predecessor',
        };
        var splitterSettings = { columnIndex: 2 };
        var labelSettings = { taskLabel: 'Progress' };
        var projectStartDate = new Date('03/29/2026');
        var projectEndDate = new Date('09/20/2026');
        return (React.createElement("div", { className: "control-pane" },
            React.createElement("div", { className: 'control-section' },
                React.createElement("div", { style: { display: 'flex' } },
                    React.createElement("div", { style: { width: '130px', paddingBottom: '10px' } },
                        React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { dataSource: this.dropdownData, fields: this.dropdownFields, value: this.recordCount, change: this.onDropdownChange, placeholder: "5,000 Rows" })),
                    React.createElement("span", { style: { paddingLeft: '20px', fontSize: '15px', marginTop: '5px' } },
                        React.createElement("b", null, "Data initial load time:"),
                        " ",
                        this.state.loadTime,
                        " sec")),
                React.createElement(ej2_react_gantt_1.GanttComponent, { id: "RenderOptimization", dataSource: this.getVirtualData(), enablePredecessorValidation: false, autoCalculateDateScheduling: false, treeColumnIndex: 1, dataBound: this.onDataBound, labelSettings: labelSettings, allowSelection: true, highlightWeekends: true, enableVirtualization: true, taskFields: taskFields, splitterSettings: splitterSettings, height: "650px", width: "100%", taskbarHeight: 25, rowHeight: 46, projectStartDate: projectStartDate, projectEndDate: projectEndDate },
                    React.createElement(ej2_react_gantt_1.ColumnsDirective, null,
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: "TaskID" }),
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: "TaskName", headerText: "Task Name", width: 300 }),
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: "StartDate" }),
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: "Duration" }),
                        React.createElement(ej2_react_gantt_1.ColumnDirective, { field: "Progress" })),
                    React.createElement(ej2_react_gantt_1.Inject, { services: [ej2_react_gantt_1.Selection, ej2_react_gantt_1.VirtualScroll] }))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null,
                    "This sample demonstrates render optimization in Gantt Chart by minimizing DOM updates during rendering. The sample disables ",
                    React.createElement("code", null, "autoCalculateDateScheduling"),
                    " and uses a valid, pre-calculated data source so task dates are not recomputed during rendering, improving initial load performance.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "This demo measures initial data load time and demonstrates render optimization by disabling ",
                    React.createElement("code", null, "autoCalculateDateScheduling"),
                    " and providing a valid (pre-calculated) data source so the Gantt Chart does not recompute task dates during rendering. Combined with virtualization, this reduces DOM updates and improves initial load and scroll performance."),
                React.createElement("p", null,
                    "Gantt component features are segregated into individual feature-wise modules. To use virtual scroll and selection features, inject the ",
                    React.createElement("code", null, "VirtualScroll"),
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
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/gantt/performance#optimizing-performance-with-autocalculatedatescheduling" }, "documentation section"),
                    "."),
                React.createElement("br", null),
                React.createElement("p", null,
                    "Looking for the full React Gantt Chart component overview, features, pricing, and documentation? Visit the ",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/react-components/react-gantt-chart" }, "React Gantt Chart"),
                    " page."))));
    };
    return RenderOptimization;
}(sample_base_1.SampleBase));
exports.RenderOptimization = RenderOptimization;
exports.default = RenderOptimization;
