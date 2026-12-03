import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { GanttComponent, TaskFieldsModel, Inject, Filter, ColumnsDirective, ColumnDirective, Selection, VirtualScroll, Sort, LabelSettingsModel, SplitterSettingsModel, LoadingIndicatorModel } from '@syncfusion/ej2-react-gantt';
import { virtualData } from '../data';
import { SampleBase } from './sample-base';
import { PropertyPane } from './property-pane';

export class LoadingAnimation extends SampleBase<{}, {}> {
  private ganttInstance: GanttComponent;
  private filterType: { [key: string]: Object }[] = [
    { text: 'Shimmer', value: 'Shimmer' },
    { text: 'Spinner', value: 'Spinner' }
  ];
  public onChange(sel: ChangeEventArgs): void {
    let type: any = sel.value.toString();
    if (type === "Shimmer") {
      this.ganttInstance.loadingIndicator.indicatorType = "Shimmer";
      this.ganttInstance.enableVirtualMaskRow = true;
      this.ganttInstance.refresh();
    } else {
      this.ganttInstance.loadingIndicator.indicatorType = "Spinner";
      this.ganttInstance.enableVirtualMaskRow = false;
      this.ganttInstance.refresh();
    }
  }
  public taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    endDate: 'EndDate',
    duration: 'Duration',
    progress: 'Progress',
    parentID: 'parentID'
  };
  public splitterSettings: SplitterSettingsModel = {
    columnIndex: 2
  };
  public loadingIndicator: LoadingIndicatorModel = {
    indicatorType: 'Shimmer'
  };
  public labelSettings: LabelSettingsModel = {
    taskLabel: 'Progress'
  };
  public projectEndDate: Date = new Date('09/21/2025');
  render() {
    return (
      <div className='control-pane'>
        <div className='col-md-9'>
          <GanttComponent id='LoadingAnimation' ref={gantt => this.ganttInstance = gantt} dataSource={virtualData} treeColumnIndex={1} labelSettings={this.labelSettings}
            allowSelection={true} allowFiltering={true} allowSorting={true} highlightWeekends={true} enableVirtualization={true} projectEndDate={this.projectEndDate}
            taskFields={this.taskFields} splitterSettings={this.splitterSettings} height='650px' taskbarHeight={25} rowHeight={46} loadingIndicator={this.loadingIndicator}>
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
                      <DropDownListComponent width="113px" id="seltype" change={this.onChange.bind(this)}
                        dataSource={this.filterType} value="Shimmer" />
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
root.render(<LoadingAnimation />);