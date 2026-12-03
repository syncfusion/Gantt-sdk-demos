import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { useRef } from 'react';
import { ChangeEventArgs, SwitchComponent } from '@syncfusion/ej2-react-buttons';
import { WBSData } from '../data';
import { useEffect } from 'react';
import { updateSampleSection } from './sample-base';
import { GanttComponent, TaskFieldsModel, Inject, Selection, ColumnsDirective, ColumnDirective, Toolbar, DayMarkers, Edit, Filter, Sort, ContextMenu, EventMarkersDirective, EventMarkerDirective, EditSettingsModel, TimelineSettingsModel, LabelSettingsModel, SplitterSettingsModel, ToolbarItem, SelectionSettingsModel, TooltipSettingsModel, FilterSettingsModel } from '@syncfusion/ej2-react-gantt';


const EnableWbs = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  const taskFields: TaskFieldsModel = {
    id: "TaskID",
    name: "TaskName",
    startDate: "StartDate",
    endDate: "EndDate",
    duration: "Duration",
    progress: "Progress",
    dependency: "Predecessor",
    parentID: 'ParentId'

  };
  let ganttInstance = useRef<GanttComponent>(null);
  const eventMarkerDay1: Date = new Date('04/02/2025');
  const handleAutoUpdateWBSChange = (args: ChangeEventArgs): void => {
    if (args.checked) {
      ganttInstance.current.enableAutoWbsUpdate = true;
    } else {
      ganttInstance.current.enableAutoWbsUpdate = false;
    }
  };
  const editSettings: EditSettingsModel = {
    allowAdding: true,
    allowEditing: true,
    allowDeleting: true,
    allowTaskbarEditing: true,
    showDeleteConfirmDialog: true,
  };
  const toolbar: ToolbarItem[] = ["Add", "Edit", "Update", "Delete", "Cancel", "ExpandAll", "CollapseAll"];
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
    columnIndex: 4
  };
  const dataBound = (): void => {
    var gantt = (document.getElementsByClassName('e-gantt')[0] as any).ej2_instances[0];
    (gantt.element.getElementsByClassName('e-span-label')[0] as HTMLElement).style.top = '125px';
    (gantt.element.getElementsByClassName('e-gantt-right-arrow')[0] as HTMLElement).style.top = '131px';
  }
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
          <div style={{ display: "flex" }}>
            <div id='wbsswitch' style={{ display: "flex", alignItems: "center" }}>
              <label htmlFor="autoUpdateWBS" style={{ fontSize: "15px", marginRight: "5px", marginTop: "5px" }}>
                Auto Update WBS
              </label>
              <SwitchComponent
                id="autoUpdateWBS"
                checked={true}
                change={handleAutoUpdateWBSChange}
              />
            </div>
          </div>
          <div>
            <GanttComponent
              id="EnableWbs"
              taskFields={taskFields}
              ref={ganttInstance}
              toolbar={toolbar}
              treeColumnIndex={2}
              dataSource={WBSData}
              allowSorting={true}
              enableContextMenu={true}
              enableWBS={true}
              dataBound={dataBound.bind(this)}
              enableAutoWbsUpdate={true}
              editSettings={editSettings}
              allowSelection={true}
              allowPdfExport={true}
              splitterSettings={splitterSettings}
              selectionSettings={selectionSettings}
              tooltipSettings={tooltipSettings}
              filterSettings={filterSettings}
              timelineSettings={timelineSettings}
              highlightWeekends={true}
              allowFiltering={true}
              gridLines={"Both"}
              labelSettings={labelSettings}
              height='650px' taskbarHeight={25} rowHeight={46}
              allowUnscheduledTasks={true}
              projectStartDate={projectStartDate}
              projectEndDate={projectEndDate}
            >
              <ColumnsDirective>
                <ColumnDirective field="TaskID" visible={false} />
                <ColumnDirective field="WBSCode" headerText="WBS Code" width='130px' />
                <ColumnDirective field="TaskName" headerText="Task Name" allowReordering={false} width='280px'
                />
                <ColumnDirective field="StartDate" headerText="Start Date" width='140px' />
                <ColumnDirective field="WBSPredecessor" headerText="WBS Predecessor" width='190px'
                />
                <ColumnDirective field="Duration" headerText="Duration" allowEditing={false} width='130px' />
                <ColumnDirective field="Progress" headerText="Progress" />
              </ColumnsDirective>
              <EventMarkersDirective>
                <EventMarkerDirective day={eventMarkerDay1} label='Project Initiation'></EventMarkerDirective>
              </EventMarkersDirective>
              <Inject services={[Selection, DayMarkers, Toolbar, Edit, Filter, Sort, ContextMenu,]} />
            </GanttComponent>
          </div>
        </div>
      </div>

    </div>
  );
};
export default EnableWbs;


const root = createRoot(document.getElementById('sample') as Element);
root.render(<EnableWbs />);