import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Selection, DayMarkers, Filter, Toolbar, ColumnsDirective, ColumnDirective, LabelSettingsModel, SplitterSettingsModel, ToolbarItem } from '@syncfusion/ej2-react-gantt';
import { projectNewData } from '../data';
import { updateSampleSection } from './sample-base';
import { ClickEventArgs } from '@syncfusion/ej2-navigations';


const ToolbarTemplate = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  let ganttInstance = useRef<GanttComponent>(null);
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
  const toolbar: any = ['ExpandAll', 'CollapseAll', { text: 'Quick Filter', tooltipText: 'Quick Filter', id: 'Quick Filter', prefixIcon: 'e-quickfilter' }, { text: 'Clear Filter', tooltipText: 'Clear Filter', id: 'Clear Filter' }];
  const splitterSettings: SplitterSettingsModel = {
    columnIndex: 2
  };
  const labelSettings: LabelSettingsModel = {
    leftLabel: 'TaskName'
  };
  const projectStartDate: Date = new Date('03/26/2025');
  const projectEndDate: Date = new Date('07/20/2025');

  const toolbarClick = (args: ClickEventArgs): void => {
    if (args.item.text === 'Quick Filter') {
      ganttInstance.current.filterByColumn('TaskName', 'startswith', 'Identify');
    }
    if (args.item.text === 'Clear Filter') {
      ganttInstance.current.clearFiltering();
    }
  }
  return (
    <div className='control-pane'>
      <div className='control-section'>
        <GanttComponent id='ToolbarTemplate' ref={ganttInstance} dataSource={projectNewData} highlightWeekends={true}
          allowFiltering={true} treeColumnIndex={1} splitterSettings={splitterSettings}
          toolbar={toolbar} toolbarClick={toolbarClick.bind(this)}
          taskFields={taskFields} labelSettings={labelSettings} height='650px' taskbarHeight={25} rowHeight={46}
          projectStartDate={projectStartDate} projectEndDate={projectEndDate}>
          <ColumnsDirective>
            <ColumnDirective field='TaskID' width='100' ></ColumnDirective>
            <ColumnDirective field='TaskName' width='250'></ColumnDirective>
            <ColumnDirective field='StartDate'></ColumnDirective>
            <ColumnDirective field='EndDate'></ColumnDirective>
            <ColumnDirective field='Duration'></ColumnDirective>
            <ColumnDirective field='Predecessor' width={190}></ColumnDirective>
            <ColumnDirective field='Progress'></ColumnDirective>
          </ColumnsDirective>
          <Inject services={[Selection, DayMarkers, Filter, Toolbar]} />
        </GanttComponent>
      </div>
    </div>
  )
}
export default ToolbarTemplate;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<ToolbarTemplate />);