define(["require", "exports", "../common/culture-loader", "@syncfusion/ej2-gantt", "./data-source", "@syncfusion/ej2-dropdowns"], function (require, exports, culture_loader_1, ej2_gantt_1, data_source_1, ej2_dropdowns_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    ej2_gantt_1.Gantt.Inject(ej2_gantt_1.Selection);
    window.default = function () {
        (0, culture_loader_1.loadCultureFiles)();
        var gantt = new ej2_gantt_1.Gantt({
            dataSource: data_source_1.hierarchyCheckboxData,
            height: '650px',
            hierarchyCheckboxMode: 'hierarchy',
            rowHeight: 46,
            taskbarHeight: 25,
            highlightWeekends: true,
            allowSelection: true,
            treeColumnIndex: 2,
            taskFields: {
                id: 'TaskID',
                name: 'TaskName',
                startDate: 'StartDate',
                endDate: 'EndDate',
                duration: 'Duration',
                progress: 'Progress',
                dependency: 'Predecessor',
                parentID: 'ParentId'
            },
            selectionSettings: {
                mode: 'Row',
                type: 'Multiple',
                enableToggle: false
            },
            allowResizing: true,
            columns: [
                { field: 'CheckBox', headerText: '', showCheckbox: true, width: 60 },
                { field: 'TaskID', width: 110, visible: false },
                { field: 'TaskName', width: 190 },
                { field: 'StartDate' },
                { field: 'EndDate' },
                { field: 'Duration' },
                { field: 'Predecessor' },
                { field: 'Progress' }
            ],
            enableHover: true,
            labelSettings: {
                leftLabel: 'TaskName'
            },
            splitterSettings: {
                columnIndex: 3
            },
            projectStartDate: new Date('03/26/2025'),
            projectEndDate: new Date('07/20/2025')
        });
        gantt.appendTo('#HierarchyCheckbox');
        var selectionModeList = new ej2_dropdowns_1.DropDownList({
            dataSource: [
                { id: 'self', type: 'self' },
                { id: 'hierarchy', type: 'hierarchy' },
                { id: 'filteredHierarchy', type: 'filteredHierarchy' }
            ],
            width: '125px',
            popupWidth: '100px',
            value: 'hierarchy',
            change: function (e) {
                var mode = e.value;
                gantt.hierarchyCheckboxMode = mode;
                gantt.refresh();
            },
            fields: { text: 'type', value: 'id' }
        });
        selectionModeList.appendTo('#mode');
    };
});
