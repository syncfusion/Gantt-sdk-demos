import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { GanttComponent, EditDialogFieldsDirective, DayMarkers, EditDialogFieldDirective, Inject, Edit, Selection, Toolbar, ContextMenuClickEventArgs, IGanttData, ContextMenuOpenEventArgs, Resize, Sort, ContextMenu, ColumnsDirective, ColumnDirective, TaskFieldsModel, ResourceFieldsModel, EditSettingsModel, SplitterSettingsModel, GridLine, ToolbarItem, TimelineSettingsModel, LabelSettingsModel } from '@syncfusion/ej2-react-gantt';
import { contextMenuData, editingResources } from '../data';
import { ContextMenuItemModel } from '@syncfusion/ej2-react-grids';
import { updateSampleSection } from './sample-base';

const ContextMenuItem = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  const taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    endDate: 'EndDate',
    duration: 'Duration',
    progress: 'Progress',
    dependency: 'Predecessor',
    parentID: 'ParentId',
    notes: 'info',
    resourceInfo: 'resources'
  };
  const resourceFields: ResourceFieldsModel = {
    id: 'resourceId',
    name: 'resourceName'
  };
  const editSettings: EditSettingsModel = {
    allowAdding: true,
    allowEditing: true,
    allowDeleting: true,
    allowTaskbarEditing: true,
    showDeleteConfirmDialog: true,
    allowTaskbarDraw: true
  };
  const splitterSettings: SplitterSettingsModel = {
    columnIndex: 3
  };
  let ganttInstance = useRef<GanttComponent>(null);
  const projectStartDate: Date = new Date('03/25/2025');
  const projectEndDate: Date = new Date('09/08/2025');
  const gridLines: GridLine = 'Both';
  const toolbar: ToolbarItem[] = ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'ExpandAll', 'CollapseAll'];
  const timelineSettings: TimelineSettingsModel = {
    topTier: {
      unit: 'Week',
      format: 'MMM dd, y',
    },
    bottomTier: {
      unit: 'Day',
    },
  };
  const labelSettings: LabelSettingsModel = {
    leftLabel: 'TaskName',
    rightLabel: 'resources'
  };
  const contextMenuOpen = (args: ContextMenuOpenEventArgs): void => {
    let record: IGanttData = args.rowData;
    if (args.type !== 'Header' && record) {
      if (!record.hasChildRecords) {
        args.hideItems.push('Collapse the Row');
        args.hideItems.push('Expand the Row');
      } else {
        if (record.expanded) {
          args.hideItems.push('Expand the Row');
        } else {
          args.hideItems.push('Collapse the Row');
        }
      }
    }
  }
  const contextMenuClick = (args: ContextMenuClickEventArgs): void => {
    let record: IGanttData = args.rowData;
    if (args.item.id === 'collapserow') {
      ganttInstance.current.collapseByID(Number(record.ganttProperties.taskId));
    }
    if (args.item.id === 'expandrow') {
      ganttInstance.current.expandByID(Number(record.ganttProperties.taskId));
    }
  }
  const contextMenuItems: any = ['AutoFitAll', 'AutoFit', 'TaskInformation', 'DeleteTask', 'Save', 'Cancel',
    'SortAscending', 'SortDescending', 'Add', 'DeleteDependency', 'Convert', 'Indent', 'Outdent',
    { text: 'Collapse the Row', target: '.e-content', id: 'collapserow' } as ContextMenuItemModel,
    { text: 'Expand the Row', target: '.e-content', id: 'expandrow' } as ContextMenuItemModel];
  return (
    <div className='control-pane'>
      <div className='control-section'>
        <GanttComponent id='ContextMenu' ref={ganttInstance} dataSource={contextMenuData} dateFormat={'MMM dd, y'} enableContextMenu={true}
          treeColumnIndex={1} allowSelection={true} showColumnMenu={false} highlightWeekends={true} allowSorting={true} allowResizing={true}
          contextMenuItems={contextMenuItems} contextMenuOpen={contextMenuOpen.bind(this)} contextMenuClick={contextMenuClick.bind(this)}
          allowUnscheduledTasks={true} projectStartDate={projectStartDate} projectEndDate={projectEndDate}
          taskFields={taskFields} timelineSettings={timelineSettings} labelSettings={labelSettings} splitterSettings={splitterSettings}
          height='650px' taskbarHeight={25} rowHeight={46} editSettings={editSettings} gridLines={gridLines} toolbar={toolbar} resourceFields={resourceFields} resources={editingResources}>
          <ColumnsDirective>
            <ColumnDirective field='TaskID' width='80' visible={false}></ColumnDirective>
            <ColumnDirective field='TaskName' headerText='Job Name' width='250' clipMode='EllipsisWithTooltip'></ColumnDirective>
            <ColumnDirective field='StartDate'></ColumnDirective>
            <ColumnDirective field='EndDate'></ColumnDirective>
            <ColumnDirective field='Duration'></ColumnDirective>
            <ColumnDirective field='Progress'></ColumnDirective>
            <ColumnDirective field='Predecessor'></ColumnDirective>
          </ColumnsDirective>
          <EditDialogFieldsDirective>
            <EditDialogFieldDirective type='General' headerText='General'></EditDialogFieldDirective>
            <EditDialogFieldDirective type='Dependency'></EditDialogFieldDirective>
            <EditDialogFieldDirective type='Resources'></EditDialogFieldDirective>
            <EditDialogFieldDirective type='Notes'></EditDialogFieldDirective>
          </EditDialogFieldsDirective>
          <Inject services={[Edit, Selection, Toolbar, DayMarkers, ContextMenu, Resize, Sort]} />
        </GanttComponent>
        <div style={{ float: 'right', margin: '10px' }}>Source:
          <a href="https://en.wikipedia.org/wiki/Construction" target="_blank" rel="noopener noreferrer">https://en.wikipedia.org/wiki/Construction</a>
        </div>
      </div>
    </div>
  )
}
export default ContextMenuItem;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<ContextMenuItem />);