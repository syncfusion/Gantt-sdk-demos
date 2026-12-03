"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Default = void 0;
var React = require("react");
var ej2_base_1 = require("@syncfusion/ej2-base");
var ej2_react_kanban_1 = require("@syncfusion/ej2-react-kanban");
var sample_base_1 = require("../common/sample-base");
var dataSource = require("./datasource.json");
require("./default.css");
/**
 * Kanban Default sample
 */
var Default = /** @class */ (function (_super) {
    __extends(Default, _super);
    function Default() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.data = (0, ej2_base_1.extend)([], dataSource.kanbanData, null, true);
        return _this;
    }
    Default.prototype.render = function () {
        return (React.createElement("div", { className: 'kanban-control-section' },
            React.createElement("div", { className: 'col-lg-12 control-section' },
                React.createElement("div", { className: 'control-wrapper' },
                    React.createElement(ej2_react_kanban_1.KanbanComponent, { id: "kanban", keyField: "Status", dataSource: this.data, cardSettings: { contentField: "Summary", headerField: "Id", tagsField: 'Tags', grabberField: 'Color', footerCssField: 'ClassName' } },
                        React.createElement(ej2_react_kanban_1.ColumnsDirective, null,
                            React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "To Do", keyField: "Open" }),
                            React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "In Progress", keyField: "InProgress" }),
                            React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "Testing", keyField: "Testing" }),
                            React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "Done", keyField: "Close" }))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates the basic Kanban board functionality, including data binding, column mapping, card rendering, and drag-and-drop interactions. Cards are organized into workflow stages and can be moved across columns to reflect status changes.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "The Kanban board is populated using a predefined data source and displays tasks across multiple workflow stages. Tasks are grouped into columns based on the field configured through the keyField property."),
                React.createElement("p", null, "In this example, the board is configured using the following core Kanban properties:"),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/kanban/data-binding", target: "_blank" }, "dataSource"),
                        " - Binds the task collection to the Kanban board."),
                    React.createElement("li", null,
                        React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/kanban/columns", target: "_blank" }, "columns"),
                        " - Defines the workflow stages displayed on the board."),
                    React.createElement("li", null,
                        React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/api/kanban/index-default#keyfield", target: "_blank" }, "keyField"),
                        " - Maps task status values to their corresponding columns."),
                    React.createElement("li", null,
                        React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/api/kanban/index-default#cardsettings", target: "_blank" }, "cardSettings"),
                        " - Configures the information displayed within each card.")),
                React.createElement("p", null, "Cards can be dragged and dropped between columns to update workflow status. The board also supports visual customization through card templates, tags, priorities, and resource indicators."),
                React.createElement("p", null,
                    "More information on the Essential",
                    React.createElement("sup", null, "\u00AE"),
                    " JS2 Kanban board can be found in this ",
                    React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/kanban/getting-started/", target: "_blank" }, "documentation section"),
                    "."),
                React.createElement("p", null,
                    "Looking for the full React Kanban component overview, features, pricing and documentation? Visit the ",
                    React.createElement("a", { href: "https://www.syncfusion.com/gantt-sdk/react-kanban-board", target: "_blank" }, "React Kanban"),
                    " page."))));
    };
    return Default;
}(sample_base_1.SampleBase));
exports.Default = Default;
