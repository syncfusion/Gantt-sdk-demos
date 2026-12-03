import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { GanttComponent, TaskFieldsModel, Inject, Filter, ColumnsDirective, ColumnDirective, Selection, VirtualScroll, Sort, LabelSettingsModel, SplitterSettingsModel, LoadingIndicatorModel } from '@syncfusion/ej2-react-gantt';
import { virtualData } from '../data';
import { updateSampleSection } from './sample-base';
import { PropertyPane } from './property-pane';

const LoadingAnimation = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  let ganttInstance = useRef<GanttComponent>(null);
  let filterType: { [key: string]: Object }[] = [
    { text: 'Shimmer', value: 'Shimmer' },
    { text: 'Spinner', value: 'Spinner' }
  ];
  const onChange = (sel: ChangeEventArgs): void => {
    let type: any = sel.value.toString();
    if (type === "Shimmer") {
      ganttInstance.current.loadingIndicator.indicatorType = "Shimmer";
      ganttInstance.current.enableVirtualMaskRow = true;
      ganttInstance.current.refresh();
    } else {
      ganttInstance.current.loadingIndicator.indicatorType = "Spinner";
      ganttInstance.current.enableVirtualMaskRow = false;
      ganttInstance.current.refresh();
    }
  }
  const taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    endDate: 'EndDate',
    duration: 'Duration',
    progress: 'Progress',
    parentID: 'parentID'
  };
  const splitterSettings: SplitterSettingsModel = {
    columnIndex: 2
  };
  const loadingIndicator: LoadingIndicatorModel = {
    indicatorType: 'Shimmer'
  };
  const labelSettings: LabelSettingsModel = {
    taskLabel: 'Progress'
  };
  const projectEndDate: Date = new Date('09/21/2025');
  return (
    <div className='control-pane'>
      <div className='col-md-9'>
        <GanttComponent id='LoadingAnimation' ref={ganttInstance} dataSource={virtualData} treeColumnIndex={1} labelSettings={labelSettings}
          allowSelection={true} allowFiltering={true} allowSorting={true} highlightWeekends={true} enableVirtualization={true} projectEndDate={projectEndDate}
          taskFields={taskFields} splitterSettings={splitterSettings} height='650px' taskbarHeight={25} rowHeight={46} loadingIndicator={loadingIndicator}>
          <ColumnsDirective>
            <ColumnDirective field='TaskID' width={100} />
            <ColumnDirective field='TaskName' headerText='Task Name' width="300px" />
            <ColumnDirective field='StartDate' width={170} />
            <ColumnDirective field='Duration' />
            <ColumnDirective field='Progress' />
          </ColumnsDirective>
          <Inject services={[Filter, Selection, VirtualScroll, Sort]} />
        </GanttComponent>
      </div>
      <div className='col-md-3 property-section'>
        <PropertyPane title='Properties'>
          <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%' }}>
            <tbody>
              <tr>
                <td style={{ width: '50%', paddingLeft: 0 }}>
                  <div style={{ paddingTop: '10px', paddingLeft: 0 }}>Indicator Type </div>
                </td>
                <td style={{ width: '70%' }}>
                  <div>
                    <DropDownListComponent width="113px" id="seltype" change={onChange}
                      dataSource={filterType} value="Shimmer" />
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
export default LoadingAnimation;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<LoadingAnimation />);