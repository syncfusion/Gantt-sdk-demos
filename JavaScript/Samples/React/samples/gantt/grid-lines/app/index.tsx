import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Selection, DayMarkers, ColumnsDirective, ColumnDirective, GridLine, LabelSettingsModel, SplitterSettingsModel } from '@syncfusion/ej2-react-gantt';
import { projectNewData } from '../data';
import { SampleBase } from './sample-base';
import { PropertyPane } from './property-pane';
import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';

export class GridLines extends SampleBase<{}, {}> {
  public ganttInstance: GanttComponent;
  public dropdownObj: DropDownListComponent;
  public linesData: { [key: string]: Object }[] = [
    { id: 'Both', type: 'Both' },
    { id: 'Vertical', type: 'Vertical' },
    { id: 'Horizontal', type: 'Horizontal' },
    { id: 'None', type: 'None' }
  ];
  private changeLine(args: ChangeEventArgs): void {
    let lines: any = args.value.toString();
    this.ganttInstance.gridLines = lines;
    this.ganttInstance.refresh();
  };
  public gridLines: GridLine = 'Both';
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
    leftLabel: 'TaskName'
  };
  public splitterSettings: SplitterSettingsModel = {
    columnIndex: 2
  };
  public projectStartDate: Date = new Date('03/26/2025');
  public projectEndDate: Date = new Date('07/20/2025');

  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <div className='col-lg-9'>
            <GanttComponent id='GridLines' ref={gantt => this.ganttInstance = gantt} dataSource={projectNewData}
              highlightWeekends={true} taskFields={this.taskFields} labelSettings={this.labelSettings} height='650px' taskbarHeight={25} rowHeight={46}
              treeColumnIndex={1} gridLines={this.gridLines} splitterSettings={this.splitterSettings}
              projectStartDate={this.projectStartDate} projectEndDate={this.projectEndDate}>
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
                        <DropDownListComponent ref={dropdown => this.dropdownObj = dropdown} id='gridLines' dataSource={this.linesData} fields={{ text: 'type', value: 'id' }}
                          value='Both' change={this.changeLine.bind(this)}></DropDownListComponent>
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
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<GridLines />);