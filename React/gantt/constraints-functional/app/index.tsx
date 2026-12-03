import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { GanttComponent, Inject, ColumnsDirective, ColumnDirective, Selection, Toolbar, DayMarkers, Edit, TaskFieldsModel, EditSettingsModel, LabelSettingsModel, SplitterSettingsModel, EventMarkerModel, ToolbarItem } from '@syncfusion/ej2-react-gantt';
import { useEffect } from 'react';
import { updateSampleSection } from './sample-base';

import { constraintData } from '../data';

const Constraints = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  const getConstraintText = (value: number | string) => {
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
    const numValue = typeof value === "string" ? parseInt(value) : value;
    return map[numValue] || "Unknown";
  };

  const taskFields: TaskFieldsModel = {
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

  const editSettings: EditSettingsModel = {
    allowAdding: true,
    allowEditing: true,
    allowDeleting: true,
    allowTaskbarEditing: true,
    showDeleteConfirmDialog: true,
  };

  const toolbar: ToolbarItem[] = [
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
  const RightLabelTemplate = (props) => {
    return getConstraintText(props.ganttProperties.constraintType);
  };  
  const templateRight: any = RightLabelTemplate;  
  const labelSettings: LabelSettingsModel = {
    leftLabel: "TaskName",
    rightLabel: templateRight.bind(this)
  };

  const splitterSettings: SplitterSettingsModel = {
    columnIndex: 4,
  };

  const projectStartDate: Date = new Date("03/25/2025");
  const projectEndDate: Date = new Date("09/06/2025");

  const eventMarkers: EventMarkerModel[] = [
    { day: new Date("03/25/2025"), label: "Project StartDate" },
    { day: new Date("08/28/2025"), label: "Project EndDate" },
  ];


  return (
    <div className="control-pane">
      <div className="control-section">
        <GanttComponent
          id="Constraint"
          dataSource={constraintData}
          taskFields={taskFields}
          editSettings={editSettings}
          toolbar={toolbar}
          allowSelection={true}
          gridLines="Both"
          highlightWeekends={true}
          height='650px' taskbarHeight={25} rowHeight={46}
          treeColumnIndex={1}
          labelSettings={labelSettings}
          splitterSettings={splitterSettings}
          projectStartDate={projectStartDate}
          projectEndDate={projectEndDate}
          eventMarkers={eventMarkers}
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
            <ColumnDirective field="ConstraintDate" width={200}/>
            <ColumnDirective field="EndDate" />
            <ColumnDirective field="Predecessor" />
            <ColumnDirective field="Progress" />
            </ColumnsDirective>
            <Inject services={[Edit, Selection, Toolbar, DayMarkers]} />
            </GanttComponent>
      </div>


    </div>
  );
};

export default Constraints;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Constraints />);