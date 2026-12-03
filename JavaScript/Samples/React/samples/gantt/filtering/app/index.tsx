import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { GanttComponent, TaskFieldsModel, Inject, Filter, ColumnsDirective, ColumnDirective, Selection, LabelSettingsModel, SplitterSettingsModel, TimelineSettingsModel, DayWorkingTimeModel } from '@syncfusion/ej2-react-gantt';
import { filteredData } from '../data';
import { SampleBase } from './sample-base';
import { PropertyPane } from './property-pane';

export class Filtering extends SampleBase<{}, {}> {
  private ganttInstance: GanttComponent;
  private filterType: { [key: string]: Object }[] = [
    { text: 'Menu', value: 'Menu' },
    { text: 'Excel', value: 'Excel' }
  ];
  private modes: { [key: string]: Object }[] = [
    { text: 'Parent', value: 'Parent' },
    { text: 'Child', value: 'Child' },
    { text: 'Both', value: 'Both' },
    { text: 'None', value: 'None' },
  ];
  public onChange(sel: ChangeEventArgs): void {
    let type: any = sel.value.toString();
    this.ganttInstance.filterSettings.type = type;
    this.ganttInstance.clearFiltering();
  }
  public onChange2(sel: ChangeEventArgs): void {
    let mode: any = sel.value.toString();
    this.ganttInstance.filterSettings.hierarchyMode = mode;
    this.ganttInstance.clearFiltering();
  }
  public taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    endDate: 'EndDate',
    duration: 'Duration',
    dependency: 'Predecessor',
    child: 'subtasks'
  };
  public projectStartDate = new Date('07/16/2025 02:00:00 AM');
  public projectEndDate = new Date('07/25/2025');
  public timelineSettings: TimelineSettingsModel = {
    timelineUnitSize: 70,
    topTier: {
      format: 'MMM dd, yyyy',
      unit: 'Day',
    },
    bottomTier: {
      unit: 'Hour',
      format: 'h.mm a'
    },
  };
  public splitterSettings: SplitterSettingsModel = {
    columnIndex: 3
  };
  public dayWorkingTime: DayWorkingTimeModel[] = [{ from: 0, to: 24 }]
  public labelSettings: LabelSettingsModel = {
    rightLabel: 'TaskName'
  };
  public actionCompleteEvent(args): any {
    if (args.requestType == "filterafteropen" && (args.columnName === "StartDate" || args.columnName === "EndDate")
      && this.ganttInstance.filterSettings.type === "Menu") {
      args.filterModel.dlgDiv.querySelector('.e-datetimepicker').ej2_instances[0].min = new Date(2025, 5, 1);
      args.filterModel.dlgDiv.querySelector('.e-datetimepicker').ej2_instances[0].max = new Date(2025, 8, 30);
      args.filterModel.dlgDiv.querySelector('.e-datetimepicker').ej2_instances[0].showTodayButton = false;
      args.filterModel.dlgDiv.querySelector('.e-datetimepicker').ej2_instances[0].dataBind();
    }
  }
  render() {
    return (
      <div className='control-pane'>
        <div className='col-md-9'>
          <GanttComponent id='Filtering' ref={gantt => this.ganttInstance = gantt} dataSource={filteredData} durationUnit='Hour' treeColumnIndex={0}
            allowFiltering={true} includeWeekend={true} allowSorting={true} dateFormat='MM/dd/yyyy hh:mm:ss'
            projectStartDate={this.projectStartDate} projectEndDate={this.projectEndDate} taskFields={this.taskFields}
            timelineSettings={this.timelineSettings} splitterSettings={this.splitterSettings}
            labelSettings={this.labelSettings} filterSettings={{ type: 'Menu', hierarchyMode: 'Parent' }} dayWorkingTime={this.dayWorkingTime}
            height='650px' taskbarHeight={25} rowHeight={46} actionComplete={this.actionCompleteEvent.bind(this)}>
            <ColumnsDirective>
              <ColumnDirective field='TaskName' headerText='Task Name' width='250' clipMode='EllipsisWithTooltip'></ColumnDirective>
              <ColumnDirective field='StartDate' headerText='Start Date'></ColumnDirective>
              <ColumnDirective field='Duration' headerText='Duration'></ColumnDirective>
              <ColumnDirective field='EndDate' headerText='End Date'></ColumnDirective>
              <ColumnDirective field='Predecessor' headerText='Predecessor' width={190}></ColumnDirective>
            </ColumnsDirective>
            <Inject services={[Filter, Selection]} />
          </GanttComponent>
          <div style={{ float: 'right', margin: '10px' }}>Source:
            <a href="https://en.wikipedia.org/wiki/Apollo_11#Launch_and_flight_to_lunar_orbit"
              target='_blank'>https://en.wikipedia.org/</a>
          </div>
        </div>
        <div className='col-md-3 property-section'>
          <PropertyPane title='Properties'>
            <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%' }}>
              <tbody>
                <tr>
                  <td style={{ width: '30%' }}>
                    <div style={{ paddingTop: '10px' }}> Filter Type </div>
                  </td>
                  <td style={{ width: '70%' }}>
                    <div>
                      <DropDownListComponent width="100px" id="seltype" change={this.onChange.bind(this)}
                        dataSource={this.filterType} value="Menu" />
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ width: '30%' }}>
                    <div style={{ paddingTop: '10px' }}> Hierarchy Mode </div>
                  </td>
                  <td style={{ width: '70%' }}>
                    <div>
                      <DropDownListComponent width="100px" id="selmode" change={this.onChange2.bind(this)}
                        dataSource={this.modes} value="Parent" />
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </PropertyPane>
        </div>

      </div>
    )
  }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Filtering />);