"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_1 = require("react");
var ej2_react_gantt_1 = require("@syncfusion/ej2-react-gantt");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
var Resizing = function () {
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
        rightLabel: 'TaskName'
    };
    var splitterSettings = {
        columnIndex: 6
    };
    var projectStartDate = new Date('03/30/2025');
    var projectEndDate = new Date('07/20/2025');
    return (React.createElement("div", { className: 'control-pane' },
        React.createElement("div", { className: 'control-section' },
            React.createElement(ej2_react_gantt_1.GanttComponent, { id: 'Resizing', treeColumnIndex: 1, allowResizing: true, dataSource: data_1.projectNewData, highlightWeekends: true, splitterSettings: splitterSettings, taskFields: taskFields, labelSettings: labelSettings, height: '650px', taskbarHeight: 25, rowHeight: 46, projectStartDate: projectStartDate, projectEndDate: projectEndDate },
                React.createElement(ej2_react_gantt_1.ColumnsDirective, null,
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'TaskID', headerText: 'ID', width: '80' }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'TaskName', headerText: 'Job Name', width: '250', minWidth: '120', maxWidth: '300' }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'StartDate', headerText: 'Start Date', minWidth: '8', width: '135' }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'EndDate', headerText: 'End Date', minWidth: '8', width: '135' }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'Duration', headerText: 'Duration', allowResizing: false, width: '120' }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'Progress', headerText: 'Progress', minWidth: '8', textAlign: 'Right', width: '120' }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'Predecessor', headerText: 'Dependency', minWidth: '8', textAlign: 'Left', width: '135' })),
                React.createElement(ej2_react_gantt_1.Inject, { services: [ej2_react_gantt_1.Selection, ej2_react_gantt_1.Resize] }))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "This sample demonstrates column resizing in the Gantt Chart. Resize a column by dragging the right edge of its header to adjust the column width.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null,
                "Columns can be resized interactively by dragging the right edge of a column header. Individual columns can also define ",
                React.createElement("code", null, "minWidth"),
                " and ",
                React.createElement("code", null, "maxWidth"),
                " values to restrict resizing within a specified range. To enable resizing, set the ",
                React.createElement("code", null,
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/gantt/columnModel/#allowresizing" }, "allowResizing")),
                " property to ",
                React.createElement("code", null, "true"),
                "."),
            React.createElement("p", null,
                "In this sample, the ",
                React.createElement("code", null, "Task Name"),
                " column can be resized between 120 and 300 pixels, while resizing is disabled for the ",
                React.createElement("code", null, "Duration"),
                " column using the column-level ",
                React.createElement("code", null,
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/gantt/columnModel/#allowresizing" }, "allowResizing")),
                " property."),
            React.createElement("p", null,
                "Gantt component features are segregated into individual feature-wise modules. To use Resize and selection features, we need to inject ",
                React.createElement("code", null, "Resize"),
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
                React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/gantt/columns/column-resizing" }, "columns resizing"),
                " documentation section."),
            React.createElement("br", null),
            React.createElement("p", null,
                "Looking for the full React Gantt Chart component overview, features, pricing, and documentation? Visit the ",
                React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/react-components/react-gantt-chart" }, "React Gantt Chart"),
                " page."))));
};
exports.default = Resizing;
