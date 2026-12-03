import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Edit, Selection, ColumnsDirective, ColumnDirective, EditSettingsModel, LabelSettingsModel, SplitterSettingsModel, TimelineSettingsModel, GridLine } from '@syncfusion/ej2-react-gantt';
import { infiniteTimelineScrollData } from '../data';
import { SampleBase } from './sample-base';

export class InfiniteTimelineScroll extends SampleBase<{}, {}> {
  public taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    duration: 'Duration',
    progress: 'Progress',
    dependency: 'Predecessor',
    child: 'subtasks'
  };
  private ganttInstance: GanttComponent;
  public editSettings: EditSettingsModel = {
    allowAdding: true,
    allowEditing: true,
    allowDeleting: true,
    allowTaskbarEditing: true,
    showDeleteConfirmDialog: true
  };
  public splitterSettings: SplitterSettingsModel = {
    columnIndex: 3
  };
  public gridLines: GridLine = 'Both';
  public timelineSettings: TimelineSettingsModel = {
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
  public labelSettings: LabelSettingsModel = {
    leftLabel: 'TaskID',
    rightLabel: 'TaskName',
    taskLabel: '${Progress}%'
  };
 
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <GanttComponent id='InfiniteScrolling' ref={gantt => this.ganttInstance = gantt} dataSource={infiniteTimelineScrollData}
            enableInfiniteTimelineScroll={true} treeColumnIndex={1} allowSelection={true}
            highlightWeekends={true} splitterSettings={this.splitterSettings} rowHeight={46}
            taskFields={this.taskFields} timelineSettings={this.timelineSettings} labelSettings={this.labelSettings}
            height='650px' editSettings={this.editSettings} gridLines={this.gridLines} >
            <ColumnsDirective>
              <ColumnDirective field='TaskID' width='80' ></ColumnDirective>
              <ColumnDirective field='TaskName' headerText='Job Name' width='250' clipMode='EllipsisWithTooltip'></ColumnDirective>
              <ColumnDirective field='StartDate'></ColumnDirective>
              <ColumnDirective field='Duration' ></ColumnDirective>
              <ColumnDirective field='Progress'></ColumnDirective>
              <ColumnDirective field='Predecessor'></ColumnDirective>
            </ColumnsDirective>
            <Inject services={[Edit, Selection]} />
          </GanttComponent>
        </div>


      </div>
    )
  }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<InfiniteTimelineScroll />);