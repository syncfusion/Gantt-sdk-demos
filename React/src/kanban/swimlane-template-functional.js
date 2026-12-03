"use strict";
var _this = this;
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_1 = require("react");
var ej2_base_1 = require("@syncfusion/ej2-base");
var ej2_react_kanban_1 = require("@syncfusion/ej2-react-kanban");
var sample_base_1 = require("../common/sample-base");
require("./swimlane-template.css");
var dataSource = require("./datasource.json");
/**
 * Kanban Swimlane Template sample
 */
var SwimlaneTemplate = function () {
    (0, react_1.useEffect)(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var data = (0, ej2_base_1.extend)([], dataSource.kanbanData, null, true);
    var rowTemplate = function (props) {
        var src = "src/kanban/images/" + props.keyField + ".png";
        return (React.createElement("div", { className: "swimlane-template e-swimlane-template-table" },
            React.createElement("div", { className: "e-swimlane-row-text" },
                React.createElement("img", { src: src, alt: props.keyField }),
                React.createElement("span", null, props.textField))));
    };
    var template = rowTemplate;
    return (React.createElement("div", { className: "kanban-control-section" },
        React.createElement("div", { className: "control-section" },
            React.createElement("div", { className: "control-wrapper" },
                React.createElement(ej2_react_kanban_1.KanbanComponent, { id: "kanban", cssClass: "kanban-swimlane-template", keyField: "Status", dataSource: data, cardSettings: { contentField: "Summary", headerField: "Id" }, swimlaneSettings: {
                        keyField: "Assignee",
                        template: template.bind(_this),
                    } },
                    React.createElement(ej2_react_kanban_1.ColumnsDirective, null,
                        React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "To Do", keyField: "Open" }),
                        React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "In Progress", keyField: "InProgress" }),
                        React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "Testing", keyField: "Testing" }),
                        React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "Done", keyField: "Close" }))))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "This sample demonstrates swimlane template customization in the Kanban component, enabling workflow items to be organized and presented with personalized swimlane headers for improved task visualization.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null,
                "This sample demonstrates swimlane header customization in the Kanban component using the ",
                React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/kanban/swimlane#template", target: "_blank" }, "swimlaneSettings.template"),
                " property. A custom template can be defined using a string template or an HTML element to personalize the appearance of swimlane headers."),
            React.createElement("p", null, "In this sample, each swimlane header is rendered with resource-specific information, including an avatar image and assignee details, providing a more intuitive and visually engaging way to identify workflow ownership."),
            React.createElement("p", null,
                "More information on the Essential",
                React.createElement("sup", null, "\u00AE"),
                " JS2 Kanban board can be found in this ",
                React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/kanban/swimlane#template", target: "_blank" }, "swimlane template"),
                " documentation section."),
            React.createElement("p", null,
                "Looking for the full React Kanban component overview, features, pricing and documentation? Visit the ",
                React.createElement("a", { href: "https://www.syncfusion.com/gantt-sdk/react-kanban-board", target: "_blank" }, "React Kanban"),
                " page."))));
};
exports.default = SwimlaneTemplate;
