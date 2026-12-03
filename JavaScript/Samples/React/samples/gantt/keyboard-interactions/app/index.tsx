import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Selection, DayMarkers, Edit, Filter, Toolbar, ColumnsDirective, ColumnDirective, EditSettingsModel, ToolbarItem, LabelSettingsModel, SplitterSettingsModel } from '@syncfusion/ej2-react-gantt';
import { projectNewData } from '../data';
import { SampleBase } from './sample-base';
import { PropertyPane } from './property-pane';

export class KeyboardInteraction extends SampleBase<{}, {}> {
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
  public editSettings: EditSettingsModel = {
    allowAdding: true,
    allowEditing: true,
    allowDeleting: true,
  };
  public toolbar: ToolbarItem[] = ['Search'];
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
            <GanttComponent id='KeyboardInteraction' dataSource={projectNewData} highlightWeekends={true}
              treeColumnIndex={1} allowSelection={true} allowKeyboard={true}
              toolbar={this.toolbar} editSettings={this.editSettings} splitterSettings={this.splitterSettings}
              taskFields={this.taskFields} labelSettings={this.labelSettings} height='650px' taskbarHeight={25} rowHeight={46}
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
              <Inject services={[Selection, DayMarkers, Edit, Filter, Toolbar]} />
            </GanttComponent>
          </div>
          <div className='col-lg-3 property-section' style={{ height: '450px', overflow: 'auto' }}>
            <PropertyPane title='Event Trace'>
              <table id="property" title="Properties">
                <tbody>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '30%' }}>
                      <b>Keys</b>
                    </td>
                    <td style={{ width: '70%' }}>
                      <b>Description</b>
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>Alt + J</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      Focus Gantt Component
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>Tab / Shift + Tab</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      Focus the next or previous element
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>Home</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      First Row Selection
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>End</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      Last Row Selection
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>DownArrow</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      Move Row Selection Down
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>UpArrow</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      Move Row Selection Up
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>LeftArrow</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      Move Cell Selection Left
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>RightArrow</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      Move Cell Selection Right
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>Ctrl + UpArrow</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      Collapse All
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>Ctrl + DownArrow</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      Expand All
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>Ctrl + Shift + UpArrow</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      Collapse Row
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>Ctrl + Shift + DownArrow</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      Expand Row
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>Enter</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      Save Request
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>Esc</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      Cancel Request
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>Insert</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      Add Record
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>Ctrl + Insert</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      Add Record By Dialog
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>Ctrl + F2</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      Edit Record By Dialog
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>Delete</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      Delete Row
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>Ctrl + Shift + F</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      Focus Search TextBox
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>Shift + F5</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      Focus Task
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>Shift + DownArrow</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      Move Cell Selection Down
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>Shift + UpArrow</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      Move Cell Selection Up
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>Shift + LeftArrow</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      Move Cell Selection Left
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>Shift + RightArrow</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      Move Cell Selection Right
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>Ctrl + Z</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      Undo Last Action
                    </td>
                  </tr>
                  <tr style={{ height: '50px' }}>
                    <td style={{ width: '50%' }}>
                      <b>Ctrl + Y</b>
                    </td>
                    <td style={{ width: '50%' }}>
                      Redo Last Action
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
root.render(<KeyboardInteraction />);