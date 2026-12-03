import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Edit, Toolbar, Selection, EditSettingsModel, LabelSettingsModel, SplitterSettingsModel, ToolbarItem, ColumnModel, DayMarkers } from '@syncfusion/ej2-react-gantt';
import { unscheduledData } from '../data';
import { updateSampleSection } from './sample-base';


const UnscheduledTask = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  let ganttInstance = useRef<GanttComponent>(null);
  const taskFields: TaskFieldsModel = {
    id: 'TaskId',
    name: 'TaskName',
    startDate: 'StartDate',
    endDate: 'EndDate',
    duration: 'Duration',
  };
  const editSettings: EditSettingsModel = {
    allowAdding: true,
    allowEditing: true,
  };
  const toolbar: any = [{ text: 'Insert task', tooltipText: 'Insert task at top', id: 'toolbarAdd', prefixIcon: 'e-add-icon tb-icons' }];
  const labelSettings: LabelSettingsModel = {
    leftLabel: 'TaskName',
    rightLabel: 'TaskType'
  };
  const splitterSettings: SplitterSettingsModel = {
    columnIndex: 4
  };
  const columns: ColumnModel[] = [
    { field: 'TaskId', width: 90 },
    { field: 'TaskName', width: 150 },
    { field: 'StartDate', width: 120 },
    { field: 'EndDate', width: 120 },
    { field: 'Duration', width: 90 }
  ];
  const projectStartDate: Date = new Date('12/29/2024');
  const projectEndDate: Date = new Date('02/14/2025');
  const toolbarClickEvent = (): void => {
    var data = {
      Duration: null,
      StartDate: null,
      EndDate: null,
      TaskType: ''
    };
    ganttInstance.current.addRecord(data)
  }
  return (
    <div className='control-pane'>
      <div className='control-section'>
        <GanttComponent id='Unscheduled' ref={ganttInstance} dataSource={unscheduledData}
          taskFields={taskFields} height='650px' taskbarHeight={25} rowHeight={46} editSettings={editSettings} allowSelection={true}
          toolbar={toolbar} labelSettings={labelSettings} allowUnscheduledTasks={true} highlightWeekends={true}
          toolbarClick={toolbarClickEvent.bind(this)} splitterSettings={splitterSettings} columns={columns}
          projectStartDate={projectStartDate} projectEndDate={projectEndDate}>
          <Inject services={[Toolbar, Edit, Selection, DayMarkers]} />
        </GanttComponent>
      </div>

    </div>
  )
}
export default UnscheduledTask;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<UnscheduledTask />);