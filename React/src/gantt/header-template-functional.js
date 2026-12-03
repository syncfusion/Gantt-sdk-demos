"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_1 = require("react");
var ej2_react_gantt_1 = require("@syncfusion/ej2-react-gantt");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
require("./header-template.css");
var HeaderTemplate = function () {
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
        resourceInfo: 'resources',
        child: 'subtasks'
    };
    var resourceFields = {
        id: 'resourceId',
        name: 'resourceName'
    };
    var labelSettings = {
        leftLabel: 'TaskName'
    };
    var splitterSettings = {
        columnIndex: 4
    };
    var projectStartDate = new Date('03/24/2025');
    var projectEndDate = new Date('07/06/2025');
    var taskNameHeaderTemplate = function () {
        return (React.createElement("div", { style: { display: 'flex', alignItems: 'center' } },
            React.createElement("div", { className: "gantttaskName" }),
            React.createElement("b", { className: 'e-header' }, "Task Name")));
    };
    var startDateHeaderTemplate = function () {
        return (React.createElement("div", { style: { display: 'flex', alignItems: 'center' } },
            React.createElement("div", { className: "ganttstartDate" }),
            React.createElement("b", { className: 'e-header' }, "Start Date")));
    };
    var resourceHeaderTemplate = function () {
        return (React.createElement("div", { style: { display: 'inline-flex', alignItems: 'center' } },
            React.createElement("div", { className: "ganttresource" }),
            React.createElement("b", { className: 'e-header' }, "Resources")));
    };
    var durationHeaderTemplate = function () {
        return (React.createElement("div", { style: { display: 'flex', alignItems: 'center' } },
            React.createElement("div", { className: "ganttduration" }),
            React.createElement("b", { className: 'e-header' }, "Duration")));
    };
    var progressHeaderTemplate = function () {
        return (React.createElement("div", { style: { display: 'flex', alignItems: 'center' } },
            React.createElement("div", { className: "ganttprogressTemplate" }),
            React.createElement("b", { className: 'e-header' }, "Progress")));
    };
    return (React.createElement("div", { className: 'control-pane' },
        React.createElement("div", { className: 'control-section' },
            React.createElement(ej2_react_gantt_1.GanttComponent, { id: 'HeaderTemplate', resourceFields: resourceFields, resources: data_1.editingResources, dataSource: data_1.templateData, highlightWeekends: true, splitterSettings: splitterSettings, taskFields: taskFields, labelSettings: labelSettings, height: '650px', taskbarHeight: 25, rowHeight: 46, projectStartDate: projectStartDate, projectEndDate: projectEndDate },
                React.createElement(ej2_react_gantt_1.ColumnsDirective, null,
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'TaskName', headerText: 'Job Name', headerTemplate: taskNameHeaderTemplate, width: '250' }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'StartDate', headerTemplate: startDateHeaderTemplate }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'resources', headerTemplate: resourceHeaderTemplate }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'Duration', headerTemplate: durationHeaderTemplate }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'Progress', headerTemplate: progressHeaderTemplate })),
                React.createElement(ej2_react_gantt_1.Inject, { services: [ej2_react_gantt_1.Selection, ej2_react_gantt_1.DayMarkers] }))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "This sample demonstrates the Gantt header template feature. In this sample, custom icons have been shown in the column headers.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null,
                "The Gantt provides a way to define a custom element in header element. The ",
                React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/gantt/columnModel/#headertemplate" }, "columns -> headerTemplate"),
                " property accepts the template for the header cell."),
            React.createElement("p", null, "In this demo, we have rendered the customized template for all column headers."),
            React.createElement("p", null,
                "Gantt component features are segregated into individual feature-wise modules. To use selection feature, we need to inject the ",
                React.createElement("code", null, "Selection"),
                " into the ",
                React.createElement("code", null, "Inject Services"),
                " section."),
            React.createElement("br", null),
            React.createElement("p", null,
                "More information on the Essential",
                React.createElement("sup", null, "\u00AE"),
                " React Gantt Chart can be found in this ",
                React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/gantt/columns/column-headers#customize-header-using-template" }, "columns"),
                " documentation section."),
            React.createElement("br", null),
            React.createElement("p", null,
                "Looking for the full React Gantt Chart component overview, features, pricing, and documentation? Visit the ",
                React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/react-components/react-gantt-chart" }, "React Gantt Chart"),
                " page."))));
};
exports.default = HeaderTemplate;
