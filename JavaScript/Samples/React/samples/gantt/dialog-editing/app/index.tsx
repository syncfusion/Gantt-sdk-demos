import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Edit, Selection, DayMarkers, ColumnMenu, Toolbar, Filter, Reorder, Sort, Resize, ColumnsDirective, ColumnDirective, EditDialogFieldsDirective, EditDialogFieldDirective, AddDialogFieldsDirective, AddDialogFieldDirective, EditSettingsModel, SplitterSettingsModel, TimelineSettingsModel, LabelSettingsModel, ResourceFieldsModel, ToolbarItem } from '@syncfusion/ej2-react-gantt';
import { ComboBox } from '@syncfusion/ej2-dropdowns';
import { DataManager } from '@syncfusion/ej2-data';
import { getUniqueID, isNullOrUndefined } from '@syncfusion/ej2-base';
import { dialogData, dataResources } from '../data';
import { SampleBase } from './sample-base';

export class GanttDialogEditing extends SampleBase<{}, {}> {
  public ganttInstance: GanttComponent;

  private taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    endDate: 'EndDate',
    duration: 'Duration',
    dependency: 'Predecessor',
    child: 'subtasks',
    progress: 'Progress',
    segments: 'Segments',
    constraintType: 'ConstraintType',
    constraintDate: 'ConstraintDate',
    resourceInfo: 'Resources',
    manual: 'isManual',
    work: 'Work',
  };

  private resourceFields: ResourceFieldsModel = {
    id: 'resourceId',
    name: 'resourceName',
  };

  private editSettings: EditSettingsModel = {
    allowAdding: true,
    allowEditing: true,
    allowDeleting: true,
    allowTaskbarEditing: true,
    showDeleteConfirmDialog: true,
    mode: 'Dialog',
  };

  private toolbar: ToolbarItem[] = ['Add', 'Edit', 'Delete', 'ExpandAll', 'CollapseAll'];

  private splitterSettings: SplitterSettingsModel = {
    columnIndex: 4
  };

  private timelineSettings: TimelineSettingsModel = {
    showTooltip: true,
    topTier: {
      unit: 'Week',
      format: 'dd/MM/yyyy',
    },
    bottomTier: {
      unit: 'Day',
      count: 1,
    },
  };

  private labelSettings: LabelSettingsModel = {
    rightLabel: 'TaskName',
  };

  private actionComplete = (args: any) => {
    if (args.requestType === 'openAddDialog' || args.requestType === 'openEditDialog') {
      const gantt = (document.getElementById('Dialog') as any)?.ej2_instances[0];
      const tabObj = (document.getElementById(`${gantt.element.id}_Tab`) as any)?.ej2_instances[0];
      const selectedTab = tabObj.selected;
      if (tabObj) {
        tabObj.selected = (args: any) => {
          if (args.selectedIndex === 1) {
            const gridObj = (document.getElementById(`${gantt.element.id}DependencyTabContainer`) as any)?.ej2_instances[0];
            if (gridObj) {
              gridObj.queryCellInfo = (args: any) => {
                if (args.column.field === 'name') {
                  args.cell.innerText = args.data.name.substring(args.data.id.length + 1);
                }
              };
              const cols = gridObj.columns;
              cols[1].edit.write = (args: any) => {
                if (args.requestType === 'add') {
                  args.rowData.uniqueId = getUniqueID('gantt');
                }
                const field = 'name';
                const dependencygridData = gantt?.editModule.dialogModule.idCollection || [];
                for (let i = 0; i < dependencygridData.length; i++) {
                  dependencygridData[i].text = dependencygridData[i].text.substring(
                    dependencygridData[i].id.length + 1
                  );
                }
                let comboValue = '';
                if (args.rowData[field]) {
                  comboValue = args.rowData[field].substring(0, args.rowData.id.length);
                }
                const autoObj = new ComboBox({
                  dataSource: new DataManager(dependencygridData),
                  popupHeight: '180px',
                  allowCustom: false,
                  enableRtl: gantt?.enableRtl,
                  fields: { value: 'value', text: 'text' },
                  value: comboValue,
                  change: (arg: any) => {
                    const tr = arg.element.closest('tr');
                    const idInput = tr.querySelector(`#${gantt?.element.id}DependencyTabContainerid`);
                    if (idInput) {
                      if (!isNullOrUndefined(arg.itemData) && !isNullOrUndefined(arg.item)) {
                        idInput.value = arg.itemData.value;
                      } else {
                        idInput.value = '';
                      }
                    }
                  },
                  autofill: true,
                });
                autoObj.appendTo(args.element);
              };
              cols[1].edit.read = (args: any) => {
                const ej2Instance = args.ej2_instances[0];
                return ej2Instance.value + '-' + ej2Instance.text;
              };
              gridObj.refresh();
            }
          }
          if (selectedTab) {
            selectedTab.call(tabObj, args);
          }
        };
      }
    }
  };

  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <GanttComponent
            id="Dialog" ref={gantt => this.ganttInstance = gantt} dataSource={dialogData} taskFields={this.taskFields} resourceFields={this.resourceFields} resources={dataResources} editSettings={this.editSettings}
            toolbar={this.toolbar} renderBaseline={true} treeColumnIndex={1} taskMode="Custom" allowSelection={true} showColumnMenu={true} splitterSettings={this.splitterSettings}
            gridLines="Both" highlightWeekends={true} timelineSettings={this.timelineSettings} labelSettings={this.labelSettings} allowResizing={true} taskbarHeight={25} rowHeight={46} height="650px"
            projectStartDate={new Date('03/30/2025')} projectEndDate={new Date('07/19/2025')} actionComplete={this.actionComplete}>
            <ColumnsDirective>
              <ColumnDirective field="TaskID" headerText="Task ID" width="110" />
              <ColumnDirective field="TaskName" headerText="Task Name" width="200" />
              <ColumnDirective field="StartDate" headerText="Start Date" />
              <ColumnDirective field="Duration" headerText="Duration" />
              <ColumnDirective field="ConstraintType" width="173" />
              <ColumnDirective field="ConstraintDate" width="176" />
              <ColumnDirective field="isManual" width="150" />
              <ColumnDirective field="Work" />
            </ColumnsDirective>
            <AddDialogFieldsDirective>
              <AddDialogFieldDirective
                type="General"
                fields={['TaskID', 'TaskName', 'StartDate', 'Duration', 'EndDate', 'Progress']}
              />
              <AddDialogFieldDirective type="Dependency" />
              <AddDialogFieldDirective
                type="Resources"
                additionalParams={{
                  allowFiltering: true,
                  allowSorting: true,
                  allowResizing: true,
                  showColumnMenu: true,
                  columns: [
                    { field: 'resourceId', width: 80 },
                    {
                      field: 'resourceName',
                      headerText: 'Resource Name',
                      width: 180,
                      template: '<div><img src="https://ej2.syncfusion.com/react/demos/src/gantt/images/${resourceName}.png" style="height:25px;width:25px" /><div style="display:inline-block;width:100%;position:relative;left:5px">${resourceName}</div></div>',
                    },
                    { field: 'unit', width: 92 },
                    {
                      field: 'role',
                      headerText: 'Role',
                      allowEditing: false,
                      width: 120,
                    },
                  ],
                  filterSettings: { type: 'Menu' },
                }}
              />
              <AddDialogFieldDirective type="Segments" />
              <AddDialogFieldDirective
                type="Advanced"
                fields={['ConstraintType', 'ConstraintDate', 'isManual', 'Work']}
              />
            </AddDialogFieldsDirective>
            <EditDialogFieldsDirective>
              <EditDialogFieldDirective
                type="General"
                fields={['TaskID', 'TaskName', 'StartDate', 'Duration', 'EndDate', 'Progress']}
              />
              <EditDialogFieldDirective
                type="Dependency"
                additionalParams={{
                  allowSorting: true,
                  toolbar: ['Add', 'Edit', 'Delete', 'Search'],
                  editSettings: { allowEditing: true, allowAdding: true, allowDeleting: true },
                  searchSettings: { fields: ['name'], ignoreCase: true },
                }}
              />
              <EditDialogFieldDirective
                type="Resources"
                additionalParams={{
                  allowFiltering: true,
                  allowSorting: true,
                  allowResizing: true,
                  showColumnMenu: true,
                  columns: [
                    { field: 'resourceId', width: 80 },
                    {
                      field: 'resourceName',
                      headerText: 'Resource Name',
                      width: 180,
                      template: '<div><img src="https://ej2.syncfusion.com/react/demos/src/gantt/images/${resourceName}.png" style="height:25px;width:25px" /><div style="display:inline-block;width:100%;position:relative;left:5px">${resourceName}</div></div>',
                    },
                    { field: 'unit', width: 92 },
                    {
                      field: 'role',
                      headerText: 'Role',
                      allowEditing: false,
                      width: 120,
                    },
                  ],
                  filterSettings: { type: 'Menu' },
                }}
              />
              <EditDialogFieldDirective
                type="Segments"
                additionalParams={{
                  allowFiltering: true,
                  allowSorting: true,
                  allowReordering: true,
                  allowResizing: true,
                  toolbar: ['Add', 'Edit', 'Delete'],
                  editSettings: { allowEditing: true, allowAdding: true, allowDeleting: true },
                  filterSettings: { type: 'Menu' },
                }}
              />
              <EditDialogFieldDirective
                type="Advanced"
                fields={['ConstraintType', 'ConstraintDate', 'isManual', 'Work']}
              />
            </EditDialogFieldsDirective>

            <Inject services={[Selection, Edit, DayMarkers, ColumnMenu, Toolbar, Filter, Reorder, Sort, Resize]} />
          </GanttComponent>
        </div>

      </div>
    );
  }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<GanttDialogEditing />);