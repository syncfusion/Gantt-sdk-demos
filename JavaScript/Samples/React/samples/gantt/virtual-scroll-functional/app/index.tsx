import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { useEffect } from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Selection, ColumnDirective, ColumnsDirective, VirtualScroll, LabelSettingsModel, SplitterSettingsModel } from '@syncfusion/ej2-react-gantt';
import { virtualData } from '../data';
import { updateSampleSection } from './sample-base';

const Virtualscroll = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  const taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    endDate: 'EndDate',
    duration: 'Duration',
    progress: 'Progress',
    parentID: 'parentID'
  };
  const splitterSettings: SplitterSettingsModel = {
    columnIndex: 2
  };
  const labelSettings: LabelSettingsModel = {
    taskLabel: 'Progress'
  };
  const projectStartDate: Date = new Date('04/01/2025');
  const projectEndDate: Date = new Date('12/31/2030');
  return (
    <div className='control-pane'>
      <div className='control-section'>
        <GanttComponent id='VirtualScroll' dataSource={virtualData} treeColumnIndex={1} labelSettings={labelSettings}
          allowSelection={true} highlightWeekends={true} enableVirtualization={true} enableTimelineVirtualization={true}
          taskFields={taskFields} splitterSettings={splitterSettings} height='650px' taskbarHeight={25} rowHeight={46} projectStartDate={projectStartDate} projectEndDate={projectEndDate}>
          <ColumnsDirective>
            <ColumnDirective field='TaskID' />
            <ColumnDirective field='TaskName' headerText='Task Name' width={300} />
            <ColumnDirective field='StartDate' />
            <ColumnDirective field='Duration' />
            <ColumnDirective field='Progress' />
          </ColumnsDirective>
          <Inject services={[Selection, VirtualScroll]} />
        </GanttComponent>
      </div>
    </div>
  )
}

export default Virtualscroll;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Virtualscroll />);