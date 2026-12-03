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
exports.StackedHeader = void 0;
var React = require("react");
var ej2_base_1 = require("@syncfusion/ej2-base");
var ej2_react_kanban_1 = require("@syncfusion/ej2-react-kanban");
var sample_base_1 = require("../common/sample-base");
var dataSource = require("./datasource.json");
/**
 * Kanban StackedHeader sample
 */
var StackedHeader = /** @class */ (function (_super) {
    __extends(StackedHeader, _super);
    function StackedHeader() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.data = (0, ej2_base_1.extend)([], dataSource.kanbanData, null, true);
        return _this;
    }
    StackedHeader.prototype.render = function () {
        return (React.createElement("div", { className: 'kanban-control-section' },
            React.createElement("div", { className: 'col-lg-12 control-section' },
                React.createElement("div", { className: 'control-wrapper' },
                    React.createElement(ej2_react_kanban_1.KanbanComponent, { id: "kanban", cssClass: "kanban-overview", keyField: "Status", dataSource: this.data, cardSettings: { contentField: "Summary", headerField: "Id" } },
                        React.createElement(ej2_react_kanban_1.ColumnsDirective, null,
                            React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "Open", keyField: "Open" }),
                            React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "In Progress", keyField: "InProgress" }),
                            React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "In Review", keyField: "Review" }),
                            React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "Completed", keyField: "Close" })),
                        React.createElement(ej2_react_kanban_1.StackedHeadersDirective, null,
                            React.createElement(ej2_react_kanban_1.StackedHeaderDirective, { text: 'To Do', keyFields: 'Open' }),
                            React.createElement(ej2_react_kanban_1.StackedHeaderDirective, { text: 'Development Phase', keyFields: 'InProgress, Review' }),
                            React.createElement(ej2_react_kanban_1.StackedHeaderDirective, { text: 'Done', keyFields: 'Close' }))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates the stacked header functionality of the Kanban component, enabling related workflow columns to be grouped under shared headers for improved organization and readability.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "This sample demonstrates the stacked header functionality of the Kanban component using the",
                    React.createElement("code", null, "stackedHeaders"),
                    " property. Stacked headers provide an additional header row that groups related columns under a common category, making workflow stages easier to organize and understand."),
                React.createElement("p", null,
                    "In this sample, individual status columns are grouped into broader workflow phases by configuring the ",
                    React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/api/kanban/stackedheadersmodel#text", target: "_blank" }, "text"),
                    " and ",
                    React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/api/kanban/stackedheadersmodel#keyfields", target: "_blank" }, "keyFields"),
                    " properties of the ",
                    React.createElement("code", null, "stackedHeaders"),
                    " collection."),
                React.createElement("p", null,
                    "More information on the Essential",
                    React.createElement("sup", null, "\u00AE"),
                    " JS2 Kanban board can be found in this ",
                    React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/kanban/columns#stacked-headers", target: "_blank" }, "stacked header"),
                    " documentation section."),
                React.createElement("p", null,
                    "Looking for the full React Kanban component overview, features, pricing and documentation? Visit the ",
                    React.createElement("a", { href: "https://www.syncfusion.com/gantt-sdk/react-kanban-board", target: "_blank" }, "React Kanban"),
                    " page."))));
    };
    return StackedHeader;
}(sample_base_1.SampleBase));
exports.StackedHeader = StackedHeader;
