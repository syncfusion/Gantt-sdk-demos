"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_1 = require("react");
var ej2_react_gantt_1 = require("@syncfusion/ej2-react-gantt");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
var Sorting = function () {
    (0, react_1.useEffect)(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var taskFields = {
        id: 'TaskID',
        name: 'TaskName',
        startDate: 'StartDate',
        endDate: 'EndDate',
        duration: 'Duration',
        progress: 'Progress',
        dependency: 'Predecessor',
        parentID: 'ParentId'
    };
    var labelSettings = {
        leftLabel: 'TaskName'
    };
    var splitterSettings = {
        columnIndex: 2
    };
    var sortSettings = {
        columns: [{ field: 'TaskName', direction: 'Ascending' }, { field: 'TaskID', direction: 'Ascending' }]
    };
    var projectStartDate = new Date('03/26/2025');
    var projectEndDate = new Date('09/01/2025');
    return (React.createElement("div", { className: 'control-pane' },
        React.createElement("div", { className: 'control-section' },
            React.createElement(ej2_react_gantt_1.GanttComponent, { id: 'Sorting', dataSource: data_1.editingData, highlightWeekends: true, allowSelection: true, taskFields: taskFields, splitterSettings: splitterSettings, treeColumnIndex: 1, labelSettings: labelSettings, height: '650px', taskbarHeight: 25, rowHeight: 46, selectedRowIndex: 0, sortSettings: sortSettings, allowSorting: true, projectStartDate: projectStartDate, projectEndDate: projectEndDate },
                React.createElement(ej2_react_gantt_1.ColumnsDirective, null,
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'TaskID', visible: false, width: '80' }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'TaskName', width: '250' }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'StartDate' }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'EndDate' }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'Duration' }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'Progress' })),
                React.createElement(ej2_react_gantt_1.Inject, { services: [ej2_react_gantt_1.Selection, ej2_react_gantt_1.DayMarkers, ej2_react_gantt_1.Sort] }))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "This sample demonstrates the sorting feature in the Gantt Chart. To sort multiple columns, hold the CTRL key and click the desired column headers.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null,
                "The Gantt Chart supports both single-column and multi-column sorting, allowing task data to be arranged in ascending or descending order. Sorting can be enabled by setting the ",
                React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/gantt#allowsorting" }, "allowSorting"),
                " to ",
                React.createElement("code", null, "true"),
                "."),
            React.createElement("p", null, "To sort a column, click its header. Repeated clicks toggle the sort direction between ascending and descending order. Sort indicators in the column header visually represent the current sort direction."),
            React.createElement("p", null,
                "Multi-sorting is enabled by default. To sort by multiple columns, hold the ",
                React.createElement("strong", null, "CTRL"),
                " key and click additional column headers. To remove sorting from a column, hold the ",
                React.createElement("strong", null, "SHIFT"),
                " key and click its header. In this example, initial multi-column sorting is applied using the ",
                React.createElement("code", null, "sortSettings"),
                " property to sort tasks by ",
                React.createElement("strong", null, "Task Name"),
                " and ",
                React.createElement("strong", null, "Task ID"),
                " in ascending order."),
            React.createElement("p", null,
                "Gantt component features are segregated into individual feature-wise modules. To use a selection, markers and sorting features, we need to inject the ",
                React.createElement("code", null, "Selection"),
                ", ",
                React.createElement("code", null, "DayMarkers"),
                " and ",
                React.createElement("code", null, "Sort"),
                " into the ",
                React.createElement("code", null, "Inject Services"),
                " section."),
            React.createElement("br", null),
            React.createElement("p", null,
                "More information on the Essential",
                React.createElement("sup", null, "\u00AE"),
                " React Gantt Chart can be found in this ",
                React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/gantt/sorting" }, "sorting"),
                " documentation section."),
            React.createElement("br", null),
            React.createElement("p", null,
                "Looking for the full React Gantt Chart component overview, features, pricing, and documentation? Visit the ",
                React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/react-components/react-gantt-chart" }, "React Gantt Chart"),
                " page."))));
};
exports.default = Sorting;
