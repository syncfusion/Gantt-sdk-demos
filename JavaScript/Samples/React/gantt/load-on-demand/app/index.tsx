import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Selection, ColumnsDirective, ColumnDirective, VirtualScroll } from '@syncfusion/ej2-react-gantt';
import { DataManager, WebApiAdaptor } from '@syncfusion/ej2-data';
import { SampleBase } from './sample-base';

export class LoadOnDemand extends SampleBase<{}, {}> {
  public dataSource: DataManager = new DataManager({
    url: 'https://services.syncfusion.com/react/production/api/GanttLoadOnDemand',
    adaptor: new WebApiAdaptor,
    crossDomain: true
  });
  public taskFields: TaskFieldsModel = {
    id: 'taskId',
    name: 'taskName',
    startDate: 'startDate',
    endDate: 'endDate',
    duration: 'duration',
    progress: 'progress',
    hasChildMapping: 'isParent',
    parentID: 'parentID'
  };
  public projectStartDate: Date = new Date('01/02/2000');
  public projectEndDate: Date = new Date('12/01/2002');
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <GanttComponent id='LoadOnDemand' dataSource={this.dataSource} treeColumnIndex={1}
            taskFields={this.taskFields} enableVirtualization={true} loadChildOnDemand={true} height='650px' taskbarHeight={25} rowHeight={46}
            projectStartDate={this.projectStartDate} projectEndDate={this.projectEndDate}>
            <ColumnsDirective>
              <ColumnDirective field='taskId' width='120' headerText='Task ID' ></ColumnDirective>
              <ColumnDirective field='taskName' headerText='Task Name' width='250' allowReordering={false}></ColumnDirective>
              <ColumnDirective field='startDate' headerText='Start Date' allowSorting={false}></ColumnDirective>
              <ColumnDirective field='duration' headerText='Duration' allowEditing={false}></ColumnDirective>
              <ColumnDirective field='progress' headerText='Progress' allowFiltering={false}></ColumnDirective>
            </ColumnsDirective>
            <Inject services={[Selection, VirtualScroll]} />
          </GanttComponent>
        </div>

      </div>
    )
  }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<LoadOnDemand />);