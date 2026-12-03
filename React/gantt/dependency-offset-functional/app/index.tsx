import { createRoot } from 'react-dom/client';
﻿import * as React from 'react';
import { useEffect } from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Selection, Edit, ColumnsDirective, ColumnDirective, EditSettingsModel, LabelSettingsModel, SplitterSettingsModel, DayMarkers} from '@syncfusion/ej2-react-gantt';
import { leadLagOffsetData } from '../data';
import { updateSampleSection } from './sample-base';

const DependencyOffset = () => {
  useEffect(() => {
    updateSampleSection();
  }, []);

  const taskFields: TaskFieldsModel = {
    id: 'TaskID',
    name: 'TaskName',
    startDate: 'StartDate',
    endDate: 'EndDate',
    duration: 'Duration',
    progress: 'Progress',
    dependency: 'Predecessor',
    parentID: 'ParentID',
  };

  const labelSettings: LabelSettingsModel = {
    leftLabel: 'TaskName',
  };

  const splitterSettings: SplitterSettingsModel = {
    columnIndex: 3,
  };

  const editSettings: EditSettingsModel = {
    allowAdding: true,
    allowEditing: true,
    allowDeleting: true,
    allowTaskbarEditing: true,
    showDeleteConfirmDialog: true,
  };

  const projectStartDate: Date = new Date('01/01/2026');

  return (
    <div className='control-pane'>
      <div className='control-section'>
        <GanttComponent
          id='DependencyOffset'
          dataSource={leadLagOffsetData}
          taskFields={taskFields}
          allowSelection={true}
          highlightWeekends={true}
          editSettings={editSettings}
          splitterSettings={splitterSettings}
          height='650px'
          taskbarHeight={25}
          rowHeight={46}
          treeColumnIndex={1}
          labelSettings={labelSettings}
          projectStartDate={projectStartDate}
          gridLines='Both'
        >
          <ColumnsDirective>
            <ColumnDirective field='TaskID' visible={false} />
            <ColumnDirective field='TaskName' headerText='Task Name' width='200' />
            <ColumnDirective field='Predecessor' headerText='Dependency' width='160' />
            <ColumnDirective field='StartDate' headerText='Start Date' width='130' />
            <ColumnDirective field='Duration' headerText='Duration' width='110' />
            <ColumnDirective field='Progress' headerText='Progress' width='100' />
          </ColumnsDirective>
          <Inject services={[Edit, Selection, DayMarkers]} />
        </GanttComponent>
      </div>


    </div>
  );
};

export default DependencyOffset;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<DependencyOffset />);