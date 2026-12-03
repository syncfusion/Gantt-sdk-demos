"use strict";
var _this = this;
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_1 = require("react");
var ej2_react_kanban_1 = require("@syncfusion/ej2-react-kanban");
var sample_base_1 = require("../common/sample-base");
var ej2_data_1 = require("@syncfusion/ej2-data");
/**
 * Kanban Remote Data sample
 */
var RemoteData = function () {
    (0, react_1.useEffect)(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var dataManger = new ej2_data_1.DataManager({
        url: "https://ej2services.syncfusion.com/react/release/api/Kanban",
        crossDomain: true,
    });
    var dialogOpen = function (args) {
        args.cancel = true;
    };
    return (React.createElement("div", { className: "kanban-control-section" },
        React.createElement("div", { className: "col-lg-12 control-section" },
            React.createElement("div", { className: "control-wrapper" },
                React.createElement(ej2_react_kanban_1.KanbanComponent, { id: "kanban", keyField: "Status", dataSource: dataManger, cardSettings: { contentField: "Summary", headerField: "Id" }, allowDragAndDrop: false, dialogOpen: dialogOpen.bind(_this) },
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
                React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/kanban/data-binding#remote-data", target: "_blank" }, "remote data"),
                " documentation section."),
            React.createElement("p", null,
                "Looking for the full React Kanban component overview, features, pricing and documentation? Visit the ",
                React.createElement("a", { href: "https://www.syncfusion.com/gantt-sdk/react-kanban-board", target: "_blank" }, "React Kanban"),
                " page."))));
};
exports.default = RemoteData;
