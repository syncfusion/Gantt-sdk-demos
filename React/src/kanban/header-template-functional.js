"use strict";
var _this = this;
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_1 = require("react");
var ej2_base_1 = require("@syncfusion/ej2-base");
var ej2_react_kanban_1 = require("@syncfusion/ej2-react-kanban");
var sample_base_1 = require("../common/sample-base");
require("./header-template.css");
var dataSource = require("./datasource.json");
/**
 * Kanban Header Template sample
 */
var HeaderTemplate = function () {
    (0, react_1.useEffect)(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var data = (0, ej2_base_1.extend)([], dataSource.kanbanData, null, true);
    var columnTemplate = function (props) {
        return (React.createElement("div", { className: "header-template-wrap" },
            React.createElement("div", { className: "header-icon e-icons " + props.keyField }),
            React.createElement("div", { className: "header-text" }, props.headerText)));
    };
    return (React.createElement("div", { className: "kanban-control-section" },
        React.createElement("div", { className: "control-section" },
            React.createElement("div", { className: "control-wrapper" },
                React.createElement(ej2_react_kanban_1.KanbanComponent, { cssClass: "kanban-header", id: "kanban", keyField: "Status", dataSource: data, cardSettings: { contentField: "Summary", headerField: "Id" } },
                    React.createElement(ej2_react_kanban_1.ColumnsDirective, null,
                        React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "To Do", keyField: "Open", template: columnTemplate.bind(_this) }),
                        React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "In Progress", keyField: "InProgress", template: columnTemplate.bind(_this) }),
                        React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "In Review", keyField: "Review", template: columnTemplate.bind(_this) }),
                        React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "Done", keyField: "Close", template: columnTemplate.bind(_this) }))))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "This sample demonstrates header template customization in the Kanban component, enabling column headers to be personalized with custom content and visual elements for an enhanced user experience.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null,
                "The Kanban provides an option to customize its column header using the ",
                React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/kanban/columns#header-template", target: "_blank" }, "header template"),
                " property, which accepts the string or HTML element\u2019s ID value that is used as the template for the header. In this demo, each header is rendered with a priority icon (Open, InProgress, Review, or Close) followed by the column title."),
            React.createElement("p", null,
                "More information on the Essential",
                React.createElement("sup", null, "\u00AE"),
                " JS2 Kanban board can be found in this ",
                React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/kanban/columns#header-template", target: "_blank" }, "header template"),
                " documentation section."),
            React.createElement("p", null,
                "Looking for the full React Kanban component overview, features, pricing and documentation? Visit the ",
                React.createElement("a", { href: "https://www.syncfusion.com/gantt-sdk/react-kanban-board", target: "_blank" }, "React Kanban"),
                " page."))));
};
exports.default = HeaderTemplate;
