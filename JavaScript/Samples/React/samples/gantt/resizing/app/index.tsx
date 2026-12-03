import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Selection, Resize, ColumnsDirective, ColumnDirective, LabelSettingsModel, SplitterSettingsModel } from '@syncfusion/ej2-react-gantt';
import { projectNewData } from '../data';
import { SampleBase } from './sample-base';

export class Resizing extends SampleBase<{}, {}> {
  public taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    endDate: 'EndDate',
    duration: 'Duration',
    progress: 'Progress',
    dependency: 'Predecessor',
    parentID: 'ParentId'
  };
  public labelSettings: LabelSettingsModel = {
    rightLabel: 'TaskName'
  };
  public splitterSettings: SplitterSettingsModel = {
    columnIndex: 6
  };
  public projectStartDate: Date = new Date('03/30/2025');
  public projectEndDate: Date = new Date('07/20/2025');
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <GanttComponent id='Resizing' treeColumnIndex={1}
            allowResizing={true} dataSource={projectNewData} highlightWeekends={true} splitterSettings={this.splitterSettings}
            taskFields={this.taskFields} labelSettings={this.labelSettings} height='650px' taskbarHeight={25} rowHeight={46}
            projectStartDate={this.projectStartDate} projectEndDate={this.projectEndDate}>
            <ColumnsDirective>
              <ColumnDirective field='TaskID' headerText='ID' width='80' ></ColumnDirective>
              <ColumnDirective field='TaskName' headerText='Job Name' width='250' minWidth='120' maxWidth='300'></ColumnDirective>
              <ColumnDirective field='StartDate' headerText='Start Date' minWidth='8' width='135'></ColumnDirective>
              <ColumnDirective field='EndDate' headerText='End Date' minWidth='8' width='135'></ColumnDirective>
              <ColumnDirective field='Duration' headerText='Duration' allowResizing={false} width='120'></ColumnDirective>
              <ColumnDirective field='Progress' headerText='Progress' minWidth='8' textAlign='Right' width='120'></ColumnDirective>
              <ColumnDirective field='Predecessor' headerText='Dependency' minWidth='8' textAlign='Left' width='135'></ColumnDirective>
            </ColumnsDirective>
            <Inject services={[Selection, Resize]} />
          </GanttComponent>
        </div>

      </div>
    )
  }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Resizing />);