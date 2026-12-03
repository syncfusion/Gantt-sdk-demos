import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { useRef } from 'react';
import { SerialNumberData } from '../data';
import { useEffect } from 'react';
import { updateSampleSection } from './sample-base';
import { GanttComponent, TaskFieldsModel, Inject, Selection, ColumnsDirective, ColumnDirective, RowDD, Toolbar, DayMarkers, Edit, Filter, Sort, ContextMenu, EventMarkersDirective, EventMarkerDirective, EditSettingsModel, TimelineSettingsModel, LabelSettingsModel, SplitterSettingsModel, ToolbarItem, SelectionSettingsModel, TooltipSettingsModel, FilterSettingsModel } from '@syncfusion/ej2-react-gantt';

const EnableSerialNumber = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  const taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    duration: 'Duration',
    progress: 'Progress',
    dependency: 'Predecessor',
    parentID: 'ParentId'

  };
  let ganttObj = useRef<GanttComponent>(null);
 
  const editSettings: EditSettingsModel = {
    allowAdding: true,
    allowEditing: true,
    allowDeleting: true,
    allowTaskbarEditing: true,
    showDeleteConfirmDialog: true,
  };
  const toolbar: ToolbarItem[] = ["Add", "Edit", "Update", "Delete", "Cancel", "Indent", "Outdent", "ExpandAll", "CollapseAll", "Search"];
  const timelineSettings: TimelineSettingsModel = {
    showTooltip: true,
    topTier: {
      unit: "Week",
      format: "dd/MM/yyyy",
    },
    bottomTier: {
      unit: "Day",
      count: 1,
    },
  };
  const labelSettings: LabelSettingsModel = {
    taskLabel: '${Progress}%'
  };
  const projectStartDate: Date = new Date("03/30/2025");
  const projectEndDate: Date = new Date("05/30/2025");
  const splitterSettings: SplitterSettingsModel = {
    columnIndex: 2
  };
  const selectionSettings: SelectionSettingsModel = {
    mode: "Row",
    type: "Single",
    enableToggle: false,
  };
  const tooltipSettings: TooltipSettingsModel = {
    showTooltip: true,
  };
  const filterSettings: FilterSettingsModel = {
    type: "Menu",
  };

  return (
    <div className="control-pane">
      <div className="control-section">
        <div className="col-lg-12">
          <div>
            <GanttComponent
              id="EnableSerialNumber"
              ref={ganttObj}
              dataSource={SerialNumberData}
              taskFields={taskFields}
              enableSerialNumber={true}
              editSettings={editSettings}
              treeColumnIndex={2}
              toolbar={toolbar}
              selectionSettings={selectionSettings}
              splitterSettings={splitterSettings}
              filterSettings={filterSettings}
              tooltipSettings={tooltipSettings}
              labelSettings={labelSettings}
              timelineSettings={timelineSettings}
              highlightWeekends={true}
              allowRowDragAndDrop={true}
              allowTaskbarDragAndDrop={true}
              allowFiltering={true}
              allowSorting={true}
              allowSelection={true}
              enableContextMenu={true}
              gridLines={"Both"}
              height='650px' taskbarHeight={25} rowHeight={46}
              projectStartDate={projectStartDate}
              projectEndDate={projectEndDate}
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
};
export default EnableSerialNumber;


const root = createRoot(document.getElementById('sample') as Element);
root.render(<EnableSerialNumber />);