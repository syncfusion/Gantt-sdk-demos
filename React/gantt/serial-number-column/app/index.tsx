import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Selection, Toolbar, Edit, Filter, Sort, ContextMenu, DayMarkers, ColumnsDirective, ColumnDirective, EditSettingsModel, LabelSettingsModel, SplitterSettingsModel, TimelineSettingsModel, ToolbarItem, SelectionSettingsModel, FilterSettingsModel, TooltipSettingsModel, RowDD } from '@syncfusion/ej2-react-gantt';
import { SerialNumberData } from '../data';
import { SampleBase } from './sample-base';

export class EnableSerialNumber extends SampleBase<{}, {}> {
  public ganttInstance: GanttComponent;

  public taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    duration: 'Duration',
    progress: 'Progress',
    dependency: 'Predecessor',
    parentID: 'ParentId'
  };

  public editSettings: EditSettingsModel = {
    allowAdding: true,
    allowEditing: true,
    allowDeleting: true,
    allowTaskbarEditing: true,
    showDeleteConfirmDialog: true,
  };

  public toolbar: ToolbarItem[] = ["Add", "Edit", "Update", "Delete", "Cancel", "Indent", "Outdent", "ExpandAll", "CollapseAll", "Search"];
  public timelineSettings: TimelineSettingsModel = {
    showTooltip: true,
    topTier: { unit: "Week", format: "dd/MM/yyyy" },
    bottomTier: { unit: "Day", count: 1 },
  };

  public labelSettings: LabelSettingsModel = {
    taskLabel: '${Progress}%'
  };

  public selectionSettings: SelectionSettingsModel = {
    mode: "Row",
    type: "Single",
    enableToggle: false,
  };

  public splitterSettings: SplitterSettingsModel = {
    columnIndex: 2,
  };

  public filterSettings: FilterSettingsModel = {
    type: "Menu",
  };

  public tooltipSettings: TooltipSettingsModel = {
    showTooltip: true,
  };

  public projectStartDate: Date = new Date("03/30/2025");
  public projectEndDate: Date = new Date("05/30/2025");

  render() {
    return (
      <div className="control-pane">
        <div className="control-section">
          <div className="col-lg-12">
            <div>
              <GanttComponent
                id="EnableSerialNumber"
                ref={(gantt) => (this.ganttInstance = gantt)}
                dataSource={SerialNumberData}
                taskFields={this.taskFields}
                enableSerialNumber={true}
                editSettings={this.editSettings}
                treeColumnIndex={2}
                toolbar={this.toolbar}
                selectionSettings={this.selectionSettings}
                splitterSettings={this.splitterSettings}
                filterSettings={this.filterSettings}
                tooltipSettings={this.tooltipSettings}
                labelSettings={this.labelSettings}
                timelineSettings={this.timelineSettings}
                highlightWeekends={true}
                allowRowDragAndDrop={true}
                allowTaskbarDragAndDrop={true}
                allowFiltering={true}
                allowSorting={true}
                allowSelection={true}
                enableContextMenu={true}
                gridLines={"Both"}
                height='650px' taskbarHeight={25} rowHeight={46}
                projectStartDate={this.projectStartDate}
                projectEndDate={this.projectEndDate}
                allowUnscheduledTasks={true}>
                <ColumnsDirective>
                  <ColumnDirective field="TaskID" visible={false} />
                  <ColumnDirective field="SerialNumber" headerText="S.No" width='100px' allowFiltering={false} />
                  <ColumnDirective field="TaskName" headerText="Task Name" allowReordering={false} width='280px'
                  />
                  <ColumnDirective field="StartDate" headerText="Start Date" width='140px' />
                  <ColumnDirective field="Predecessor" headerText="Predecessor" width='190px'
                  />
                  <ColumnDirective field="Duration" headerText="Duration" allowEditing={false} width='130px' />
                  <ColumnDirective field="Progress" headerText="Progress" />
                </ColumnsDirective>

                <Inject
                  services={[Selection, Toolbar, Edit, Filter, Sort, ContextMenu, DayMarkers, RowDD
                  ]}
                />
              </GanttComponent>
            </div>
          </div>
        </div>


      </div>
    );
  }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<EnableSerialNumber />);