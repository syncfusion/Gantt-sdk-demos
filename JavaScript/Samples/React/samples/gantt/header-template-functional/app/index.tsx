import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { useEffect } from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Selection, DayMarkers, ColumnsDirective, ColumnDirective, ResourceFieldsModel, LabelSettingsModel, SplitterSettingsModel } from '@syncfusion/ej2-react-gantt';
import { templateData, editingResources } from '../data';
import { updateSampleSection } from './sample-base';


const HeaderTemplate = () => {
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
    resourceInfo: 'resources',
    child: 'subtasks'
  };
  const resourceFields: ResourceFieldsModel = {
    id: 'resourceId',
    name: 'resourceName'
  };
  const labelSettings: LabelSettingsModel = {
    leftLabel: 'TaskName'
  };
  const splitterSettings: SplitterSettingsModel = {
    columnIndex: 4
  };
  const projectStartDate: Date = new Date('03/24/2025');
  const projectEndDate: Date = new Date('07/06/2025');

  const taskNameHeaderTemplate = () => {
    return(
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div className="gantttaskName"></div>
        <b className='e-header'>Task Name</b>
      </div>
    )
  }

  const startDateHeaderTemplate = () => {
    return(
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div className="ganttstartDate"></div>
        <b className='e-header'>Start Date</b>
      </div>
    )
  }

  const resourceHeaderTemplate = () => {
    return(
      <div style={{ display: 'inline-flex', alignItems: 'center' }}>
        <div className="ganttresource"></div>
        <b className='e-header'>Resources</b>
      </div>
    )
  }

  const durationHeaderTemplate = () => {
    return(
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div className="ganttduration"></div>
        <b className='e-header'>Duration</b>
      </div>
    )
  }

  const progressHeaderTemplate = () => {
    return (
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div className="ganttprogressTemplate"></div>
        <b className='e-header'>Progress</b>
      </div>
    )
  }
  return (
    <div className='control-pane'>
      <div className='control-section'>
        <GanttComponent id='HeaderTemplate' resourceFields={resourceFields} resources={editingResources}
          dataSource={templateData} highlightWeekends={true} splitterSettings={splitterSettings}
          taskFields={taskFields} labelSettings={labelSettings} height='650px' taskbarHeight={25} rowHeight={46}
          projectStartDate={projectStartDate} projectEndDate={projectEndDate}>
          <ColumnsDirective>
            <ColumnDirective field='TaskName' headerText='Job Name'
              headerTemplate={taskNameHeaderTemplate}
              width='250'
            ></ColumnDirective>
            <ColumnDirective field='StartDate'
              headerTemplate={startDateHeaderTemplate}
            ></ColumnDirective>
            <ColumnDirective field='resources'
              headerTemplate={resourceHeaderTemplate}
            ></ColumnDirective>
            <ColumnDirective field='Duration'
              headerTemplate={durationHeaderTemplate}
            ></ColumnDirective>
            <ColumnDirective field='Progress'
              headerTemplate={progressHeaderTemplate}
            ></ColumnDirective>
          </ColumnsDirective>
          <Inject services={[Selection, DayMarkers]} />
        </GanttComponent>
      </div>

    </div>
  )
}
export default HeaderTemplate;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<HeaderTemplate />);