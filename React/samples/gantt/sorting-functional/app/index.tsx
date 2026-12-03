import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { useEffect } from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Selection, DayMarkers, Sort, ColumnsDirective, ColumnDirective, LabelSettingsModel, SplitterSettingsModel, SortSettingsModel } from '@syncfusion/ej2-react-gantt';
import { editingData } from '../data';
import { updateSampleSection } from './sample-base';

const Sorting = () => {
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
    parentID: 'ParentId'
  };
  const labelSettings: LabelSettingsModel = {
    leftLabel: 'TaskName'
  };
  const splitterSettings: SplitterSettingsModel = {
    columnIndex: 2
  };
  const sortSettings: SortSettingsModel = {
    columns: [{ field: 'TaskName', direction: 'Ascending' }, { field: 'TaskID', direction: 'Ascending' }]
  };
  const projectStartDate: Date = new Date('03/26/2025');
  const projectEndDate: Date = new Date('09/01/2025');
  return (
    <div className='control-pane'>
      <div className='control-section'>
        <GanttComponent id='Sorting' dataSource={editingData} highlightWeekends={true} allowSelection={true}
          taskFields={taskFields} splitterSettings={splitterSettings} treeColumnIndex={1}
          labelSettings={labelSettings} height='650px' taskbarHeight={25} rowHeight={46} selectedRowIndex={0} sortSettings={sortSettings} allowSorting={true}
          projectStartDate={projectStartDate} projectEndDate={projectEndDate}>
          <ColumnsDirective>
            <ColumnDirective field='TaskID' visible={false} width='80'></ColumnDirective>
            <ColumnDirective field='TaskName' width='250'></ColumnDirective>
            <ColumnDirective field='StartDate'></ColumnDirective>
            <ColumnDirective field='EndDate'></ColumnDirective>
            <ColumnDirective field='Duration'></ColumnDirective>
            <ColumnDirective field='Progress'></ColumnDirective>
          </ColumnsDirective>
          <Inject services={[Selection, DayMarkers, Sort]} />
        </GanttComponent>
      </div>

    </div>
  )
}
export default Sorting;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Sorting />);