import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { GanttComponent, TaskFieldsModel, DayMarkers, Inject, Selection, Toolbar, Edit, ColumnsDirective, ColumnDirective, EditSettingsModel, LabelSettingsModel, SplitterSettingsModel, ToolbarItem } from '@syncfusion/ej2-react-gantt';
import { taskModeData } from '../data';
import { SampleBase } from './sample-base';

export class TaskMode extends SampleBase<{}, {}> {
  public taskFields: TaskFieldsModel = {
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
  public labelSettings: LabelSettingsModel = {
    leftLabel: 'TaskName'
  };
  public splitterSettings: SplitterSettingsModel = {
    columnIndex: 2
  };
  public editSettings: EditSettingsModel = {
    allowAdding: true,
    allowEditing: true,
    allowDeleting: true,
    allowTaskbarEditing: true,
    showDeleteConfirmDialog: true
  };
  public toolbar: ToolbarItem[] = ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'ExpandAll', 'CollapseAll'];
  public projectStartDate: Date = new Date('02/18/2025');
  public projectEndDate: Date = new Date('03/30/2025');
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <GanttComponent id='TaskMode' dataSource={taskModeData} treeColumnIndex={1}
            allowSelection={true} highlightWeekends={true} toolbar={this.toolbar} editSettings={this.editSettings}
            splitterSettings={this.splitterSettings} height='650px' taskbarHeight={25} rowHeight={46} taskMode='Custom'
            taskFields={this.taskFields} labelSettings={this.labelSettings}
            projectStartDate={this.projectStartDate} projectEndDate={this.projectEndDate} validateManualTasksOnLinking={true}>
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
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<TaskMode />);