import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Selection, DayMarkers, ColumnsDirective, ColumnDirective, LabelSettingsModel, SplitterSettingsModel, GridLine } from '@syncfusion/ej2-react-gantt';
import { projectNewData } from '../data';
import { PropertyPane } from './property-pane';
import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { updateSampleSection } from './sample-base';

const GridLines = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  let ganttInstance = useRef<GanttComponent>(null);
  let linesData: { [key: string]: Object }[] = [
    { id: 'Both', type: 'Both' },
    { id: 'Vertical', type: 'Vertical' },
    { id: 'Horizontal', type: 'Horizontal' },
    { id: 'None', type: 'None' }
  ];
  const changeLine = (args: ChangeEventArgs): void => {
    let lines: any = args.value.toString();
    ganttInstance.current.gridLines = lines;
    ganttInstance.current.refresh();
  };
  const gridLines: GridLine = 'Both';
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
  const splitterSettings: SplitterSettingsModel = {
    columnIndex: 2
  };
  const projectStartDate: Date = new Date('03/26/2025');
  const projectEndDate: Date = new Date('07/20/2025');
  return (
    <div className='control-pane'>
      <div className='control-section'>
        <div className='col-lg-9'>
          <GanttComponent id='GridLines' ref={ganttInstance} dataSource={projectNewData}
            highlightWeekends={true} taskFields={taskFields} labelSettings={labelSettings} height='650px' taskbarHeight={25} rowHeight={46}
            treeColumnIndex={1} gridLines={gridLines} splitterSettings={splitterSettings}
            projectStartDate={projectStartDate} projectEndDate={projectEndDate}>
            <ColumnsDirective>
              <ColumnDirective field='TaskID' width='80' ></ColumnDirective>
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
        <div className='col-lg-3 property-section'>
          <PropertyPane title='Properties'>
            <table id="property" className="property-panel-table" title="Properties" style={{ width: '100%' }}>
              <tbody>
                <tr>
                  <td style={{ width: '100%' }}>
                    <div style={{ fontSize: '15px' }}>
                      Grid Lines
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style={{ width: '50%', padding: '10px 10px 10px 0px' }}>
                    <div>
                      <DropDownListComponent id='gridLines' dataSource={linesData} fields={{ text: 'type', value: 'id' }}
                        value='Both' change={changeLine.bind(this)}></DropDownListComponent>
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
export default GridLines;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<GridLines />);