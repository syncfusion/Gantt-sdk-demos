import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { useEffect } from 'react';
import { GanttComponent, TaskFieldsModel, DayMarkers, Inject, Selection, Toolbar, Edit, ColumnsDirective, ColumnDirective, EditSettingsModel, LabelSettingsModel, SplitterSettingsModel, ToolbarItem } from '@syncfusion/ej2-react-gantt';
import { taskModeData } from '../data';
import { updateSampleSection } from './sample-base';

const TaskMode = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  const taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    duration: 'Duration',
    progress: 'Progress',
    endDate: 'EndDate',
    dependency: 'Predecessor',
    child: 'Children',
    manual: 'isManual'
  };
  const labelSettings: LabelSettingsModel = {
    leftLabel: 'TaskName'
  };
  const splitterSettings: SplitterSettingsModel = {
    columnIndex: 2
  };
  const editSettings: EditSettingsModel = {
    allowAdding: true,
    allowEditing: true,
    allowDeleting: true,
    allowTaskbarEditing: true,
    showDeleteConfirmDialog: true
  };
  const toolbar: ToolbarItem[]= ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'ExpandAll', 'CollapseAll'];
  const projectStartDate: Date = new Date('02/18/2025');
  const projectEndDate: Date = new Date('03/30/2025');

  return (
    <div className='control-pane'>
      <div className='control-section'>
        <GanttComponent id='TaskMode' dataSource={taskModeData} treeColumnIndex={1}
          allowSelection={true} highlightWeekends={true} toolbar={toolbar} editSettings={editSettings}
          splitterSettings={splitterSettings} height='650px' taskbarHeight={25} rowHeight={46} taskMode='Custom'
          taskFields={taskFields} labelSettings={labelSettings}
          projectStartDate={projectStartDate} projectEndDate={projectEndDate} validateManualTasksOnLinking={true}>
          <ColumnsDirective>
            <ColumnDirective field='TaskID' visible={false} ></ColumnDirective>
            <ColumnDirective field='TaskName' headerText='Task Name' width= '130'></ColumnDirective>
            <ColumnDirective field='isManual' headerText='Task Mode' width= '120'></ColumnDirective>
          </ColumnsDirective>
          <Inject services={[Edit, Selection, Toolbar, DayMarkers]} />
        </GanttComponent>
      </div>

    </div>
  )
}
export default TaskMode;


const root = createRoot(document.getElementById('sample') as Element);
root.render(<TaskMode />);