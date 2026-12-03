import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { GanttComponent, TaskFieldsModel, Inject, Selection, DayMarkers, ColumnsDirective, ColumnDirective, LabelSettingsModel, ResourceFieldsModel, SplitterSettingsModel } from '@syncfusion/ej2-react-gantt';
import { labelData, editingResources } from '../data';
import { SampleBase } from './sample-base';

export class TasklabelTemplate extends SampleBase<{}, {}> {
  public taskFields: TaskFieldsModel = {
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
  public resourceFields: ResourceFieldsModel = {
    id: 'resourceId',
    name: 'resourceName'
  };
  public templateLeft: any = this.LeftLabelTemplate;
  public LeftLabelTemplate(props) {
    return(<span>{props.TaskName} [ {props.Progress}% ]</span>);
  };
  public templateRight: any = this.RightLabelTemplate;
  public RightLabelTemplate(props) {
    if(props.ganttProperties.resourceInfo) {
      let resources = props.ganttProperties.resourceInfo;
      let out = [];
      for (let index = 0; index < resources.length; index++) {
        let src = 'https://ej2.syncfusion.com/react/demos/src/gantt/images/' + resources[index].resourceName + '.png';
        let img = <img src={src} height='40px' alt={resources[index].resourceName} />;
        let span = <span style={{ marginLeft: '5px', marginRight: '5px' }}>{resources[index].resourceName}</span>;
        out.push(img, span);
      }
      return (<div>{out}</div>);
    } else {
      return <div></div>;
    }
  };
  public labelSettings: LabelSettingsModel = {
    leftLabel: this.templateLeft.bind(this),
    rightLabel: this.templateRight.bind(this),
    taskLabel: '${Progress}%'
  };
  public splitterSettings: SplitterSettingsModel = {
    position: "35%"
  };
  public projectStartDate: Date = new Date('03/24/2025');
  public projectEndDate: Date = new Date('06/10/2025');
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <GanttComponent id='TasklabelTemplate' dataSource={labelData} highlightWeekends={true}
            rowHeight={46} treeColumnIndex={1} splitterSettings={this.splitterSettings}
            taskFields={this.taskFields} labelSettings={this.labelSettings} height='650px' taskbarHeight={25}
            projectStartDate={this.projectStartDate} projectEndDate={this.projectEndDate}
            resourceFields={this.resourceFields} resources={editingResources}>
            <ColumnsDirective>
              <ColumnDirective field='TaskID' width='80'></ColumnDirective>
              <ColumnDirective field='TaskName' width='250'></ColumnDirective>
              <ColumnDirective field='StartDate'></ColumnDirective>
              <ColumnDirective field='EndDate' ></ColumnDirective>
              <ColumnDirective field='Duration' ></ColumnDirective>
              <ColumnDirective field='Predecessor' ></ColumnDirective>
              <ColumnDirective field='Progress' ></ColumnDirective>
              <ColumnDirective field='resources' ></ColumnDirective>
            </ColumnsDirective>
            <Inject services={[Selection, DayMarkers]} />
          </GanttComponent>
        </div>

      </div>
    )
  }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<TasklabelTemplate />);