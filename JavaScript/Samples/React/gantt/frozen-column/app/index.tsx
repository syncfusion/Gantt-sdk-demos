import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Selection, ColumnsDirective, ColumnDirective, Freeze, ColumnModel, Toolbar, LabelSettingsModel, ResourceFieldsModel, TimelineSettingsModel, SplitterSettingsModel } from '@syncfusion/ej2-react-gantt';
import { frozenColumnsData, resourceCollection } from '../data';
import { ChangeEventArgs, DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { freezeDirection } from '@syncfusion/ej2-react-grids';
import { SampleBase } from './sample-base';

export class FrozenColumns extends SampleBase<{}, {}> {

  private ganttInstance: GanttComponent;
  private columnDropDown: DropDownListComponent;
  private directionDropDown: DropDownListComponent;
  public columnValue: any = "TaskID";
  public directionValue: any = "Left";
  public leftColumns: { id: string; name: string }[] = [{ id: 'TaskID', name: 'Task ID' },
  { id: 'TaskName', name: 'Task Name' },
  { id: 'StartDate', name: 'Start Date' },
  { id: 'EndDate', name: 'End Date' },
  { id: 'Duration', name: 'Duration' },
  { id: 'Progress', name: 'Progress' },
  { id: 'Predecessor', name: 'Dependency' },
  { id: 'Resources', name: 'Assignee' },
  { id: 'Designation', name: 'Designation' },
  { id: 'Status', name: 'Status' },
  ];
  public directions: { id: string; name: string }[] = [
    { id: 'Left', name: 'Left' },
    { id: 'Right', name: 'Right' },
    { id: 'Fixed', name: 'Fixed' },
    { id: 'None', name: 'None' },
  ];
  public refresh: boolean = true;
  public columnChange = (e: ChangeEventArgs): void => {
    let columnName: any = e.value;
    this.columnValue = columnName;
    let column: ColumnModel = this.ganttInstance.getColumnByField(columnName, this.ganttInstance.columns as ColumnModel[]);
    let value: string = column.freeze === undefined ? 'None' : column.freeze;
    this.refresh = this.directionDropDown.value === value
    this.directionDropDown.value = value;
  }
  public directionChange = (e: ChangeEventArgs): void => {
    if (this.refresh) {
      let columnName: any = this.columnDropDown.value;
      this.directionValue = e.value;
      let columns: ColumnModel[] = this.ganttInstance.getGanttColumns();
      let column = columns.find((col) => col.field === columnName);
      if (column) {
        column.freeze = e.value === 'None' ? 'None' : e.value as freezeDirection;
        this.ganttInstance.columns = columns;
      }
    }
    this.refresh = true;
  }
  public taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    endDate: 'EndDate',
    duration: 'Duration',
    progress: 'Progress',
    dependency: 'Predecessor',
    parentID: 'ParentID',
    resourceInfo: 'Resources',
  };
  public labelSettings: LabelSettingsModel = {
    taskLabel: 'Progress'
  };
  public resourceFields: ResourceFieldsModel = {
    id: 'resourceId',
    name: 'resourceName',
  }
  public timelineSettings: TimelineSettingsModel = {
    showTooltip: true,
    topTier: {
      unit: 'Week',
      format: 'dd/MM/yyyy'
    },
    bottomTier: {
      unit: 'Day',
      count: 1
    }
  };
  public toolbar: any = [
    {
      align: 'Left',
      template: '<div class="left-label"><label>Columns:</label></div>'
    },
    {
      align: 'Left',
      template: () => (
        <DropDownListComponent
          id="columnDD" ref={cd => this.columnDropDown = cd}
          value={this.columnValue}
          change={this.columnChange}
          dataSource={this.leftColumns}
          fields={{ value: 'id', text: 'name' }}
        />
      ),
    },
    {
      align: 'Left',
      template: '<div class="right-label"><label>Freeze Direction:</label></div>'
    },
    {
      align: 'Left',
      template: () => (
        <DropDownListComponent id="directionDD" ref={d => this.directionDropDown = d}
          value={this.directionValue}
          change={this.directionChange}
          dataSource={this.directions}
          fields={{ value: 'id', text: 'name' }} />
      )
    },
  ];
  public projectStartDate: Date = new Date('02/27/2025');
  public projectEndDate: Date = new Date('05/04/2025');
  public splitterSettings: SplitterSettingsModel = {
    position: '70%'
  };
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <GanttComponent id='frozenColumns' ref={g => this.ganttInstance = g} dataSource={frozenColumnsData} treeColumnIndex={1} splitterSettings={this.splitterSettings}
            taskFields={this.taskFields} labelSettings={this.labelSettings} height='650px' taskbarHeight={25} rowHeight={46} timelineSettings={this.timelineSettings} resources={resourceCollection}
            projectStartDate={this.projectStartDate} projectEndDate={this.projectEndDate} allowSelection={false} toolbar={this.toolbar} resourceFields={this.resourceFields}>
            <ColumnsDirective>
              <ColumnDirective field='TaskID' freeze='Left' width='50' ></ColumnDirective>
              <ColumnDirective field='TaskName' headerText='Task Name' width='200' freeze='Left'></ColumnDirective>
              <ColumnDirective field='StartDate' headerText='Start Date'></ColumnDirective>
              <ColumnDirective field='Duration' headerText='Duration'></ColumnDirective>
              <ColumnDirective field='EndDate' headerText='End Date'></ColumnDirective>
              <ColumnDirective field='Progress' headerText='Progress'></ColumnDirective>
              <ColumnDirective field='Predecessor' headerText='Dependency'></ColumnDirective>
              <ColumnDirective field='Resources' headerText='Assignee' freeze='Right' width='200'></ColumnDirective>
              <ColumnDirective field='Designation' headerText='Designation'></ColumnDirective>
              <ColumnDirective field='Status' headerText='Status'></ColumnDirective>
            </ColumnsDirective>
            <Inject services={[Selection, Freeze, Toolbar]} />
          </GanttComponent>
        </div>
      </div>
    )
  }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<FrozenColumns />);