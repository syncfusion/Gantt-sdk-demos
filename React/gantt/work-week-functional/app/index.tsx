import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { extend } from '@syncfusion/ej2-base';
import { GanttComponent, TaskFieldsModel, Inject, Selection, DayMarkers, ColumnsDirective, ColumnDirective, LabelSettingsModel, SplitterSettingsModel } from '@syncfusion/ej2-react-gantt';
import { projectNewData } from '../data';
import { updateSampleSection } from './sample-base';
import { PropertyPane } from './property-pane';
import { MultiSelectComponent, CheckBoxSelection } from '@syncfusion/ej2-react-dropdowns';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';

const emptyCss = `
.property-panel-table div {
  padding-top: 0px}`;
const WorkWeek = () => {
  useEffect(() => {
    updateSampleSection();
  }, []);

  let ganttInstance = useRef<GanttComponent>(null);
  let showWeekendCheckbox = useRef<CheckBoxComponent>(null);
  let highlightWeekendsCheckbox = useRef<CheckBoxComponent>(null);
  let multiselectObj = useRef<MultiSelectComponent>(null);
  let workDays: { [key: string]: Object }[] = [
    { id: 'Sunday', day: 'Sunday' },
    { id: 'Monday', day: 'Monday' },
    { id: 'Tuesday', day: 'Tuesday' },
    { id: 'Wednesday', day: 'Wednesday' },
    { id: 'Thursday', day: 'Thursday' },
    { id: 'Friday', day: 'Friday' },
    { id: 'Saturday', day: 'Saturday' },
  ];
  const defaultValue: string[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const select = (args: any): void => {
    let workingDays: any = extend([], multiselectObj.current.value, [], true);
    workingDays.push(args.itemData.day);
    ganttInstance.current.workWeek = workingDays;
  };
  const removed = (args: any): void => {
    let index = ganttInstance.current.workWeek.indexOf(args.itemData.day);
    if (index !== -1) {
      ganttInstance.current.workWeek = (multiselectObj.current.value as string[]);
    }
  };
  const showWeekendCheck = (props): any => {
    if (showWeekendCheckbox.current.checked) {
      ganttInstance.current.timelineSettings.showWeekend = true;
      ganttInstance.current.timelineModule.refreshTimeline();
    } else {
      ganttInstance.current.timelineSettings.showWeekend = false;
      ganttInstance.current.timelineModule.refreshTimeline();
    }
  }
  const highlightWeekendsCheck = (props): any => {
    if (highlightWeekendsCheckbox.current.checked) {
      ganttInstance.current.highlightWeekends = true;
      ganttInstance.current.timelineModule.refreshTimeline();
    } else {
      ganttInstance.current.highlightWeekends = false;
      ganttInstance.current.timelineModule.refreshTimeline();
    }
  }
  const taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    endDate: 'EndDate',
    duration: 'Duration',
    progress: 'Progress',
    dependency: 'Predecessor',
    parentID: 'ParentId'
  };
  const labelSettings: LabelSettingsModel = {
    leftLabel: 'TaskName'
  };
  const workWeek: string[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const projectStartDate: Date = new Date('03/26/2025');
  const projectEndDate: Date = new Date('07/20/2025');
  const splitterSettings: SplitterSettingsModel = {
    columnIndex: 1
  };
  return (
    <div className='control-pane'>
      <div className='control-section'>
        <div className='col-lg-8'>
          <GanttComponent id='WorkWeek' ref={ganttInstance} dataSource={projectNewData} treeColumnIndex={1}
            highlightWeekends={true} taskFields={taskFields} labelSettings={labelSettings} splitterSettings={splitterSettings} height='650px' taskbarHeight={25} rowHeight={46}
            projectStartDate={projectStartDate} projectEndDate={projectEndDate}>
            <ColumnsDirective>
              <ColumnDirective field='TaskID' visible={false} width='80' ></ColumnDirective>
              <ColumnDirective field='TaskName' width='250'></ColumnDirective>
              <ColumnDirective field='StartDate'></ColumnDirective>
              <ColumnDirective field='EndDate'></ColumnDirective>
              <ColumnDirective field='Duration'></ColumnDirective>
              <ColumnDirective field='Predecessor'></ColumnDirective>
              <ColumnDirective field='Progress'></ColumnDirective>
            </ColumnsDirective>
            <Inject services={[Selection, DayMarkers]} />
          </GanttComponent>
        </div>
        <div className='col-lg-4 property-section'>
          <PropertyPane title='Properties'>
            <table id="property" className="property-panel-table" title="Properties" style={{ width: '100%' }}>

              <colgroup>
                <col style={{ width: '30%' }} />
                <col style={{ width: '70%' }} />
              </colgroup>
              <tbody>
                <tr>
                  <td style={{ width: '30%' }}>
                    <div>
                      <label htmlFor="WorkWeek">Working Days</label>
                    </div>
                  </td>
                  <td style={{ width: '70%', paddingBottom: '10px' }}>
                    <div style={{ paddingTop: '0px' }}>
                      <MultiSelectComponent ref={multiselectObj} id="WorkWeek" style={{ padding: '2px' }} mode="CheckBox" value={defaultValue}
                        dataSource={workDays} showDropDownIcon={true} popupHeight='350px' fields={{ text: 'day', value: 'id' }}
                        select={select.bind(this)} removed={removed.bind(this)}>
                        <Inject services={[CheckBoxSelection]}></Inject>
                      </MultiSelectComponent>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ width: '42%', paddingBottom: '10px', paddingTop: '10px' }}>
                    <div>Show Weekend</div>
                  </td>
                  <td style={{ width: '70%' }}>
                    <div>
                      <CheckBoxComponent ref={showWeekendCheckbox} id="showWeekendCheck" onClick={showWeekendCheck.bind(this)} className="checkbox" checked={true} />
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ width: '30%', paddingBottom: '10px', paddingTop: '10px' }}>
                    <div>Highlight Weekends</div>
                  </td>
                  <td style={{ width: '70%' }}>
                    <div>
                      <CheckBoxComponent ref={highlightWeekendsCheckbox} id="highlightWeekendsCheck" onClick={highlightWeekendsCheck.bind(this)} className="checkbox" checked={true} />
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </PropertyPane>
        </div>
      </div>
      <style>
        {emptyCss}
      </style>

    </div>
  );
}
export default WorkWeek;


const root = createRoot(document.getElementById('sample') as Element);
root.render(<WorkWeek />);