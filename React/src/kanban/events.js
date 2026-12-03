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
exports.Events = void 0;
var React = require("react");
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
var Events = /** @class */ (function (_super) {
    __extends(Events, _super);
    function Events() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.data = (0, ej2_base_1.extend)([], dataSource.kanbanData, null, true);
        return _this;
    }
    Events.prototype.onClear = function () {
        document.getElementById('EventLog').innerHTML = '';
    };
    Events.prototype.OnCreate = function () {
        this.appendElement('Kanban <b>Load</b> event called<hr>');
    };
    Events.prototype.OnActionBegin = function () {
        this.appendElement('Kanban <b>Action Begin</b> event called<hr>');
    };
    Events.prototype.OnActionComplete = function () {
        this.appendElement('Kanban <b>Action Complete</b> event called<hr>');
    };
    Events.prototype.OnActionFailure = function () {
        this.appendElement('Kanban <b>Action Failure</b> event called<hr>');
    };
    Events.prototype.OnDataBinding = function () {
        this.appendElement('Kanban <b>Data Binding</b> event called<hr>');
    };
    Events.prototype.OnDataBound = function () {
        this.appendElement('Kanban <b>Data Bound</b> event called<hr>');
    };
    Events.prototype.OnCardRendered = function (args) {
        this.appendElement('Kanban - ' + args.data.Id + ' - <b>Card Rendered</b> event called<hr>');
    };
    Events.prototype.OnQueryCellInfo = function () {
        this.appendElement('Kanban <b>Query Cell Info</b> event called<hr>');
    };
    Events.prototype.OnCardClick = function (args) {
        this.appendElement('Kanban - ' + args.data.Id + ' - <b>Card Click</b> event called<hr>');
    };
    Events.prototype.OnCardDoubleClick = function (args) {
        this.appendElement('Kanban - ' + args.data.Id + ' - <b>Card Double Click</b> event called<hr>');
    };
    Events.prototype.OnDragStart = function () {
        this.appendElement('Kanban <b>Drag Start</b> event called<hr>');
    };
    Events.prototype.OnDrag = function () {
        this.appendElement('Kanban <b>Drag</b> event called<hr>');
    };
    Events.prototype.OnDragStop = function () {
        this.appendElement('Kanban <b>Drag Stop</b> event called<hr>');
    };
    Events.prototype.appendElement = function (html) {
        var span = document.createElement('span');
        span.innerHTML = html;
        var log = document.getElementById('EventLog');
        log.insertBefore(span, log.firstChild);
    };
    Events.prototype.render = function () {
        return (React.createElement("div", { className: 'kanban-control-section' },
            React.createElement("div", { className: 'col-lg-8 control-section' },
                React.createElement("div", { className: 'control-wrapper' },
                    React.createElement(ej2_react_kanban_1.KanbanComponent, { id: "kanban", keyField: "Status", dataSource: this.data, swimlaneSettings: { keyField: "Assignee" }, cardSettings: { contentField: "Summary", headerField: "Id" }, created: this.OnCreate.bind(this), actionBegin: this.OnActionBegin.bind(this), actionComplete: this.OnActionComplete.bind(this), actionFailure: this.OnActionFailure.bind(this), dataBinding: this.OnDataBinding.bind(this), dataBound: this.OnDataBound.bind(this), cardRendered: this.OnCardRendered.bind(this), queryCellInfo: this.OnQueryCellInfo.bind(this), cardClick: this.OnCardClick.bind(this), cardDoubleClick: this.OnCardDoubleClick.bind(this), dragStart: this.OnDragStart.bind(this), drag: this.OnDrag.bind(this), dragStop: this.OnDragStop.bind(this) },
                        React.createElement(ej2_react_kanban_1.ColumnsDirective, null,
                            React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "To Do", keyField: "Open", allowToggle: true }),
                            React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "In Progress", keyField: "InProgress", allowToggle: true }),
                            React.createElement(ej2_react_kanban_1.ColumnDirective, { headerText: "Done", keyField: "Close", allowToggle: true }))))),
            React.createElement("div", { className: 'col-lg-4 property-section' },
                React.createElement(property_pane_1.PropertyPane, { title: 'Event Trace' },
                    React.createElement("table", { id: 'property', title: 'Properties', className: 'property-panel-table', style: { width: '100%' } },
                        React.createElement("tbody", null,
                            React.createElement("tr", null,
                                React.createElement("td", null,
                                    React.createElement("div", { className: 'eventarea' },
                                        React.createElement("span", { className: 'EventLog', id: 'EventLog' })))),
                            React.createElement("tr", { style: { height: '50px' } },
                                React.createElement("td", { style: { width: '30%' } },
                                    React.createElement("div", { className: 'evtbtn' },
                                        React.createElement(ej2_react_buttons_1.ButtonComponent, { title: 'Clear', onClick: this.onClear.bind(this) }, "Clear")))))))),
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
    return Events;
}(sample_base_1.SampleBase));
exports.Events = Events;
