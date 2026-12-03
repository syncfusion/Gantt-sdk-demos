import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { GanttComponent, TaskFieldsModel, Inject, EventMarkersDirective, EventMarkerDirective, Selection, DayMarkers, ColumnDirective, ColumnsDirective, TimelineSettingsModel, LabelSettingsModel, SplitterSettingsModel } from '@syncfusion/ej2-react-gantt';
import { EventmarkerData } from '../data';
import { SampleBase } from './sample-base';

export class EventMarkers extends SampleBase<{}, {}> {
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
  public eventMarkerDay1: Date = new Date("04/01/2025");
  public eventMarkerDay2: Date = new Date("04/07/2025");
  public eventMarkerDay3: Date = new Date("04/07/2025");
  public eventMarkerDay4: Date = new Date("04/17/2025");
  public eventMarkerDay5: Date = new Date("04/17/2025");
  public eventMarkerDay6: Date = new Date("05/23/2025");
  public eventMarkerDay7: Date = new Date("05/29/2025");
  public eventMarkerDay8: Date = new Date("06/26/2025");
  public labelSettings: LabelSettingsModel = {
    leftLabel: 'TaskName'
  };
  public timelineSettings: TimelineSettingsModel = {
    topTier: {
      unit: 'Week',
      format: 'EEE MMM dd'
    },
    bottomTier: {
      unit: 'Day',
      format: ''
    }
  };
  public splitterSettings: SplitterSettingsModel = {
    columnIndex: 2,
  };
  public projectStartDate: Date = new Date('03/26/2025');
  public projectEndDate: Date = new Date('07/20/2025');
  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <GanttComponent id='EventMarkers' dataSource={EventmarkerData} highlightWeekends={true} timelineSettings={this.timelineSettings}
            taskFields={this.taskFields} labelSettings={this.labelSettings} height='650px' taskbarHeight={25} rowHeight={46} splitterSettings={this.splitterSettings}
            projectStartDate={this.projectStartDate} projectEndDate={this.projectEndDate} treeColumnIndex={1}>
            <ColumnsDirective>
              <ColumnDirective field='TaskID' width='80' ></ColumnDirective>
              <ColumnDirective field='TaskName' headerText='Job Name' width='250' clipMode='EllipsisWithTooltip'></ColumnDirective>
              <ColumnDirective field='StartDate'></ColumnDirective>
              <ColumnDirective field='Duration'></ColumnDirective>
              <ColumnDirective field='Progress'></ColumnDirective>
              <ColumnDirective field='Predecessor'></ColumnDirective>
            </ColumnsDirective>
            <EventMarkersDirective>
              <EventMarkerDirective day={this.eventMarkerDay1} label='Product Concept Analysis' ></EventMarkerDirective>
              <EventMarkerDirective day={this.eventMarkerDay2} label='Research Phase' ></EventMarkerDirective>
              <EventMarkerDirective day={this.eventMarkerDay3} label='Demand Analysis' top='150px'></EventMarkerDirective>
              <EventMarkerDirective day={this.eventMarkerDay4} label='Design Phase' top='200px' ></EventMarkerDirective>
              <EventMarkerDirective day={this.eventMarkerDay5} label='Competitor Analysis' top='422px'></EventMarkerDirective>
              <EventMarkerDirective day={this.eventMarkerDay6} label='Prototype Testing Phase' ></EventMarkerDirective>
              <EventMarkerDirective day={this.eventMarkerDay7} label='Production Launch' top='5px' ></EventMarkerDirective>
              <EventMarkerDirective day={this.eventMarkerDay8} label='Market Deployment' ></EventMarkerDirective>
            </EventMarkersDirective>
            <Inject services={[Selection, DayMarkers]} />
          </GanttComponent>
        </div>
      </div>
    )
  }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<EventMarkers />);