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
exports.TaskCalendar = void 0;
var React = require("react");
var ej2_react_gantt_1 = require("@syncfusion/ej2-react-gantt");
var ej2_react_inputs_1 = require("@syncfusion/ej2-react-inputs");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var sample_base_1 = require("../common/sample-base");
require("./task-calendar.css");
var TaskCalendar = /** @class */ (function (_super) {
    __extends(TaskCalendar, _super);
    function TaskCalendar(props) {
        var _this = _super.call(this, props) || this;
        _this.lastProcessedHours = null;
        _this.lastWarning = '';
        _this.ploMeetingsData = [
            {
                TaskID: 1,
                TaskName: 'PLO Kickoff',
                StartDate: new Date('07/06/2026'),
                EndDate: new Date('07/15/2026'),
                subtasks: [
                    { TaskID: 2, TaskName: 'PLO Charter sign-off', StartDate: new Date('07/05/2026'), Duration: 4, Progress: 100 },
                    { TaskID: 3, TaskName: 'Stakeholder mapping', StartDate: new Date('07/05/2026'), Duration: 4, calendar: 'Steering-committee', Progress: 80 },
                    { TaskID: 4, TaskName: 'Initial risk register', StartDate: new Date('07/05/2026'), Duration: 4, calendar: 'Compliance-audit', Progress: 60 }
                ]
            },
            {
                TaskID: 5,
                TaskName: 'Architecture Review',
                StartDate: new Date('07/13/2026'),
                EndDate: new Date('07/23/2026'),
                subtasks: [
                    { TaskID: 6, TaskName: 'Solution architecture draft', StartDate: new Date('07/13/2026'), Duration: 3, calendar: 'Tech-review', Progress: 70 },
                    { TaskID: 7, TaskName: 'Technical review board', StartDate: new Date('07/16/2026'), Duration: 2, calendar: 'Tech-review', Progress: 50, Predecessor: '6' },
                    { TaskID: 8, TaskName: 'Architecture sign-off', StartDate: new Date('07/20/2026'), Duration: 2, calendar: 'Steering-committee', Progress: 30 }
                ]
            },
            {
                TaskID: 9,
                TaskName: 'Compliance & Audit',
                StartDate: new Date('07/15/2026'),
                EndDate: new Date('07/29/2026'),
                subtasks: [
                    { TaskID: 10, TaskName: 'Audit readiness checklist', StartDate: new Date('07/15/2026'), Duration: 3, calendar: 'Compliance-audit', Progress: 65 },
                    { TaskID: 11, TaskName: 'Internal compliance walkthrough', StartDate: new Date('07/20/2026'), Duration: 4, calendar: 'Compliance-audit', Progress: 40, Predecessor: '10' },
                    { TaskID: 12, TaskName: 'External auditor session', StartDate: new Date('07/27/2026'), Duration: 2, calendar: 'Compliance-audit', Progress: 0, Predecessor: '11' }
                ]
            },
            {
                TaskID: 13,
                TaskName: 'Stakeholder Demos',
                StartDate: new Date('07/16/2026'),
                EndDate: new Date('07/24/2026'),
                subtasks: [
                    { TaskID: 14, TaskName: 'Demo to executive sponsors', StartDate: new Date('07/16/2026'), Duration: 1, calendar: 'Steering-committee', Progress: 100 },
                    { TaskID: 15, TaskName: 'Demo to engineering leads', StartDate: new Date('07/20/2026'), Duration: 1, Progress: 50, Predecessor: '14' },
                    { TaskID: 16, TaskName: 'Demo to compliance officers', StartDate: new Date('07/23/2026'), Duration: 1, calendar: 'Compliance-audit', Progress: 0, Predecessor: '15' }
                ]
            },
            {
                TaskID: 17,
                TaskName: 'Launch Readiness Review',
                StartDate: new Date('07/27/2026'),
                EndDate: new Date('08/04/2026'),
                subtasks: [
                    { TaskID: 18, TaskName: 'Go / No-go meeting', StartDate: new Date('07/27/2026'), Duration: 1, calendar: 'Steering-committee', Progress: 0 },
                    { TaskID: 19, TaskName: 'Final compliance sign-off', StartDate: new Date('07/29/2026'), Duration: 2, calendar: 'Compliance-audit', Progress: 0, Predecessor: '18' },
                    { TaskID: 20, TaskName: 'Launch announcement', StartDate: new Date('08/03/2026'), Duration: 1, Progress: 0, Predecessor: '19' }
                ]
            }
        ];
        _this.taskFields = {
            id: 'TaskID',
            name: 'TaskName',
            startDate: 'StartDate',
            duration: 'Duration',
            progress: 'Progress',
            dependency: 'Predecessor',
            child: 'subtasks',
            calendarId: 'calendar'
        };
        _this.calendarSettings = {
            projectCalendar: {
                workingTime: [
                    { from: 8, to: 12 },
                    { from: 13, to: 17 }
                ],
                holidays: [
                    { from: '07/06/2026', to: '07/06/2026', label: 'Company Foundation Day' }
                ],
                exceptions: [
                    { from: '07/05/2026', to: '07/05/2026', label: 'Extended Work Day' }
                ]
            },
            taskCalendars: [
                {
                    calendarId: 'Steering-committee',
                    holidays: [
                        { from: '07/07/2026', to: '07/07/2026', label: 'SC Strategy Day' },
                        { from: '07/22/2026', to: '07/22/2026', label: 'Board Offsite' }
                    ],
                    exceptions: [
                        { from: '07/05/2026', to: '07/05/2026', label: 'Compensatory Working' },
                        { from: '07/19/2026', to: '07/19/2026', label: 'Compensatory Working' }
                    ]
                },
                {
                    calendarId: 'Tech-review',
                    holidays: [
                        { from: '07/16/2026', to: '07/17/2026', label: 'Architecture Review Freeze' }
                    ],
                    exceptions: [
                        { from: '07/26/2026', to: '07/26/2026', label: 'Extra Review Slot' }
                    ]
                },
                {
                    calendarId: 'Compliance-audit',
                    holidays: [
                        { from: '07/09/2026', to: '07/10/2026', label: 'Compliance Blackout' }
                    ],
                    exceptions: [
                        { from: '07/25/2026', to: '07/25/2026', label: 'Mandatory Audit Working Day' }
                    ]
                }
            ]
        };
        _this.onHoursChange = function (args) {
            var val = args.value;
            var warningMessage = 'Hours per day value must be greater than 1 and less than 24.';
            if (val == null) {
                _this.setState({ warning: warningMessage });
                return;
            }
            if (val < 1 || val > 24) {
                _this.setState({ warning: warningMessage });
                return;
            }
            // valid value
            _this.setState({ hours: val, warning: '' });
        };
        _this.updateHours = function () {
            var inputValue = _this.hoursInput && _this.hoursInput.value != null ? Number(_this.hoursInput.value) : _this.state.hours;
            if (inputValue == null || inputValue < 1 || inputValue > 24) {
                var warningMessage = 'Hours per day value must be greater than 1 and less than 24.';
                _this.lastWarning = warningMessage;
                _this.setState({ warning: warningMessage });
                return;
            }
            _this.setState({ warning: '', hours: inputValue });
            if (_this.gantt) {
                _this.gantt.hoursPerDay = inputValue;
            }
        };
        _this.state = { hours: 8, warning: '' };
        return _this;
    }
    TaskCalendar.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: "control-pane" },
            React.createElement("div", { className: "control-section task-calendar-container" },
                React.createElement("div", { className: "task-calendar-left" },
                    React.createElement("div", { className: "hours-input-row" },
                        React.createElement("label", null, "Hours per day"),
                        React.createElement(ej2_react_inputs_1.NumericTextBoxComponent, { ref: function (NumericTextBox) { return _this.hoursInput = NumericTextBox; }, value: this.state.hours, min: 1, max: 24, format: "n", strictMode: false, change: this.onHoursChange, width: '120px' }),
                        React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: 'e-primary', onClick: this.updateHours }, "Update"),
                        this.state.warning && React.createElement("span", { className: "hours-warning" }, this.state.warning)),
                    React.createElement(ej2_react_gantt_1.GanttComponent, { id: "TaskCalendarGantt", ref: function (g) { return _this.gantt = g; }, dataSource: this.ploMeetingsData, allowSorting: true, treeColumnIndex: 1, taskFields: this.taskFields, editSettings: { allowAdding: true, allowEditing: true, allowDeleting: true, allowTaskbarEditing: true, showDeleteConfirmDialog: true }, toolbar: ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'ExpandAll', 'CollapseAll', 'Search', 'PrevTimeSpan', 'NextTimeSpan'], splitterSettings: { columnIndex: 3 }, allowSelection: true, gridLines: 'Both', showColumnMenu: false, highlightWeekends: true, labelSettings: { rightLabel: 'TaskName', taskLabel: 'Progress' }, timelineSettings: { topTier: { unit: 'Week', format: 'MM/dd/yyyy' }, bottomTier: { unit: 'Day', count: 1 } }, calendarSettings: this.calendarSettings, height: '550px', taskbarHeight: 25, rowHeight: 46, projectStartDate: new Date('07/01/2026'), projectEndDate: new Date('08/31/2026') },
                        React.createElement(ej2_react_gantt_1.ColumnsDirective, null,
                            React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'TaskID', visible: false, width: '90' }),
                            React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'TaskName', headerText: 'Task Name', width: '200', clipMode: 'EllipsisWithTooltip' }),
                            React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'calendar', headerText: 'Calendar Profile', width: '150' }),
                            React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'Duration', headerText: 'Duration', width: '90' }),
                            React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'Predecessor', headerText: 'Dependency', width: '120' }),
                            React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'StartDate', headerText: 'Start Date', width: '100' }),
                            React.createElement(ej2_react_gantt_1.ColumnDirective, { field: 'Progress', width: '90' })),
                        React.createElement(ej2_react_gantt_1.Inject, { services: [ej2_react_gantt_1.Selection, ej2_react_gantt_1.Toolbar, ej2_react_gantt_1.DayMarkers, ej2_react_gantt_1.Edit] })))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates how different tasks can use different calendars in the Gantt chart. Leadership, compliance, and technical reviews each have their own working rules, while the hours per day field still controls the default duration calculation for the project.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "This task calendar sample shows that a Gantt Chart project can assign a unique ",
                    React.createElement("code", null, "calendar"),
                    " to each task. Different tasks can follow different working patterns without changing the rest of the schedule."),
                React.createElement("p", null, "This sample uses the following calendar configurations:"),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Project Calendar:"),
                        " Standard working hours from 8:00 AM to 12:00 PM and 1:00 PM to 5:00 PM, with a holiday on 07/06/2026 (Company Foundation Day) and an exception working day on 07/05/2026 (Extended Work Day)."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Steering-committee:"),
                        " Holidays on 07/07/2026 (SC Strategy Day) and 07/22/2026 (Board Offsite), with exception working days on 07/05/2026 and 07/19/2026 (Compensatory Working)."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Tech-review:"),
                        " Holiday period from 07/16/2026 to 07/17/2026 (Architecture Review Freeze), with an exception working day on 07/26/2026 (Extra Review Slot)."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Compliance-audit:"),
                        " Holiday period from 07/09/2026 to 07/10/2026 (Compliance Blackout), with an exception working day on 07/25/2026 (Mandatory Audit Working Day).")),
                React.createElement("p", null,
                    "The ",
                    React.createElement("code", null, "hoursPerDay"),
                    " property controls the working hours considered for duration calculations, while the project calendar serves as the default schedule for tasks that do not specify a custom calendar."),
                React.createElement("p", null,
                    "Gantt component features are segregated into individual feature-wise modules. To use toolbar, edit, markers and selection features, we need to inject the ",
                    React.createElement("code", null, "Toolbar"),
                    ", ",
                    React.createElement("code", null, "Edit"),
                    ", ",
                    React.createElement("code", null, "DayMarkers"),
                    " and ",
                    React.createElement("code", null, "Selection"),
                    " into the ",
                    React.createElement("code", null, "Inject Services"),
                    " section."),
                React.createElement("br", null),
                React.createElement("p", null,
                    "More information on the Essential",
                    React.createElement("sup", null, "\u00AE"),
                    " React Gantt Chart can be found in this ",
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/gantt/getting-started" }, "documentation section"),
                    "."),
                React.createElement("br", null),
                React.createElement("p", null,
                    "Looking for the full React Gantt Chart component overview, features, pricing, and documentation? Visit the ",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/react-components/react-gantt-chart" }, "React Gantt Chart"),
                    " page."))));
    };
    return TaskCalendar;
}(sample_base_1.SampleBase));
exports.TaskCalendar = TaskCalendar;
exports.default = TaskCalendar;
