import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { GanttComponent, TaskFieldsModel, Inject, Filter, ColumnsDirective, ColumnDirective, Selection, LabelSettingsModel, SplitterSettingsModel, TimelineSettingsModel, DayWorkingTimeModel } from '@syncfusion/ej2-react-gantt';
import { filteredData } from '../data';
import { updateSampleSection } from './sample-base';
import { PropertyPane } from './property-pane';

const Filtering = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  let ganttInstance = useRef<GanttComponent>(null);
  let filterType: { [key: string]: Object }[] = [
    { text: 'Menu', value: 'Menu' },
    { text: 'Excel', value: 'Excel' }
  ];
  let modes: { [key: string]: Object }[] = [
    { text: 'Parent', value: 'Parent' },
    { text: 'Child', value: 'Child' },
    { text: 'Both', value: 'Both' },
    { text: 'None', value: 'None' },
  ];
  const onChange = (sel: ChangeEventArgs): void => {
    let type: any = sel.value.toString();
    ganttInstance.current.filterSettings.type = type;
    ganttInstance.current.clearFiltering();
  }
  const onChange2 = (sel: ChangeEventArgs): void => {
    let mode: any = sel.value.toString();
    ganttInstance.current.filterSettings.hierarchyMode = mode;
    ganttInstance.current.clearFiltering();
  }
  const taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    endDate: 'EndDate',
    duration: 'Duration',
    dependency: 'Predecessor',
    child: 'subtasks'
  };
  const projectStartDate = new Date('07/16/2025 02:00:00 AM');
  const projectEndDate = new Date('07/25/2025');
  const timelineSettings: TimelineSettingsModel = {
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
  const splitterSettings: SplitterSettingsModel = {
    columnIndex: 3
  };
  const dayWorkingTime: DayWorkingTimeModel[] = [{ from: 0, to: 24 }]
  const labelSettings: LabelSettingsModel = {
    rightLabel: 'TaskName'
  };
  const actionCompleteEvent = (args): any => {
    if (args.requestType == "filterafteropen" && (args.columnName === "StartDate" || args.columnName === "EndDate")
      && ganttInstance.current.filterSettings.type === "Menu") {
      args.filterModel.dlgDiv.querySelector('.e-datetimepicker').ej2_instances[0].min = new Date(2025, 5, 1);
      args.filterModel.dlgDiv.querySelector('.e-datetimepicker').ej2_instances[0].max = new Date(2025, 8, 30);
      args.filterModel.dlgDiv.querySelector('.e-datetimepicker').ej2_instances[0].showTodayButton = false;
      args.filterModel.dlgDiv.querySelector('.e-datetimepicker').ej2_instances[0].dataBind();
    }
  }
  return (
    <div className='control-pane'>
      <div className='col-md-9'>
        <GanttComponent id='Filtering' ref={ganttInstance} dataSource={filteredData} durationUnit='Hour' treeColumnIndex={0}
          allowFiltering={true} includeWeekend={true} allowSorting={true} dateFormat='MM/dd/yyyy hh:mm:ss'
          projectStartDate={projectStartDate} projectEndDate={projectEndDate} taskFields={taskFields}
          timelineSettings={timelineSettings} splitterSettings={splitterSettings}
          labelSettings={labelSettings} filterSettings={{ type: 'Menu', hierarchyMode: 'Parent' }} dayWorkingTime={dayWorkingTime}
          height='650px' taskbarHeight={25} rowHeight={46} actionComplete={actionCompleteEvent.bind(this)}>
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
            target='_blank'>https://en.wikipedia.org/wiki/Apollo_11</a>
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
                    <DropDownListComponent width="100px" id="seltype" change={onChange.bind(this)}
                      dataSource={filterType} value="Menu" />
                  </div>
                </td>
              </tr>
              <tr>
                <td style={{ width: '30%' }}>
                  <div style={{ paddingTop: '10px' }}> Hierarchy Mode </div>
                </td>
                <td style={{ width: '70%' }}>
                  <div>
                    <DropDownListComponent width="100px" id="selmode" change={onChange2.bind(this)}
                      dataSource={modes} value="Parent" />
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
export default Filtering;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Filtering />);