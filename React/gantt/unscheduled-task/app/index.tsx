import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Edit, Toolbar, Selection, EditSettingsModel, ToolbarItem, LabelSettingsModel, SplitterSettingsModel, ColumnModel, DayMarkers } from '@syncfusion/ej2-react-gantt';
import { unscheduledData } from '../data';
import { SampleBase } from './sample-base';


export class UnscheduledTask extends SampleBase<{}, {}> {
  private ganttInstance: GanttComponent;
  public taskFields: TaskFieldsModel = {
    id: 'TaskId',
    name: 'TaskName',
    startDate: 'StartDate',
    endDate: 'EndDate',
    duration: 'Duration',
  };
  public editSettings: EditSettingsModel = {
    allowAdding: true,
    allowEditing: true,
  };
  public toolbar: any = [{ text: 'Insert task', tooltipText: 'Insert task at top', id: 'toolbarAdd', prefixIcon: 'e-add-icon tb-icons' }];
  public labelSettings: LabelSettingsModel = {
    leftLabel: 'TaskName',
    rightLabel: 'TaskType'
  };
  public splitterSettings: SplitterSettingsModel = {
    columnIndex: 4
  };
  public columns: ColumnModel[] = [
    { field: 'TaskId', width: 90 },
    { field: 'TaskName', width: 150 },
    { field: 'StartDate', width: 120 },
    { field: 'EndDate', width: 120 },
    { field: 'Duration', width: 90 }
  ];
  public projectStartDate: Date = new Date('12/29/2024');
  public projectEndDate: Date = new Date('02/14/2025');
  public toolbarClickEvent(): void {
    var data = {
      Duration: null,
      StartDate: null,
      EndDate: null,
      TaskType: ''
    };
    this.ganttInstance.addRecord(data)
  }
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <GanttComponent id='Unscheduled' ref={gantt => this.ganttInstance = gantt} dataSource={unscheduledData}
            taskFields={this.taskFields} height='650px' taskbarHeight={25} rowHeight={46} editSettings={this.editSettings} allowSelection={true}
            toolbar={this.toolbar} labelSettings={this.labelSettings} highlightWeekends={true} allowUnscheduledTasks={true}
            toolbarClick={this.toolbarClickEvent.bind(this)} splitterSettings={this.splitterSettings} columns={this.columns}
            projectStartDate={this.projectStartDate} projectEndDate={this.projectEndDate}>
            <Inject services={[Toolbar, Edit, Selection, DayMarkers]} />
          </GanttComponent>
        </div>

      </div>
    )
  }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<UnscheduledTask />);