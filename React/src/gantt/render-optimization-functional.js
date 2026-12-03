"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_1 = require("react");
var ej2_react_gantt_1 = require("@syncfusion/ej2-react-gantt");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
var RenderOptimization = function () {
    (0, react_1.useEffect)(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var recordCount = (0, react_1.useRef)(5000);
    var _a = (0, react_1.useState)(recordCount.current), count = _a[0], setCount = _a[1];
    var dropdownData = [
        { Text: '5,000 Rows', Value: '5000' },
        { Text: '10,000 Rows', Value: '10000' },
    ];
    var dropdownFields = { text: 'Text', value: 'Value' };
    var _b = (0, react_1.useState)(''), loadTime = _b[0], setLoadTime = _b[1];
    var _c = (0, react_1.useState)(new Date()), startLoadTime = _c[0], setStartLoadTime = _c[1];
    var shouldCalculateLoadTime = (0, react_1.useRef)(true);
    var virtualData = (0, data_1.generateVirtualData)(Number(count));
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
    var loadGanttData = function () {
        setStartLoadTime(new Date());
        shouldCalculateLoadTime.current = true;
    };
    var onDropdownChange = function (e) {
        setCount(e.value);
        loadGanttData();
    };
    var onDataBound = function () {
        if (shouldCalculateLoadTime.current && startLoadTime) {
            shouldCalculateLoadTime.current = false;
            var endLoadTime = new Date();
            var diff = endLoadTime.getTime() - startLoadTime.getTime();
            setLoadTime((diff / 1000).toFixed(2));
        }
    };
    return (React.createElement("div", { className: "control-pane" },
        React.createElement("div", { className: 'control-section' },
            React.createElement("div", { style: { display: 'flex' } },
                React.createElement("div", { style: { width: '130px', paddingBottom: '10px' } },
                    React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { dataSource: dropdownData, fields: dropdownFields, value: recordCount, change: onDropdownChange, placeholder: "5,000 Rows" })),
                React.createElement("span", { style: { paddingLeft: '20px', fontSize: '15px', marginTop: '5px' } },
                    React.createElement("b", null, "Data initial load time:"),
                    " ",
                    loadTime,
                    " sec")),
            React.createElement(ej2_react_gantt_1.GanttComponent, { id: "RenderOptimization", dataSource: virtualData, enablePredecessorValidation: false, autoCalculateDateScheduling: false, treeColumnIndex: 1, dataBound: onDataBound, labelSettings: labelSettings, allowSelection: true, highlightWeekends: true, enableVirtualization: true, taskFields: taskFields, splitterSettings: splitterSettings, height: "650px", width: "100%", taskbarHeight: 25, rowHeight: 46, projectStartDate: projectStartDate, projectEndDate: projectEndDate },
                React.createElement(ej2_react_gantt_1.ColumnsDirective, null,
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: "TaskID" }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: "TaskName", headerText: "Task Name", width: 300 }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: "StartDate" }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: "Duration" }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: "Progress" })),
                React.createElement(ej2_react_gantt_1.Inject, { services: [ej2_react_gantt_1.Selection, ej2_react_gantt_1.VirtualScroll] }))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null,
                "This sample demonstrates render optimization in Gantt by minimizing DOM updates during rendering. The sample disables ",
                React.createElement("code", null, "autoCalculateDateScheduling"),
                " and uses a valid, pre-calculated data source so task dates are not recomputed during rendering, improving initial load performance.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null,
                "This demo measures initial data load time and demonstrates render optimization by disabling ",
                React.createElement("code", null, "autoCalculateDateScheduling"),
                " and providing a valid (pre-calculated) data source so the Gantt does not recompute task dates during rendering. When combined with virtualization, this reduces DOM updates and improves both initial load and scroll performance."),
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
exports.default = RenderOptimization;
