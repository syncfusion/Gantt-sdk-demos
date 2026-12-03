import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { useEffect } from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Toolbar, ColumnsDirective, ColumnDirective, LabelSettingsModel, SplitterSettingsModel, ToolbarItem } from '@syncfusion/ej2-react-gantt';
import { zoomingData } from '../data';
import { updateSampleSection } from './sample-base';

const Zooming = () => {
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
    dependency: 'Predecessor',
    child: 'subtasks'
  };
  const labelSettings: LabelSettingsModel = {
    leftLabel: 'TaskName'
  };
  const splitterSettings: SplitterSettingsModel = {
    columnIndex: 3
  };
  const projectStartDate: Date = new Date('03/26/2025');
  const projectEndDate: Date = new Date('06/01/2025');
  const toolbar: ToolbarItem[] = ['ZoomIn', 'ZoomOut', 'ZoomToFit'];
  return (
    <div className='control-pane'>
      <div className='control-section'>
        <GanttComponent id='Zooming' dataSource={zoomingData} toolbar={toolbar}
          treeColumnIndex={1} splitterSettings={splitterSettings} projectStartDate={projectStartDate} projectEndDate={projectEndDate}
          taskFields={taskFields} labelSettings={labelSettings} height='650px' taskbarHeight={25} rowHeight={46}>
          <ColumnsDirective>
            <ColumnDirective field='TaskID' width='80'></ColumnDirective>
            <ColumnDirective field='TaskName' width='250'></ColumnDirective>
            <ColumnDirective field='StartDate'></ColumnDirective>
            <ColumnDirective field='EndDate' ></ColumnDirective>
            <ColumnDirective field='Duration' ></ColumnDirective>
            <ColumnDirective field='Progress' ></ColumnDirective>
          </ColumnsDirective>
          <Inject services={[Toolbar]} />
        </GanttComponent>
      </div>

    </div>
  )
}
export default Zooming;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Zooming />);