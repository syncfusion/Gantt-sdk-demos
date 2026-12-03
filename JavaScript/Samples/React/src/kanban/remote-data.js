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
exports.RemoteData = void 0;
var React = require("react");
var ej2_react_kanban_1 = require("@syncfusion/ej2-react-kanban");
var sample_base_1 = require("../common/sample-base");
var ej2_data_1 = require("@syncfusion/ej2-data");
/**
 * Kanban Remote Data sample
 */
var RemoteData = /** @class */ (function (_super) {
    __extends(RemoteData, _super);
    function RemoteData() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.dataManger = new ej2_data_1.DataManager({
            url: 'https://ej2services.syncfusion.com/react/release/api/Kanban',
            crossDomain: true
        });
        return _this;
    }
    RemoteData.prototype.dialogOpen = function (args) {
        args.cancel = true;
    };
    RemoteData.prototype.render = function () {
        return (React.createElement("div", { className: 'kanban-control-section' },
            React.createElement("div", { className: 'col-lg-12 control-section' },
                React.createElement("div", { className: 'control-wrapper' },
                    React.createElement(ej2_react_kanban_1.KanbanComponent, { id: "kanban", keyField: "Status", dataSource: this.dataManger, cardSettings: { contentField: "Summary", headerField: "Id" }, allowDragAndDrop: false, dialogOpen: this.dialogOpen.bind(this) },
                        React.createElement(ej2_react_kanban_1.ColumnsDirective, null,
                            React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "To Do", keyField: "Open" }),
                            React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "In Progress", keyField: "InProgress" }),
                            React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "Testing", keyField: "Testing" }),
                            React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "Done", keyField: "Close" }))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates remote data binding in the Kanban component, enabling data to be retrieved from external services and displayed in an interactive workflow management interface.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "This sample demonstrates remote data binding in the Kanban component using the ",
                    React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/kanban/data-binding", target: "_blank" }, "dataSource"),
                    " property and a ",
                    React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/data/overview", target: "_blank" }, "DataManager"),
                    " instance. The DataManager acts as an intermediary between the Kanban board and a remote service, enabling data to be fetched and displayed from external data sources."),
                React.createElement("p", null,
                    "To connect with a remote service, the DataManager requires a service endpoint URL and an adaptor. The adaptor is responsible for processing requests and responses between the component and the remote data source. The ",
                    React.createElement("code", null, "@syncfusion/ej2-data"),
                    " package provides several built-in adaptors, including ",
                    React.createElement("code", null, "UrlAdaptor"),
                    ", ",
                    React.createElement("code", null, "ODataAdaptor"),
                    ", ",
                    React.createElement("code", null, "ODataV4Adaptor"),
                    ", ",
                    React.createElement("code", null, "WebApiAdaptor"),
                    ", and ",
                    React.createElement("code", null, "WebMethodAdaptor"),
                    ", for working with different service types."),
                React.createElement("p", null,
                    "More information on the Essential",
                    React.createElement("sup", null, "\u00AE"),
                    " JS2 Kanban board can be found in this ",
                    React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/kanban/getting-started/", target: "_blank" }, "remote data"),
                    " documentation section."),
                React.createElement("p", null,
                    "Looking for the full React Kanban component overview, features, pricing and documentation? Visit the ",
                    React.createElement("a", { href: "https://www.syncfusion.com/gantt-sdk/react-kanban-board", target: "_blank" }, "React Kanban"),
                    " page."))));
    };
    return RemoteData;
}(sample_base_1.SampleBase));
exports.RemoteData = RemoteData;
