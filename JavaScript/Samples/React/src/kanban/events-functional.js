"use strict";
var _this = this;
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_1 = require("react");
var ej2_base_1 = require("@syncfusion/ej2-base");
var ej2_react_kanban_1 = require("@syncfusion/ej2-react-kanban");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var sample_base_1 = require("../common/sample-base");
var property_pane_1 = require("../common/property-pane");
var dataSource = require("./datasource.json");
require("./events.css");
/**
 * Kanban Events sample
 */
var Events = function () {
    (0, react_1.useEffect)(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var data = (0, ej2_base_1.extend)([], dataSource.kanbanData, null, true);
    var onClear = function () {
        document.getElementById("EventLog").innerHTML = "";
    };
    var OnCreate = function () {
        appendElement("Kanban <b>Load</b> event called<hr>");
    };
    var OnActionBegin = function () {
        appendElement("Kanban <b>Action Begin</b> event called<hr>");
    };
    var OnActionComplete = function () {
        appendElement("Kanban <b>Action Complete</b> event called<hr>");
    };
    var OnActionFailure = function () {
        appendElement("Kanban <b>Action Failure</b> event called<hr>");
    };
    var OnDataBinding = function () {
        appendElement("Kanban <b>Data Binding</b> event called<hr>");
    };
    var OnDataBound = function () {
        appendElement("Kanban <b>Data Bound</b> event called<hr>");
    };
    var OnCardRendered = function (args) {
        appendElement("Kanban - " +
            args.data.Id +
            " - <b>Card Rendered</b> event called<hr>");
    };
    var OnQueryCellInfo = function () {
        appendElement("Kanban <b>Query Cell Info</b> event called<hr>");
    };
    var OnCardClick = function (args) {
        appendElement("Kanban - " +
            args.data.Id +
            " - <b>Card Click</b> event called<hr>");
    };
    var OnCardDoubleClick = function (args) {
        appendElement("Kanban - " +
            args.data.Id +
            " - <b>Card Double Click</b> event called<hr>");
    };
    var OnDragStart = function () {
        appendElement("Kanban <b>Drag Start</b> event called<hr>");
    };
    var OnDrag = function () {
        appendElement("Kanban <b>Drag</b> event called<hr>");
    };
    var OnDragStop = function () {
        appendElement("Kanban <b>Drag Stop</b> event called<hr>");
    };
    var appendElement = function (html) {
        var span = document.createElement("span");
        span.innerHTML = html;
        var log = document.getElementById("EventLog");
        log.insertBefore(span, log.firstChild);
    };
    return (React.createElement("div", { className: "kanban-control-section" },
        React.createElement("div", { className: "col-lg-8 control-section" },
            React.createElement("div", { className: "control-wrapper" },
                React.createElement(ej2_react_kanban_1.KanbanComponent, { id: "kanban", keyField: "Status", dataSource: data, swimlaneSettings: { keyField: "Assignee" }, cardSettings: { contentField: "Summary", headerField: "Id" }, created: OnCreate.bind(_this), actionBegin: OnActionBegin.bind(_this), actionComplete: OnActionComplete.bind(_this), actionFailure: OnActionFailure.bind(_this), dataBinding: OnDataBinding.bind(_this), dataBound: OnDataBound.bind(_this), cardRendered: OnCardRendered.bind(_this), queryCellInfo: OnQueryCellInfo.bind(_this), cardClick: OnCardClick.bind(_this), cardDoubleClick: OnCardDoubleClick.bind(_this), dragStart: OnDragStart.bind(_this), drag: OnDrag.bind(_this), dragStop: OnDragStop.bind(_this) },
                    React.createElement(ej2_react_kanban_1.ColumnsDirective, null,
                        React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "To Do", keyField: "Open", allowToggle: true }),
                        React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "In Progress", keyField: "InProgress", allowToggle: true }),
                        React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "Done", keyField: "Close", allowToggle: true }))))),
        React.createElement("div", { className: "col-lg-4 property-section" },
            React.createElement(property_pane_1.PropertyPane, { title: "Event Trace" },
                React.createElement("table", { id: "property", title: "Properties", className: "property-panel-table", style: { width: "100%" } },
                    React.createElement("tbody", null,
                        React.createElement("tr", null,
                            React.createElement("td", null,
                                React.createElement("div", { className: "eventarea" },
                                    React.createElement("span", { className: "EventLog", id: "EventLog" })))),
                        React.createElement("tr", { style: { height: "50px" } },
                            React.createElement("td", { style: { width: "30%" } },
                                React.createElement("div", { className: "evtbtn" },
                                    React.createElement(ej2_react_buttons_1.ButtonComponent, { title: "Clear", onClick: onClear.bind(_this) }, "Clear")))))))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "This sample demonstrates the client-side event capabilities of the Kanban component, providing insights into user interactions and component lifecycle activities through real-time event monitoring.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null, "This sample demonstrates the client-side events available in the Kanban component and how they can be used to monitor user interactions, data operations, rendering processes, and drag-and-drop actions. All events triggered by the board are logged in the event tracer panel for easy tracking and debugging."),
            React.createElement("p", null, "The following events are showcased in this sample:"),
            React.createElement("ol", null,
                React.createElement("li", null,
                    React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/api/kanban/index-default#created", target: "_blank" }, "created")),
                React.createElement("li", null,
                    React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/api/kanban/index-default#actionbegin", target: "_blank" }, "actionBegin")),
                React.createElement("li", null,
                    React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/api/kanban/index-default#actioncomplete", target: "_blank" }, "actionComplete")),
                React.createElement("li", null,
                    React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/api/kanban/index-default#actionfailure", target: "_blank" }, "actionFailure")),
                React.createElement("li", null,
                    React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/api/kanban/index-default#databinding", target: "_blank" }, "dataBinding")),
                React.createElement("li", null,
                    React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/api/kanban/index-default#databound", target: "_blank" }, "dataBound")),
                React.createElement("li", null,
                    React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/api/kanban/index-default#cardrendered", target: "_blank" }, "cardRendered")),
                React.createElement("li", null,
                    React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/api/kanban/index-default#querycellinfo", target: "_blank" }, "queryCellInfo")),
                React.createElement("li", null,
                    React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/api/kanban/index-default#cardclick", target: "_blank" }, "cardClick")),
                React.createElement("li", null,
                    React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/api/kanban/index-default#carddoubleclick", target: "_blank" }, "cardDoubleClick")),
                React.createElement("li", null,
                    React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/api/kanban/index-default#dragstart", target: "_blank" }, "dragStart")),
                React.createElement("li", null,
                    React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/api/kanban/index-default#drag", target: "_blank" }, "drag")),
                React.createElement("li", null,
                    React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/api/kanban/index-default#dragstop", target: "_blank" }, "dragStop"))),
            React.createElement("p", null,
                "More information on the Essential",
                React.createElement("sup", null, "\u00AE"),
                " JS2 Kanban board can be found in this ",
                React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/api/kanban/index-default#events", target: "_blank" }, "events"),
                " documentation section."),
            React.createElement("p", null,
                "Looking for the full React Kanban component overview, features, pricing and documentation? Visit the ",
                React.createElement("a", { href: "https://www.syncfusion.com/gantt-sdk/react-kanban-board", target: "_blank" }, "React Kanban"),
                " page."))));
};
exports.default = Events;
