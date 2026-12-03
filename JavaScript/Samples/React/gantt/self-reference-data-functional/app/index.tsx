import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { useEffect } from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Selection, DayMarkers, ColumnsDirective, ColumnDirective, LabelSettingsModel, SplitterSettingsModel } from '@syncfusion/ej2-react-gantt';
import { selfData } from '../data';
import { updateSampleSection } from './sample-base';

const SelfReferenceData = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])

  const taskFields: TaskFieldsModel = {
    id: 'taskID',
    name: 'taskName',
    startDate: 'startDate',
    endDate: 'endDate',
    duration: 'duration',
    progress: 'progress',
    dependency: 'predecessor',
    parentID: 'parentID'
  };
  const labelSettings: LabelSettingsModel = {
    leftLabel: 'taskName'
  };
  const splitterSettings: SplitterSettingsModel = {
    columnIndex: 2
  };
  const projectStartDate: Date = new Date('01/28/2025');
  const projectEndDate: Date = new Date('03/30/2025');

  return (
    <div className='control-pane'>
      <div className='control-section'>
        <GanttComponent id='SelfReferenceData' dataSource={selfData} highlightWeekends={true}
          allowSelection={true} treeColumnIndex={1} splitterSettings={splitterSettings}
          taskFields={taskFields} labelSettings={labelSettings} height='650px' taskbarHeight={25} rowHeight={46}
          projectStartDate={projectStartDate} projectEndDate={projectEndDate}>
          <ColumnsDirective>
            <ColumnDirective field='taskID' width='80'></ColumnDirective>
            <ColumnDirective field='taskName' width='250'></ColumnDirective>
            <ColumnDirective field='startDate'></ColumnDirective>
            <ColumnDirective field='endDate'></ColumnDirective>
            <ColumnDirective field='duration'></ColumnDirective>
            <ColumnDirective field='predecessor'></ColumnDirective>
            <ColumnDirective field='progress'></ColumnDirective>
          </ColumnsDirective>
          <Inject services={[Selection, DayMarkers]} />
        </GanttComponent>
      </div>

    </div>
  )
}

export default SelfReferenceData;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<SelfReferenceData />);