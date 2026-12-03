import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { useEffect } from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Edit, Selection, ColumnsDirective, ColumnDirective, GridLine, EditSettingsModel, SplitterSettingsModel, TimelineSettingsModel, LabelSettingsModel } from '@syncfusion/ej2-react-gantt';
import { infiniteTimelineScrollData } from '../data';
import { updateSampleSection } from './sample-base';

const InfiniteTimelineScroll = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  let ganttInstance: GanttComponent;
  const taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    duration: 'Duration',
    progress: 'Progress',
    dependency: 'Predecessor',
    child: 'subtasks'
  };
  const editSettings: EditSettingsModel = {
    allowAdding: true,
    allowEditing: true,
    allowDeleting: true,
    allowTaskbarEditing: true,
    showDeleteConfirmDialog: true
  };
  const splitterSettings: SplitterSettingsModel = {
    columnIndex: 3
  };
  const gridLines: GridLine = 'Both';
  const timelineSettings: TimelineSettingsModel = {
    topTier: {
      unit: 'Week',
      format: 'MMM dd, y',
    },
    bottomTier: {
      unit: 'Day',
    },
    viewStartDate: new Date('12/29/2025'),
    viewEndDate: new Date('04/05/2026')
  };
  const labelSettings: LabelSettingsModel = {
    leftLabel: 'TaskID',
    rightLabel: 'TaskName',
    taskLabel: '${Progress}%'
  };

  return (
    <div className='control-pane'>
      <div className='control-section'>
        <GanttComponent id='InfiniteScrolling' ref={gantt => ganttInstance = gantt} dataSource={infiniteTimelineScrollData}
          enableInfiniteTimelineScroll={true} treeColumnIndex={1} allowSelection={true} highlightWeekends={true}
          taskFields={taskFields} timelineSettings={timelineSettings} labelSettings={labelSettings} splitterSettings={splitterSettings}
          height='650px' editSettings={editSettings} gridLines={gridLines} rowHeight={46} >
          <ColumnsDirective>
            <ColumnDirective field='TaskID' width='80' ></ColumnDirective>
            <ColumnDirective field='TaskName' headerText='Job Name' width='250' clipMode='EllipsisWithTooltip' ></ColumnDirective>
            <ColumnDirective field='StartDate'></ColumnDirective>
            <ColumnDirective field='Duration' ></ColumnDirective>
            <ColumnDirective field='Progress' ></ColumnDirective>
            <ColumnDirective field='Predecessor'></ColumnDirective>
          </ColumnsDirective>
          <Inject services={[Edit, Selection]} />
        </GanttComponent>
      </div>


    </div>
  )
}
export default InfiniteTimelineScroll;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<InfiniteTimelineScroll />);