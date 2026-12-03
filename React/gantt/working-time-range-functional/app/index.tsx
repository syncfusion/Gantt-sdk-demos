import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Selection, DayMarkers, DurationUnit, ColumnsDirective, ColumnDirective, TimelineSettingsModel, LabelSettingsModel, SplitterSettingsModel } from '@syncfusion/ej2-react-gantt';
import { workTimeRange } from '../data';
import { PropertyPane } from './property-pane';
import { updateSampleSection } from './sample-base';
import { NumericTextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';

const WorkingTimeRange = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  let ganttInstance = useRef<GanttComponent>(null);
  let workStartTime = useRef<NumericTextBoxComponent>(null);
  let workStartTime1 = useRef<NumericTextBoxComponent>(null);
  let workEndTime1 = useRef<NumericTextBoxComponent>(null);
  let dropselectObj = useRef<DropDownListComponent>(null);
  let workEndTime = useRef<NumericTextBoxComponent>(null);
  let isTimeUpdated: boolean = false;
  let workDays: { [key: string]: Object }[] = [
    { id: 'Monday', day: 'Monday' },
    { id: 'Tuesday', day: 'Tuesday' },
    { id: 'Wednesday', day: 'Wednesday' },
    { id: 'Thursday', day: 'Thursday' },
    { id: 'Friday', day: 'Friday' },
  ];
  const defaultValue: string = "Monday";
  const select = (args: any): void => {
    let startTime: number = 8;
    let endTime: number = 17;
    for (let i = 0; i < ganttInstance.current.weekWorkingTime.length; i++) {
      if (ganttInstance.current.weekWorkingTime[i].dayOfWeek === args.item.innerText) {
        startTime = ganttInstance.current.weekWorkingTime[i].timeRange[0].from;
        endTime = ganttInstance.current.weekWorkingTime[i].timeRange[0].to;
        break;
      }
    }
    workStartTime1.current.value = startTime;
    workEndTime1.current.value = endTime;
  };
  const change1 = (args: any): void => {
    if (workStartTime.current.value >= workEndTime.current.value) {
      if (workStartTime.current.value < 24) {
        workEndTime.current.value = workStartTime.current.value + 1.00;
      }
      else {
        workEndTime.current.value = 0.00;
      }
    }
  };
  const change2 = (args: any): void => {
    if (workStartTime1.current.value >= workEndTime1.current.value) {
      if (workStartTime1.current.value < 24) {
        workEndTime1.current.value = workStartTime1.current.value + 1.00;
      }
      else {
        workEndTime1.current.value = 0.00;
      }
    }
  };
  const taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    endDate: 'EndDate',
    duration: 'Duration',
    progress: 'Progress',
    dependency: 'Predecessor',
    child: 'subtasks'
  };
  const timelineSettings: TimelineSettingsModel = {
    topTier: {
      unit: 'Day',
    },
    bottomTier: {
      unit: 'Hour',
    }
  };
  const durationUnit: DurationUnit = 'Hour';
  const labelSettings: LabelSettingsModel = {
    leftLabel: 'TaskName'
  };
  const projectStartDate: Date = new Date('04/02/2025');
  const projectEndDate: Date = new Date('04/15/2025');
  const perform = (): void => {
    let selectedDay = dropselectObj.current.value;
    let workingTime: any = [];
    let weekWorkingTime = ganttInstance.current.weekWorkingTime;
    let isUpdated = false;
    for (let i = 0; i < weekWorkingTime.length; i++) {
      workingTime.push({ dayOfWeek: weekWorkingTime[i].dayOfWeek, timeRange: weekWorkingTime[i].timeRange });
    }
    for (let i = 0; i < workingTime.length; i++) {
      if (workingTime[i].dayOfWeek === selectedDay) {
        workingTime[i].dayOfWeek = workingTime[i].dayOfWeek;
        workingTime[i].timeRange = [{ from: workStartTime1.current.value, to: workEndTime1.current.value }]
        isUpdated = true;
        break;
      }
    }
    if (!isUpdated) {
      workingTime.push({ dayOfWeek: selectedDay, timeRange: [{ from: workStartTime1.current.value, to: workEndTime1.current.value }] });
    }
    ganttInstance.current.weekWorkingTime = workingTime;
  }
  const update = (): void => {
    let workingTime = [{ from: workStartTime.current.value, to: workEndTime.current.value }];
    ganttInstance.current.dayWorkingTime = workingTime;
  }
  const splitterSettings: SplitterSettingsModel = {
    columnIndex: 1
  };
  return (
    <div className='control-pane'>
      <div className='control-section'>
        <div className='col-lg-8'>
          <GanttComponent id='WorkingTimeRange' ref={ganttInstance} dataSource={workTimeRange}
            highlightWeekends={true} taskFields={taskFields} labelSettings={labelSettings} height='650px' taskbarHeight={25} rowHeight={46}
            timelineSettings={timelineSettings} durationUnit={durationUnit} splitterSettings={splitterSettings}
            projectStartDate={projectStartDate} projectEndDate={projectEndDate}>
            <ColumnsDirective>
              <ColumnDirective field='TaskName' width='280'></ColumnDirective>
              <ColumnDirective field='StartDate'></ColumnDirective>
              <ColumnDirective field='EndDate'></ColumnDirective>
              <ColumnDirective field='Duration'></ColumnDirective>
              <ColumnDirective field='Predecessor'></ColumnDirective>
              <ColumnDirective field='Progress'></ColumnDirective>
            </ColumnsDirective>
            <Inject services={[Selection, DayMarkers]} />
          </GanttComponent>
        </div>
        <div className='col-lg-4 property-section' style={{ paddingLeft: '0px' }}>
          <PropertyPane title='Properties'>
            <table id="property" className="property-panel-table" title="Properties" style={{ width: '100%', paddingLeft: '0px' }}>
              <colgroup>
                <col style={{ width: '55%' }} />
                <col style={{ width: '45%' }} />
              </colgroup>
              <tbody>
                <tr>
                  <td colSpan={2}>
                    <label htmlFor='Time range'>Time Range for all days</label>
                  </td>
                </tr>
                <tr>
                  <td style={{ paddingBottom: '10px' }}>
                    <div id='workStartTime' style={{ marginLeft: '10px', marginTop: "10px" }}>Work Start Time</div>
                  </td>
                  <td>
                    <div>
                      <NumericTextBoxComponent ref={workStartTime} id='workStart' value={8} min={0} max={24} showSpinButton={true} change={change1.bind(this)} width='125px' step={0.5}></NumericTextBoxComponent>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ paddingBottom: '10px' }}>
                    <div id='workEndTime' style={{ marginLeft: '10px', marginTop: "10px" }}>Work End Time</div>
                  </td>
                  <td>
                    <div>
                      <NumericTextBoxComponent ref={workEndTime} id='workEnd' value={17} min={0} max={24} showSpinButton={true} change={change1.bind(this)} width='125px' step={0.5} ></NumericTextBoxComponent>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td colSpan={2}>
                    <div>
                      <ButtonComponent onClick={update.bind(this)}> Update for all days</ButtonComponent>
                    </div>
                  </td>
                </tr>

                <tr style={{ height: '30px' }}>
                  <td colSpan={2}>
                    <label htmlFor='Time range'>Time Range for each day</label>
                  </td>
                </tr>
                <tr>
                  <td style={{ paddingBottom: '10px' }}>
                    <div>
                      <div id="WorkWeek">Working Days</div>
                    </div>
                  </td>
                  <td>
                    <div style={{ paddingTop: '0px', paddingLeft: '0px' }}>
                      <DropDownListComponent ref={dropselectObj} id="WorkWeek" style={{ padding: '2px' }} value={defaultValue}
                        dataSource={workDays} width='100%' popupHeight='350px' fields={{ text: 'day', value: 'id' }}
                        select={select.bind(this)}>
                      </DropDownListComponent>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ paddingBottom: '10px' }}>
                    <div id='workStart1' style={{ marginLeft: '10px', marginTop: "10px" }}>Work Start Time</div>
                  </td>
                  <td>
                    <div>
                      <NumericTextBoxComponent ref={workStartTime1} id='workStart1' value={8} min={0} max={24} showSpinButton={true} change={change2.bind(this)} width='125px' step={0.5}></NumericTextBoxComponent>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ paddingBottom: '10px' }}>
                    <div id='workEnd1' style={{ marginLeft: '10px', marginTop: "10px" }}>Work End Time</div>
                  </td>
                  <td>
                    <div>
                      <NumericTextBoxComponent ref={workEndTime1} id='workEnd1' value={17} min={0} max={24} showSpinButton={true} change={change2.bind(this)} width='125px' step={0.5} ></NumericTextBoxComponent>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td colSpan={2}>
                    <div>
                      <ButtonComponent onClick={perform.bind(this)}> Update for each day</ButtonComponent>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </PropertyPane>
        </div>
      </div>

    </div>
  )
}
export default WorkingTimeRange;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<WorkingTimeRange />);