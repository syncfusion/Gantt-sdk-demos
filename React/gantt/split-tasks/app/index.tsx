import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Selection, Toolbar, Edit, ColumnDirective, ColumnsDirective, ContextMenu, EditSettingsModel, LabelSettingsModel, ToolbarItem, SplitterSettingsModel } from '@syncfusion/ej2-react-gantt';
import { splitTasksData } from '../data';
import { SampleBase } from './sample-base';

export class SplitTasks extends SampleBase<{}, {}> {
  public taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    endDate: 'EndDate',
    duration: 'Duration',
    progress: 'Progress',
    dependency: 'Predecessor',
    child: 'subtasks',
    segments: 'Segments'
  };
  public editSettings: EditSettingsModel = {
    allowAdding: true,
    allowEditing: true,
    allowDeleting: true,
    allowTaskbarEditing: true,
    showDeleteConfirmDialog: true
  };
  public toolbar: ToolbarItem[] = ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'ExpandAll', 'CollapseAll'];
  public splitterSettings: SplitterSettingsModel = {
    columnIndex: 3
  };
  public labelSettings: LabelSettingsModel = {
    leftLabel: 'TaskName',
    taskLabel: '${Progress}%'
  };
  public projectStartDate: Date = new Date('01/29/2025');
  public projectEndDate: Date = new Date('04/20/2025');
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <GanttComponent id='SplitTasks' dataSource={splitTasksData} treeColumnIndex={1} labelSettings={this.labelSettings}
            allowSelection={true} highlightWeekends={true} enableContextMenu={true} toolbar={this.toolbar} editSettings={this.editSettings}
            projectStartDate={this.projectStartDate} projectEndDate={this.projectEndDate}
            taskFields={this.taskFields} splitterSettings={this.splitterSettings} height='650px' taskbarHeight={25} rowHeight={46}>
            <ColumnsDirective>
              <ColumnDirective field='TaskID' width='80' />
              <ColumnDirective field='TaskName' headerText='Task Name' />
              <ColumnDirective field='StartDate' />
              <ColumnDirective field='EndDate' />
              <ColumnDirective field='Duration' />
              <ColumnDirective field='Progress' />
              <ColumnDirective field='Predecessor' />
            </ColumnsDirective>
            <Inject services={[Selection, Toolbar, Edit, ContextMenu]} />
          </GanttComponent>
        </div>
      </div>
    )
  }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<SplitTasks />);