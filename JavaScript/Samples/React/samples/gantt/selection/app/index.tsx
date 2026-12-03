import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Selection, LabelSettingsModel, SplitterSettingsModel, SelectionSettingsModel } from '@syncfusion/ej2-react-gantt';
import { projectNewData } from '../data';
import { SampleBase } from './sample-base';
import { PropertyPane } from './property-pane';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { ButtonComponent, CheckBoxComponent } from '@syncfusion/ej2-react-buttons';


export class GanttSelection extends SampleBase<{}, {}> {
  private ganttInstance: GanttComponent;
  private dropdownModeList: DropDownListComponent;
  private checkBoxHover: CheckBoxComponent;
  private dropdownTypeList: DropDownListComponent;
  private dropdownToggleList: DropDownListComponent;
  public dropdownModeListData: { [key: string]: Object }[] = [
    { id: 'Row', type: 'Row' },
    { id: 'Cell', type: 'Cell' }
  ];
  public dropDownTypeListData: { [key: string]: Object }[] = [
    { id: 'Single', type: 'Single' },
    { id: 'Multiple', type: 'Multiple' }
  ];
  public dropdownToggleListData: { [key: string]: Object }[] = [
    { id: true, type: 'Enable' },
    { id: false, type: 'Disable' }
  ];
  public toggleValue: boolean = false;
  private perform(): void {
    let mode: any = this.dropdownModeList.value;
    let type: any = this.dropdownTypeList.value;
    let toggle: boolean = this.dropdownToggleList.value as boolean;
    this.ganttInstance.selectionSettings.mode = mode;
    this.ganttInstance.selectionSettings.type = type;
    this.ganttInstance.selectionSettings.enableToggle = toggle;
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
    columnIndex: 2
  };
  public selectionSettings: SelectionSettingsModel = {
    mode: 'Row',
    type: 'Single',
    enableToggle: false
  };
  public projectStartDate: Date = new Date('03/26/2025');
  public projectEndDate: Date = new Date('07/20/2025');
  public onclick = () => {
    if (this.checkBoxHover.checked) {
      this.ganttInstance.enableHover = true;
    } else {
      this.ganttInstance.enableHover = false;
    }
  }
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <div className='col-lg-9'>
            <GanttComponent id='GanttSelection' ref={gantt => this.ganttInstance = gantt} dataSource={projectNewData} highlightWeekends={true}
              treeColumnIndex={1} allowSelection={true} splitterSettings={this.splitterSettings} selectionSettings={this.selectionSettings}
              taskFields={this.taskFields} labelSettings={this.labelSettings} height='650px' taskbarHeight={25} rowHeight={46}
              projectStartDate={this.projectStartDate} projectEndDate={this.projectEndDate}>
              <Inject services={[Selection]} />
            </GanttComponent>
          </div>
          <div className='col-lg-3 property-section'>
            <PropertyPane title='Properties'>
              <table id="property" className="property-panel-table" title="Properties" style={{ width: '100%' }}>
                <tbody>
                  <tr>
                    <td>
                      <div id="hovercheckbox" style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
                        <label htmlFor='hover' style={{ fontWeight: 400, marginBottom: '0px' }} >Enable Hover</label>
                        <CheckBoxComponent ref={check => this.checkBoxHover = check} id="hover" className="checkbox" checked={true} style={{ padding: '0px' }} onClick={this.onclick} />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style={{ width: '100%' }}>
                      <div style={{ fontSize: '15px' }}>
                        Selection Mode
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style={{ width: '100%', paddingRight: '5px' }}>
                      <div style={{ width: '150px' }}>
                        <DropDownListComponent ref={DropDownList => this.dropdownModeList = DropDownList} id='SelectionModeList' tabIndex={1} dataSource={this.dropdownModeListData} fields={{ text: 'type', value: 'id' }}
                          value='Row' width='125px'></DropDownListComponent>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style={{ width: '100%' }}>
                      <div style={{ fontSize: '15px' }}>
                        Selection Type
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style={{ width: '100%', paddingRight: '5px' }}>
                      <div style={{ width: '150px' }}>
                        <DropDownListComponent ref={DropDownList => this.dropdownTypeList = DropDownList} id='SelectionTypeList' tabIndex={1} dataSource={this.dropDownTypeListData} fields={{ text: 'type', value: 'id' }}
                          value='Single' width='125px'></DropDownListComponent>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style={{ width: '100%' }}>
                      <div style={{ fontSize: '15px' }}>
                        Toggle Selection
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style={{ width: '100%', paddingRight: '5px' }}>
                      <div style={{ width: '150px' }}>
                        <DropDownListComponent ref={DropDownList => this.dropdownToggleList = DropDownList} id='SelectionTypeList' tabIndex={1} dataSource={this.dropdownToggleListData} fields={{ text: 'type', value: 'id' }}
                          value={this.toggleValue} width='125px'></DropDownListComponent>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style={{ width: '30%' }}>
                      <div>
                        <ButtonComponent onClick={this.perform.bind(this)}> Update </ButtonComponent>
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
root.render(<GanttSelection />);