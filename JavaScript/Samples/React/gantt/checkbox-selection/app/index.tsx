import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Selection, LabelSettingsModel, SplitterSettingsModel, SelectionSettingsModel, ColumnsDirective, ColumnDirective, Filter, Toolbar, ToolbarItem } from '@syncfusion/ej2-react-gantt';
import { hierarchyCheckboxData } from '../data';
import { SampleBase } from './sample-base';
import { PropertyPane } from './property-pane';
import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';


export class GanttCheckBoxSelection extends SampleBase<{}, {}> {
  private ganttInstance: GanttComponent;
  private dropdownModeList: DropDownListComponent;
  public dropdownModeListData: { [key: string]: Object }[] = [
    { id: 'self', type: 'self' },
    { id: 'hierarchy', type: 'hierarchy' },
    { id: 'filteredHierarchy', type: 'filteredHierarchy' }
  ];

  public onChange = (e: ChangeEventArgs): void => {
    let mode: any = e.value.toString();
    this.ganttInstance.hierarchyCheckboxMode = mode;
    this.ganttInstance.refresh();
  }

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
    columnIndex: 3
  };
  public selectionSettings: SelectionSettingsModel = {
    mode: 'Row',
    type: 'Multiple',
    enableToggle: false
  };
  public toolbar: ToolbarItem[] = ["Search"];
  public projectStartDate: Date = new Date('03/26/2025');
  public projectEndDate: Date = new Date('07/20/2025');
  
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <div className='col-lg-9'>
            <GanttComponent id='GanttCheckBoxSelection' ref={gantt => this.ganttInstance = gantt} dataSource={hierarchyCheckboxData} highlightWeekends={true}
              treeColumnIndex={2} allowSelection={true} allowFiltering={true} enableHover={true} splitterSettings={this.splitterSettings} selectionSettings={this.selectionSettings}
              taskFields={this.taskFields} toolbar={this.toolbar} labelSettings={this.labelSettings} height='650px' hierarchyCheckboxMode='hierarchy' taskbarHeight={25} rowHeight={46}
              projectStartDate={this.projectStartDate} projectEndDate={this.projectEndDate}>
                <ColumnsDirective>
                  <ColumnDirective field="CheckBox" headerText='' showCheckbox={true} width='70px' allowFiltering={false}/>
                  <ColumnDirective field="TaskID" visible={false} />
                  <ColumnDirective field="TaskName" headerText="Task Name" allowReordering={false} width='190px'
                  />
                  <ColumnDirective field="StartDate" headerText="Start Date" width='140px' />
                  <ColumnDirective field="Predecessor" headerText="Predecessor" width='190px'
                  />
                  <ColumnDirective field="Duration" headerText="Duration" allowEditing={false} width='130px' />
                  <ColumnDirective field="Progress" headerText="Progress" />
                </ColumnsDirective>
              <Inject services={[Selection, Toolbar, Filter]} />
            </GanttComponent>
          </div>
          <div className='col-lg-3 property-section'>
            <PropertyPane title='Properties'>
              <table id="property" className="property-panel-table" title="Properties" style={{ width: '100%' }}>
                <tbody>
                  <tr>
                    <td style={{ width: '100%' }}>
                      <div style={{ fontSize: '15px' }}>
                        Hierarchy Checkbox Mode
                      </div>
                    </td>
                  </tr>

                  <tr>
                    <td style={{ width: '100%', paddingRight: '5px' }}>
                      <div style={{ width: '150px' }}>
                        <DropDownListComponent ref={DropDownList => this.dropdownModeList = DropDownList} id='SelectionModeList' tabIndex={1} dataSource={this.dropdownModeListData} fields={{ text: 'type', value: 'id' }}
                          change={this.onChange.bind(this)} value='hierarchy' width='125px'></DropDownListComponent>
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
root.render(<GanttCheckBoxSelection />);