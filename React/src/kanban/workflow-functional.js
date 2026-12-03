"use strict";
var _this = this;
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_1 = require("react");
var ej2_base_1 = require("@syncfusion/ej2-base");
var ej2_react_kanban_1 = require("@syncfusion/ej2-react-kanban");
var sample_base_1 = require("../common/sample-base");
var dataSource = require("./datasource.json");
require("./workflow.css");
/**
 * Kanban Workflow sample
 */
var Workflow = function () {
    (0, react_1.useEffect)(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var data = (0, ej2_base_1.extend)([], dataSource.kanbanPizzaData, null, true);
    var cardTemplate = function (props) {
        var src = "src/kanban/images/" + props.ImageURL;
        return (React.createElement("div", { className: "card-template" },
            React.createElement("div", { className: "e-card-header" },
                React.createElement("div", { className: "e-card-header-caption" },
                    React.createElement("div", { className: "e-card-header-title e-tooltip-text" }, props.Title))),
            React.createElement("div", { className: "e-card-content e-tooltip-text" },
                React.createElement("div", { className: "e-text" }, props.Description),
                React.createElement("div", { className: "e-card-kanban-image" },
                    React.createElement("img", { src: src, alt: "" }))),
            React.createElement("div", { className: "e-card-custom-footer" }, props.Tags.split(",").map(function (tag, index) { return (React.createElement("div", { key: "tag-".concat(index), className: "e-card-tag-field" }, tag)); }))));
    };
    return (React.createElement("div", { className: "kanban-control-section" },
        React.createElement("div", { className: "col-lg-12 control-section" },
            React.createElement("div", { className: "control-wrapper" },
                React.createElement(ej2_react_kanban_1.KanbanComponent, { cssClass: "kanban-workflow", id: "kanban", keyField: "Category", dataSource: data, cardSettings: {
                        headerField: "Id",
                        contentField: "Description",
                        template: cardTemplate.bind(_this),
                    } },
                    React.createElement(ej2_react_kanban_1.ColumnsDirective, null,
                        React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "Order", keyField: "Order", transitionColumns: ["Ready to Serve", "Ready to Deliver"], allowToggle: true, allowDrop: false }),
                        React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "Ready to Serve", keyField: "Ready to Serve", allowToggle: true, transitionColumns: ["Served"] }),
                        React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "Home Delivery", keyField: "Ready to Deliver", allowToggle: true, transitionColumns: ["Delivered"] }),
                        React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "Delivered", keyField: "Delivered,Served", allowToggle: true, allowDrag: false }))))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "This sample demonstrates workflow customization in the Kanban component, enabling controlled card transitions between workflow stages based on predefined business rules.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null,
                "In this sample, you can drag a card from the ",
                React.createElement("strong", null, "Order"),
                " column and drop it into the",
                React.createElement("strong", null, "Ready to Serve"),
                " or ",
                React.createElement("strong", null, "Home Delivery"),
                " columns. You cannot, however, drag a card from the ",
                React.createElement("strong", null, "Delivered"),
                " column, and you cannot drop a card into the",
                React.createElement("strong", null, "Order"),
                " column. These restrictions are controlled using the following properties:"),
            React.createElement("ul", null,
                React.createElement("li", null,
                    "The ",
                    React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/api/kanban/columnsmodel#transitioncolumns", target: "_blank" }, "transitionColumns"),
                    " property is used to allow card transitions only to the specified columns."),
                React.createElement("li", null,
                    "The ",
                    React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/api/kanban/columnsmodel#allowdrag", target: "_blank" }, "allowDrag"),
                    " property is used to enable or disable the drag action of a column."),
                React.createElement("li", null,
                    "The ",
                    React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/api/kanban/columnsmodel#allowdrop", target: "_blank" }, "allowDrop"),
                    " property is used to enable or disable the drop action of a column.")),
            React.createElement("p", null,
                "More information on the Essential",
                React.createElement("sup", null, "\u00AE"),
                " JS2 Kanban board can be found in this ",
                React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/api/kanban/columnsmodel#transitioncolumns", target: "_blank" }, "transition columns"),
                " documentation section."),
            React.createElement("p", null,
                "Looking for the full React Kanban component overview, features, pricing and documentation? Visit the ",
                React.createElement("a", { href: "https://www.syncfusion.com/gantt-sdk/react-kanban-board", target: "_blank" }, "React Kanban"),
                " page."))));
};
exports.default = Workflow;
