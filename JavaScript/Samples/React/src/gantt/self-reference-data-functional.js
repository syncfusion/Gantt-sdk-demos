"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_1 = require("react");
var ej2_react_gantt_1 = require("@syncfusion/ej2-react-gantt");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
var SelfReferenceData = function () {
    (0, react_1.useEffect)(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var taskFields = {
        id: 'taskID',
        name: 'taskName',
        startDate: 'startDate',
        endDate: 'endDate',
        duration: 'duration',
        progress: 'progress',
        dependency: 'predecessor',
        parentID: 'parentID'
    };
    var labelSettings = {
        leftLabel: 'taskName'
    };
    var splitterSettings = {
        columnIndex: 2
    };
    var projectStartDate = new Date('01/28/2025');
    var projectEndDate = new Date('03/30/2025');
    return (React.createElement("div", { className: 'control-pane' },
        React.createElement("div", { className: 'control-section' },
            React.createElement(ej2_react_gantt_1.GanttComponent, { id: 'SelfReferenceData', dataSource: data_1.selfData, highlightWeekends: true, allowSelection: true, treeColumnIndex: 1, splitterSettings: splitterSettings, taskFields: taskFields, labelSettings: labelSettings, height: '650px', taskbarHeight: 25, rowHeight: 46, projectStartDate: projectStartDate, projectEndDate: projectEndDate },
                React.createElement(ej2_react_gantt_1.ColumnsDirective, null,
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'taskID', width: '80' }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'taskName', width: '250' }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'startDate' }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'endDate' }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'duration' }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'predecessor' }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'progress' })),
                React.createElement(ej2_react_gantt_1.Inject, { services: [ej2_react_gantt_1.Selection, ej2_react_gantt_1.DayMarkers] }))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null,
                "This sample demonstrates binding self-referential data to the Gantt Chart using the ",
                React.createElement("code", null, "parentID"),
                " field to define parent-child task relationships.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null,
                "This sample demonstrates how to bind self-referential flat data to the Gantt component. Self-referential data uses a ",
                React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/gantt/taskFieldsModel/#parentid" }, "parentID"),
                " field to establish hierarchical relationships between tasks, allowing flat data structures to be displayed as hierarchical task trees."),
            React.createElement("p", null,
                "In this example, a flat collection of task records is converted into a hierarchical structure by mapping the ",
                React.createElement("code", null, "ParentID"),
                " field. This enables the Gantt Chart to display parent and child tasks without requiring a nested data source. The Gantt Chart supports binding data from local collections or remote services through the ",
                React.createElement("code", null, "DataManager"),
                " property. Here, a local array of JavaScript objects is used as the data source."),
            React.createElement("p", null,
                "Gantt component features are segregated into individual feature-wise modules. To use a selection and marker features, we need to inject the ",
                React.createElement("code", null, "Selection"),
                " and ",
                React.createElement("code", null, "DayMarkers"),
                " into the ",
                React.createElement("code", null, "Inject Services"),
                " section."),
            React.createElement("br", null),
            React.createElement("p", null,
                "More information on the Essential",
                React.createElement("sup", null, "\u00AE"),
                " React Gantt Chart can be found in this ",
                React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/gantt/data-binding#self-referential-data-binding-flat-data" }, "data binding"),
                " documentation section."),
            React.createElement("br", null),
            React.createElement("p", null,
                "Looking for the full React Gantt Chart component overview, features, pricing, and documentation? Visit the ",
                React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/react-components/react-gantt-chart" }, "React Gantt Chart"),
                " page."))));
};
exports.default = SelfReferenceData;
