import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { GanttComponent, Inject, ColumnsDirective, ColumnDirective, Selection, Toolbar, DayMarkers, Edit, TaskFieldsModel, EditSettingsModel, ToolbarItem, LabelSettingsModel, SplitterSettingsModel, EventMarkerModel } from '@syncfusion/ej2-react-gantt';
import { constraintData } from '../data';
import { SampleBase } from './sample-base';

export class Constraints extends SampleBase<{}, {}> {

  public taskFields: TaskFieldsModel = {
    id: "TaskID",
    name: "TaskName",
    startDate: "StartDate",
    endDate: "EndDate",
    duration: "Duration",
    progress: "Progress",
    constraintType: "ConstraintType",
    constraintDate: "ConstraintDate",
    dependency: "Predecessor",
    parentID: "parentID",
    notes: "info",
  };

  public editSettings: EditSettingsModel = {
    allowAdding: true,
    allowEditing: true,
    allowDeleting: true,
    allowTaskbarEditing: true,
    showDeleteConfirmDialog: true,
  };

  public toolbar: ToolbarItem[] = [
    "Add",
    "Edit",
    "Update",
    "Delete",
    "Cancel",
    "ExpandAll",
    "CollapseAll",
    "Indent",
    "Outdent",
  ];
  public RightLabelTemplate(props: any) {
    const value: number = props.ganttProperties.constraintType;
    const map: Record<number, string> = {
      0: "As Soon As Possible",
      1: "As Late As Possible",
      2: "Must Start On",
      3: "Must Finish On",
      4: "Start No Earlier Than",
      5: "Start No Later Than",
      6: "Finish No Earlier Than",
      7: "Finish No Later Than",
    };
    return map[value] || "Unknown";
  };
  public templateRight: any = this.RightLabelTemplate;
  public labelSettings: LabelSettingsModel = {
    leftLabel: "TaskName",
    rightLabel: this.templateRight.bind(this)
  };

  public splitterSettings: SplitterSettingsModel = {
    columnIndex: 4,
  };

  public projectStartDate: Date = new Date("03/25/2025");
  public projectEndDate: Date = new Date("09/06/2025");

  public eventMarkers: EventMarkerModel[] = [
    { day: new Date("03/25/2025"), label: "Project StartDate" },
    { day: new Date("08/28/2025"), label: "Project EndDate" },
  ];

  render() {
    return (
      <div className="control-pane">
        <div className="control-section">
          <GanttComponent
            id="Constraint"
            dataSource={constraintData}
            taskFields={this.taskFields}
            editSettings={this.editSettings}
            toolbar={this.toolbar}
            allowSelection={true}
            gridLines="Both"
            highlightWeekends={true}
            height='650px' taskbarHeight={25} rowHeight={46}
            treeColumnIndex={1}
            labelSettings={this.labelSettings}
            splitterSettings={this.splitterSettings}
            projectStartDate={this.projectStartDate}
            projectEndDate={this.projectEndDate}
            eventMarkers={this.eventMarkers}
          >
            <ColumnsDirective>
              <ColumnDirective field="TaskID" visible={false} />
              <ColumnDirective
                field="TaskName"
                headerText="Job Name"
                width="230"
                clipMode="EllipsisWithTooltip"
              />
              <ColumnDirective field="StartDate" />
              <ColumnDirective field="Duration" />
              <ColumnDirective field="ConstraintType" width="180" />
              <ColumnDirective field="ConstraintDate" width={200} />
              <ColumnDirective field="EndDate" />
              <ColumnDirective field="Predecessor" />
              <ColumnDirective field="Progress" />
            </ColumnsDirective>
            <Inject services={[Edit, Selection, Toolbar, DayMarkers]} />
          </GanttComponent>
        </div>


      </div>
    );
  }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Constraints />);