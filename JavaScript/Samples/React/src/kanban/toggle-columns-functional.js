"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_1 = require("react");
var ej2_base_1 = require("@syncfusion/ej2-base");
var ej2_react_kanban_1 = require("@syncfusion/ej2-react-kanban");
var sample_base_1 = require("../common/sample-base");
var dataSource = require("./datasource.json");
/**
 * Kanban Toggle Columns sample
 */
var ToggleColumns = function () {
    (0, react_1.useEffect)(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var data = (0, ej2_base_1.extend)([], dataSource.kanbanData, null, true);
    return (React.createElement("div", { className: "kanban-control-section" },
        React.createElement("div", { className: "col-lg-12 control-section" },
            React.createElement("div", { className: "control-wrapper" },
                React.createElement(ej2_react_kanban_1.KanbanComponent, { id: "kanban", keyField: "Status", dataSource: data, cardSettings: { contentField: "Summary", headerField: "Id" } },
                    React.createElement(ej2_react_kanban_1.ColumnsDirective, null,
                        React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "To Do", keyField: "Open", allowToggle: true }),
                        React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "In Progress", keyField: "InProgress", allowToggle: true }),
                        React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "Testing", keyField: "Testing", allowToggle: true, isExpanded: false }),
                        React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "Done", keyField: "Close", allowToggle: true }))))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "This sample demonstrates the column toggling functionality of the Kanban component, enabling users to expand or collapse columns to optimize board layout and improve workflow visibility.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null, "This sample demonstrates the column toggling functionality of the Kanban component, which allows columns to be expanded or collapsed to optimize available space and improve board readability. When a column is collapsed, the remaining columns automatically adjust to utilize the available layout space."),
            React.createElement("p", null, "The following column properties are used to configure this behavior:"),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("code", null, "allowToggle"),
                    ": Enables expand and collapse functionality for a column."),
                React.createElement("li", null,
                    React.createElement("code", null, "isExpanded"),
                    ": Specifies the initial expanded or collapsed state of a column when the board is rendered.")),
            React.createElement("p", null,
                "More information on the Essential",
                React.createElement("sup", null, "\u00AE"),
                " JS2 Kanban board can be found in this ",
                React.createElement("a", { href: "https://ej2.syncfusion.com/documentation/kanban/columns#toggle-columns", target: "_blank" }, "toggle column"),
                " documentation section."),
            React.createElement("p", null,
                "Looking for the full React Kanban component overview, features, pricing and documentation? Visit the ",
                React.createElement("a", { href: "https://www.syncfusion.com/gantt-sdk/react-kanban-board", target: "_blank" }, "React Kanban"),
                " page."))));
};
exports.default = ToggleColumns;
