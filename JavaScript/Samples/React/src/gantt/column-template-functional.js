"use strict";
var _this = this;
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_1 = require("react");
var ej2_react_gantt_1 = require("@syncfusion/ej2-react-gantt");
var data_1 = require("./data");
var sample_base_1 = require("../common/sample-base");
var ColumnTemplate = function () {
    (0, react_1.useEffect)(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var columnTemplate = function (props) {
        var src = 'src/gantt/images/' + props.ganttProperties.resourceNames + '.png';
        if ((props.ganttProperties.resourceNames)) {
            var gantt = document.getElementsByClassName('e-gantt')[0].ej2_instances[0];
            if (gantt.enableRtl) {
                return (React.createElement("div", { className: 'columnTemplate' },
                    React.createElement("img", { src: src, height: '40px', width: '40px', alt: props.ganttProperties.resourceNames }),
                    React.createElement("div", { style: { display: "inline-block", width: '100%', position: "relative", right: "30px" } }, props.ganttProperties.resourceNames)));
            }
            else {
                return (React.createElement("div", { className: 'columnTemplate' },
                    React.createElement("img", { src: src, height: '40px', width: '40px', alt: props.ganttProperties.resourceNames }),
                    React.createElement("div", { style: { display: "inline-block", width: '100%', position: "relative", left: "10px" } }, props.ganttProperties.resourceNames)));
            }
        }
        else {
            return React.createElement("div", null);
        }
    };
    var template = columnTemplate.bind(_this);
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
        columnIndex: 3
    };
    var projectStartDate = new Date('03/24/2025');
    var projectEndDate = new Date('06/01/2025');
    return (React.createElement("div", { className: 'control-pane' },
        React.createElement("div", { className: 'control-section' },
            React.createElement(ej2_react_gantt_1.GanttComponent, { id: 'ColumnTemplate', rowHeight: 60, resourceFields: resourceFields, resources: data_1.editingResources, dataSource: data_1.templateData, highlightWeekends: true, treeColumnIndex: 1, splitterSettings: splitterSettings, taskFields: taskFields, labelSettings: labelSettings, height: '650px', taskbarHeight: 25, projectStartDate: projectStartDate, projectEndDate: projectEndDate },
                React.createElement(ej2_react_gantt_1.ColumnsDirective, null,
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'TaskID', headerText: 'Task ID', width: '100', textAlign: "Left" }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'TaskName', headerText: 'Name', width: '280' }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'resources', headerText: 'Resources', width: '250', template: template }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'StartDate', width: '150' }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'Duration', width: '150' }),
                    React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'Progress', width: '150' })),
                React.createElement(ej2_react_gantt_1.Inject, { services: [ej2_react_gantt_1.Selection] }))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "This sample demonstrates column template customization in the Gantt Chart. The Resources column is rendered using a custom template that displays resource images along with their names.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null,
                "The Gantt Chart supports custom column templates through the ",
                React.createElement("code", null,
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/gantt/columnModel/#template" }, "template")),
                " property of a column. Templates enable rich cell rendering with custom HTML content, images, icons, and formatted data. In this example, the Resources column is customized to display resource images together with resource names, providing a more visually informative presentation of assigned resources. Column templates can be used to tailor the appearance of individual cells and create customized layouts based on application requirements."),
            React.createElement("p", null,
                "Gantt component features are segregated into individual feature-wise modules. To use selection, we need to inject the ",
                React.createElement("code", null, "Selection"),
                " into the ",
                React.createElement("code", null, "Inject Services"),
                " section."),
            React.createElement("br", null),
            React.createElement("p", null,
                "More information on the Essential",
                React.createElement("sup", null, "\u00AE"),
                " React Gantt Chart can be found in this ",
                React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/gantt/columns/column-template" }, "column template"),
                " documentation section."),
            React.createElement("br", null),
            React.createElement("p", null,
                "Looking for the full React Gantt Chart component overview, features, pricing, and documentation? Visit the ",
                React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/react-components/react-gantt-chart" }, "React Gantt Chart"),
                " page."))));
};
exports.default = ColumnTemplate;
