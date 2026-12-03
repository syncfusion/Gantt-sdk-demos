import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Selection, ColumnDirective, ColumnsDirective, VirtualScroll, LabelSettingsModel, SplitterSettingsModel } from '@syncfusion/ej2-react-gantt';
import { virtualData } from '../data';
import { SampleBase } from './sample-base';

export class Virtualscroll extends SampleBase<{}, {}> {
  public taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    endDate: 'EndDate',
    duration: 'Duration',
    progress: 'Progress',
    parentID: 'parentID'
  };
  public splitterSettings: SplitterSettingsModel = {
    columnIndex: 2
  };
  public labelSettings: LabelSettingsModel = {
    taskLabel: 'Progress'
  };
  public projectStartDate: Date = new Date('04/01/2025');
  public projectEndDate: Date = new Date('12/31/2030');
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <GanttComponent id='VirtualScroll' dataSource={virtualData} treeColumnIndex={1} labelSettings={this.labelSettings}
            allowSelection={true} highlightWeekends={true} enableVirtualization={true} enableTimelineVirtualization={true}
            taskFields={this.taskFields} splitterSettings={this.splitterSettings} height='650px' taskbarHeight={25} rowHeight={46} projectEndDate={this.projectEndDate} projectStartDate={this.projectStartDate}>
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
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Virtualscroll />);